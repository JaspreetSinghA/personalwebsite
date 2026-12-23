---
title: "Cross a 16-byte line and this chip overwrites your own data"
description: "The 25AA040A EEPROM quietly wraps any write that runs past a 16-byte page edge back over its own data. Here's how my driver splits writes so that can't happen."
date: 2026-12-19
tags: ["spartan-racing", "embedded"]
kind: note
draft: false
---

The memory chip I just wrote a driver for has a quiet way of losing data. If a write runs past the end of a 16-byte page, the chip doesn't move on to the next page. It wraps back to the start of the same page and writes over whatever was already there, and it never reports an error.

I write firmware for Spartan Racing, SJSU's electric Formula SAE team. This was the first driver I wrote entirely myself, starting from the datasheet (I used AI as a coach, but I wrote the code). The chip is a Microchip 25AA040A, a 512-byte EEPROM, which is memory that keeps its data when the power is off. It sits on one of the car's boards, next to an STM32 microcontroller.

The chip splits its 512 bytes into 32 pages of 16. One write command can only fill one page. Here's what happens if you ask for 10 bytes starting at address 10:

![Two rows of 32 squares, one per byte, covering two 16-byte pages. In the top row, a 10-byte write starting at address 10 fills addresses 10 to 15, then its last 4 bytes wrap back and overwrite addresses 0 to 3 of the same page. In the bottom row, with splitting, the write fills addresses 10 to 15 and then 16 to 19 on the next page.](/blog/eeprom-page-wrap.svg)

Writing one byte at a time would avoid the wrap, but each write makes the chip busy for up to 5 ms. By the datasheet's worst case, filling one page byte by byte takes up to 80 ms instead of 5 ms, and filling the whole chip takes about 2.6 seconds instead of 160 ms.

So my write function splits every request into chunks that stop at page edges. The first chunk is `16 - (address % 16)` bytes, or whatever's left if that's less. Starting at address 10, that's 6 bytes. The next chunk starts at 16, which is the start of a fresh page.

Each chunk also gets its own write-enable command, because the chip turns writes off again after every write. Code that calls the driver doesn't have to think about any of this. It asks for an address and a length, and the driver handles the pages.

The code compiles, but it hasn't run on real hardware yet. A write that crosses a page edge is the first thing I'll test once I have a dev board and the chip.

Since the chip never reports a wrap, the driver can't catch one after it happens, so it has to make sure one never happens.
