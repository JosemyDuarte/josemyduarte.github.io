---
layout: post
title: What I Built This Year
share-title: "What I built in 2026: e-ink, 3D prints and a pixel cat"
subtitle: My 2026 wrapped, with a jailbroken Kindle and a pixel cat
share-description: "My 2026 in side projects: Home Assistant dashboards, a jailbroken Kindle, TRMNL plugins, 3D models and a pixel cat that watches Claude Code."
date: 2026-12-26
image: /assets/img/companion-share.png
share-img: /assets/img/companion-share.png
tags:
  - AI
  - Productivity
published: true
---

I only published [one post]({{ '/2026-07-16-using-llms-on-unknown-frameworks/' | relative_url }}) this year, but I had plenty to write about. My free time went into small projects, most of them for my desk or my home. So this is my own 2026 wrapped, including what broke and what I ended up removing.

## Home Assistant dashboards

I have sensors for temperature, CO2 and presence around the house, all connected to [Home Assistant](https://www.home-assistant.io/). The information was there, but I had to open an app to see it.

So I built custom dashboards designed for e-ink. Home Assistant renders the page, [the TRMNL add-on](https://github.com/usetrmnl/trmnl-home-assistant) takes a screenshot of it, and the display shows that image. Mine has the weather, the temperature of each room, the air quality, and the moon phase. That last one taught me that I had no idea what "waxing" meant 😅. Now it's an icon with an arrow: up when the moon is growing, down when it's fading.

![E-ink dashboard in a black 3D printed frame, showing the weather, the moon phase, the temperature of each room, the air quality and a diaper counter]({{ '/assets/img/trmnl-frame.webp' | relative_url }}){: width="2000" height="1500" loading="lazy"}

The last row is the baby's diaper counter. When we record a new one, the light in the room flashes yellow or brown to confirm it. I'll let you guess which is which. The counter saves me from having to remember "When was the last poop?". At some point I also automated counting the milk bottles. I connected the milk warmer to a smart plug that registers the energy used, and when it spikes in a 3 minute window, a bottle gets recorded.

## A jailbroken Kindle for my office

An old Kindle Paperwhite is a very good e-ink display if you can get past Amazon's software. After [jailbreaking it](https://kindlemodding.org/), I turned it into a second dashboard for my office.

I started with [a fork of an existing extension](https://github.com/JosemyDuarte/Kindle-Kual-Screensaver) and made it more reliable when the Kindle goes to sleep and wakes up. Later I moved to [KOReader](https://koreader.rocks/), which has a plugin to show TRMNL screens. That plugin expects to talk to a TRMNL server, so I hacked my own version that shows the image from my Home Assistant instead.

Showing one image every 15 minutes took more work than it sounds. The Wi-Fi service crashed when the Kindle woke up, some refreshes came out broken, and the front light was always slightly on, wasting battery. Fixing that was mostly reading logs over SSH and trying again. Each refresh now keeps the Kindle awake for about 15 seconds instead of 50. The Kindle also reports its battery to Home Assistant, so I get a notification if it stops responding.

I also tried showing a random piece of art from a museum every hour, and I removed it after one day. The Kindle now uses that space to tell me if I need a jacket or an umbrella, and when it's a good time to open the windows. It's less pretty and much more useful.

![Kindle in a light blue and black 3D printed frame, showing the weather for the next 12 hours, a suggestion to open the window, and its own battery level]({{ '/assets/img/kindle-frame.webp' | relative_url }}){: width="2000" height="1500" loading="lazy"}

## TRMNL plugins

I already wrote about how I build these with Claude, so I will only mention two.

[Visited Countries](https://trmnl.com/recipes/345771) is a world map that fills in the countries you have been to. Writing the list by hand was annoying, so I also made [a small page](https://worldmap-picker.pages.dev) where you click on the countries and copy the result.

![Visited Countries plugin on a TRMNL display: a world map with the visited countries filled in and a counter showing 23 of 195]({{ '/assets/img/trmnl-visited-countries.webp' | relative_url }}){: width="1872" height="1404" loading="lazy"}

[Today Agenda](https://github.com/JosemyDuarte/TRMNLPLugins/tree/main/TodayAgenda) is my custom calendar. It merges Apple Calendar and Apple Reminders to show what is left for today and what comes in the next two days. I haven't published it as a recipe, but the code is in [the same repository](https://github.com/JosemyDuarte/TRMNLPLugins) as my other plugins, together with the skill I use to build them.

## 3D printing

My 3D printer changed how I look at my home. I now see small annoyances and think about what I could print: a [holder to keep the KVM](https://github.com/JosemyDuarte/3DModels/tree/main/KVMMount) behind my desk, [brackets for a shelf on top of the radiator](https://github.com/JosemyDuarte/3DModels/tree/main/RadiatorShelf), a [deflector for the AC vent](https://github.com/JosemyDuarte/3DModels/tree/main/ACVent), and the frames for the Kindle and the TRMNL that you saw above.

![3D render of two green brackets clamped to the edge of a desk, holding a KVM switch on its side]({{ '/assets/img/kvm-mount.webp' | relative_url }}){: width="1059" height="683" loading="lazy"}

Somebody had already solved the TRMNL one, so I printed [a design I found on MakerWorld](https://makerworld.com/en/models/1579169-mainframe-for-seeed-xiao-e-paper-7-5-display).

For my own models, I describe the parts, share my measurements, and Claude writes the code that generates them. The Kindle frame is somewhere in the middle. I found [a nice one by DarkKeeper](https://makerworld.com/en/models/3609308-kindle-paperwhite-smart-home-dashboard-frame), but it was for a newer Paperwhite, so I asked Claude to adapt it to mine. My measurements were not great (one of them was "16.7cm approx"), so I asked for a thin version to test the fit before wasting plastic on the full frame. The screen was perfect but the borders were too tight, and we added half a millimeter on each side.

![Back of the Kindle frame: four light blue corners hold the Kindle inside a black outer frame with slots to hang it on the wall]({{ '/assets/img/kindle-frame-back.webp' | relative_url }}){: width="2000" height="1500" loading="lazy"}

My models are in [this repository](https://github.com/JosemyDuarte/3DModels), with the files to print them, preview images and notes. You will also find a [mount to use my iPhone as a webcam](https://github.com/JosemyDuarte/3DModels/tree/main/ContinuityCameraBenQHalo) on top of the monitor light, and [legs that turn a board into a desk shelf](https://github.com/JosemyDuarte/3DModels/tree/main/DeskShelf).

## My home as a dollhouse

This one started with a scan of my apartment made with an iPhone. The scan was missing a bathroom, so I asked Claude to add it. Then I shared pictures of each room, and we ended up with a 3D dollhouse that runs in the browser with [three.js](https://threejs.org/), with the roof cut away and furniture inside. The first version had closets on the wrong walls, and I had to correct it room by room.

Now I use it to organize my home. I can share the IKEA link of a piece of furniture, and it gets placed in the model. Then I look at the room in third person, or in first person as if I were standing in it, and I get a better idea of how it would look.

This is a made-up apartment in the same viewer, with a KIVIK sofa added from its IKEA link:

![Three views of a made-up apartment: the whole dollhouse without a roof, a small figure standing in the living room in third person, and the same sofa seen in first person]({{ '/assets/img/dollhouse-demo.webp' | relative_url }}){: width="2000" height="1812" loading="lazy"}

## Companion

I usually have several Claude Code sessions running at the same time, and it's easy to miss that one of them stopped and is just waiting for a "yes". So I built Companion.

It runs on an old Android phone on my desk, where Byte, a pixel cat, shows what my sessions are doing. When one of them needs me, the screen turns on and I can answer from the phone. If nothing is happening, it becomes a flip clock. Byte also purrs if you pet him, which was completely necessary.

![Three Companion screens: Byte the pixel cat working, Byte asking a question with two possible answers, and a flip clock with one session waiting]({{ '/assets/img/companion-byte.webp' | relative_url }}){: width="2160" height="1560" loading="lazy"}

The hard part was waking up a locked phone reliably and never showing the wrong state. If I can't trust it, I will go back to checking the Mac.

I also added a Pomodoro, and I want Companion to grow into whatever a small display can do to help me be more productive in my day to day.

## Custom SVG artwork

I had some frames that still showed the artwork that came with them from the store, and I wanted to make that space personal. I looked online, but I mostly found abstract art and clichés like "Just do it" or "You can do it". I wanted something original that resonated more with me.

An SVG is just text, so Claude can write it. That's how we ended up making these two posters.

"Order from chaos" shows how six sorting algorithms put the same 24 shuffled values in order. Each line is a value, and time flows downward. Bubble sort and insertion sort both need 111 moves, but they look nothing alike. Heapsort looks like a mess until the very end.

![Poster titled "Order from chaos": colored lines cross each other as bubble, insertion, selection, merge, quick and heap sort put the same 24 values in order]({{ '/assets/img/sorting-algorithms-poster.webp' | relative_url }}){: width="1500" height="2250" loading="lazy"}

The other poster is more personal. It's a map of the Facultad de Ciencias at the Universidad Central de Venezuela, in Caracas, where I studied, drawn like a blueprint in black and gold. The streets and buildings come from [OpenStreetMap](https://www.openstreetmap.org/copyright).

![Black and gold blueprint-style map of the Ciudad Universitaria in Caracas, with the buildings of the Facultad de Ciencias highlighted]({{ '/assets/img/facultad-ciencias-map.webp' | relative_url }}){: width="1500" height="2000" loading="lazy"}

## Screvi plugins

[Screvi](https://screvi.com/) is where I keep my highlights and the articles I want to read. It already had plugins for KOReader and Obsidian, but I was missing a few things, so I forked both.

The KOReader plugin only sent highlights to Screvi. With [my fork](https://github.com/JosemyDuarte/screvi-koreader-plugin) I can also download my saved articles, read them on the e-reader, and have them archived when I finish.

[My Obsidian fork](https://github.com/JosemyDuarte/screvi-obsidian-plugin) can sync the full text of an article into my vault along with the highlights, and it never overwrites what I wrote in the note.

## What I learned

In July I wrote that Claude needs eyes, a map, and a memory. After all these projects, I would add that it also needs someone to check the result against reality. Nothing in the code told me that the frame was half a millimeter too tight, or that the Kindle would stop refreshing at 16:00.

Building became so cheap that the difficult part is now having good taste and deciding which version of what you need to settle on. In the end I had fun, I learned something, and I can say "I built this 😎".