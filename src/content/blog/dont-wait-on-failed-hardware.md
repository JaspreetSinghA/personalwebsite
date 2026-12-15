---
title: "Don't wait on the hardware that just failed you"
description: "Why our race car's SPI driver cleans up a timed-out transfer itself instead of calling ST's HAL_SPI_Abort, and the four things I had wrong about it."
date: 2026-12-01
tags: ["spartan-racing", "embedded"]
kind: note
draft: false
---

The chip maker's own function for stopping a stuck transfer could reboot our race car's main computer, so our driver doesn't use it. It took me several sessions to understand why.

I work on the vehicle control unit (VCU) for Spartan Racing, SJSU's Formula SAE team. The VCU is the car's main computer, and it talks to devices over SPI, a simple serial bus. I've been working on the driver that runs those transfers, including what happens when one gets stuck.

The function is ST's `HAL_SPI_Abort`. It tells the STM32's SPI peripheral to stop, then sits in a loop until the peripheral confirms it stopped. That's fine when the peripheral is healthy. But we only ever need to stop a transfer after it has timed out, and if the peripheral were healthy, it wouldn't have timed out. Waiting for it to cooperate means betting on the part that just failed.

The bet is expensive because of the watchdog, which reboots the VCU if a watched thread goes quiet for too long. While Abort spins, the thread can't check in, and Abort's worst-case wait is about as long as the watchdog's window. One stuck abort on a watched thread could take the whole VCU down.

So the driver cleans up on its own with `RecoverLocked`, which never waits on anything. It blocks that one SPI's interrupt, switches the peripheral off, tells the driver to set the hardware up from scratch next time, releases the device, and turns the interrupt back on. Then it takes one last look, without waiting, in case the transfer finished right before the cleanup started. If it did, the caller gets the real result. If not, it's reported as a timeout and an alert goes out.

I had four things wrong along the way:

- I thought Abort was waiting for the sensor to respond. It's waiting on the STM32's own SPI peripheral. SPI devices never acknowledge anything.
- I thought Abort caused the reboot. The watchdog is a separate system, and it fires because Abort keeps the thread from checking in on time.
- I called `RecoverLocked` a forced reboot that turns off all interrupts. It resets one peripheral and blocks one interrupt, and the rest of the VCU keeps running.
- I thought resetting the hardware and telling the driver to set it up again were the same step. They aren't. Skip the second one and the next transfer runs on blank hardware.

Talking it through from memory kept leading me back to the same wrong answers. What fixed it was opening the actual code for `RecoverLocked`, Abort's wait loop, and the watchdog setup and reading them side by side.
