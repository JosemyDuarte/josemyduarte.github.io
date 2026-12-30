---
layout: post
title: Using LLMs on an Unknown Framework
share-title: "Building TRMNL plugins with Claude"
subtitle: A workflow for giving Claude the context and feedback it needs
share-description: "I got Claude to build plugins for TRMNL, a framework it knew little about. I gave it visual feedback, the right context and reusable skills."
date: 2026-07-16
last-updated: 2026-12-30
image: /assets/img/claude-logo.png
share-img: /assets/img/claude-logo.png
tags:
  - AI
  - Productivity
published: true
---

I recently found [TRMNL](https://usetrmnl.com/), an e-ink display that can show small, personal dashboards that you can build yourself or use "recipes" from the community.

I wanted to build my own recipe that showed the pregnancy progress of my baby (screenshot at the end). It sounded like a nice small project but I knew very little about CSS, and even less about making an interface look good. I could explain *what* I wanted, but not the details that make a screen look good: spacing, hierarchy, density, and what to remove when a layout gets too small.

I thought Claude could fill that gap, since it writes Liquid templates and suggests layouts much faster than I can. But my first attempts were frustrating. The code looked good, but on the device the text overflowed, the compact layouts broke, and Claude had missed framework conventions. For each correction I opened another Claude session, pasted the result into the TRMNL simulator, checked all the layouts, and asked for a list of changes. A small plugin could use up my whole weekly quota, so getting to something decent could take half a month.

Claude is really good at React, Spring Boot, and many other mainstream technologies because it had a lot of training data to learn from. TRMNL is not that popular, so Claude just doesn't know how to work with it.

## Let the model see the result

TRMNL renders layouts in a few different sizes, from a full 800×480 display (OG version) down to a compact quadrant. A template that works on the full screen may fail completely in one of the smaller views, so I needed to review the rendered image as well as the code.

So I automated local previews. A small script runs the [TRMNL preview tool](https://github.com/usetrmnl/trmnlp) in Docker, renders every layout, and writes PNG screenshots locally. Now I can ask Claude to check the screenshots for overflows, spacing, and density, and to consider the work done only when it renders correctly. That gives it a more concrete target than "make it look better". I have seen Claude go through several iterations without my help because it caught the issues in the screenshots. I can also point to the current PNG and ask for changes based on what I see there, instead of talking about the CSS/Liquid code.

## Asking Claude to check the docs

The screenshots solved only half the problem. Claude kept making some of the same implementation mistakes: adding classes the platform already provides, using JavaScript patterns that do not work in the runtime, or treating every view as a scaled-down version of the full layout.

My first instinct was to ask it to check the official documentation before finishing. That helped occasionally, but I couldn't depend on it. In a long task, Claude frequently ignored or forgot the instruction. Even when it did check, it had to find the relevant page and brought in a lot of unrelated context.

## A local knowledge base with an index

So I copied the TRMNL documentation into the project and organized it as a small local knowledge base. The most important part is an index that tells Claude where to look for each kind of work.

There are separate references for framework layout rules, Liquid and data handling, JavaScript patterns, plugin types, marketplace requirements, and local previews. Claude starts from the index and opens only the file it needs for the task, instead of loading everything into the context window.

If the task is to build a table, the index takes Claude directly to the section with the rules for tables. If I'm preparing a plugin for submission, there is a checklist for all four layouts, metadata, custom fields, and edge cases.

## Turn repeated corrections into a skill

Finally, I wrapped the workflow in a skill. It tells Claude to begin with the index, choose the relevant reference files, follow the preview workflow, and inspect the rendered output before calling the work complete. Because I had already built several plugins, Claude also reviews their code, compares it with the previews it generated, and copies what has been proven to work.

## The workflow

This is the whole loop:

1. Start from the knowledge-base index and load only the framework guidance relevant to the task.
2. Build or update the plugin using those rules.
3. Render each layout locally with realistic mock data (for both OG and X versions).
4. Inspect the screenshots for correctness, hierarchy, overflow, and usefulness at small sizes.
5. When a failure keeps coming back, add the fix to the skill or knowledge base so the next session has it too.

Claude needed eyes, a map, and a memory. With them, building a small plugin went from weeks of tinkering to a couple of hours.

[Here is the plugin](https://trmnl.com/recipes/249841) finally published:

![Pregnancy Tracker plugin on a TRMNL display: week 31, 62 days to go, a 74% progress bar, due date and baby size](/assets/img/pregnancy-tracker.webp){: width="2254" height="1448" loading="lazy"}

If you want to try this workflow yourself, the plugins and skills I built are public in [this repository](https://github.com/JosemyDuarte/TRMNLPLugins).
