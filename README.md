# MY-CHIBI-DESK
Its a cozy japanese themed Web game- built from html,css and vanilla java script on VS code for Taiyaki program. credits to@florassence for background image of index html. 


🎮 **Play Live Demo:** [Play My Chibi Desk on GitHub Pages](https://github.io)
- 🎨 **Original Art & Sprites (Figma):** [View the Figma Design Workspace](https://www.figma.com/design/E9bPZPjm2DzDflrh9YnwLf/game2) *(raw workspace with sprite sheets, background layers, and UI drafts)*
📖 **Development Log:** [Read the full 45-hour Devlog & Bug Fixes](DEVLOG.md)
# MY chibi desk
a cpzy, japanese cafe browser game where you choose a cafe like mochi cafe and servecute animals witha plot twist for night.
(advanced version vision)

current version- a cozy japanese mochi cafe  browser game to serve cute creatures.

#feature
- custom cafe signboard- enter your name on the intro screen to persnoalize the cafe board
-interactive mochi -Drag chocolate or strawberry toppings onto the plain mochi base to craft flavored mochi, or prepare drinks.
-Place finished treats onto moving plates orbiting the counter (`offset-path` + CSS keyframe animations).
- **Customer Service & Economy:** Serve incoming guests (Pichi) at the counter to earn chibi coins and watch them relax in the café lounge.


*How to Play*
1.Enter your name and click open cafe
2.Drag choclate or strawberry onto the mochi to create a flavoured mochi or grab a drink
3.Drag the prepared item onto any plates center on the rotating table.
4.Once the orderd plate reaches the customer at the counter,collect your coin.

#Development Log timebreakdown(-45 hours total as of 30th dec)
-playable core game & figma art for sprites and  background (30hrs):-Designed original café backgrounds, character spritesheets, speech bubbles, and signboard assets; built the rotating plate conveyor system, drag-and-drop crafting mechanics, intro overlay, and customer state animations (walk-in, seated order, heart reaction, walk-out, and lounge seating).
- coding for Advanced Multi-characther & spritsheet (15hrs):-* Spent 15 hours prototyping an advanced data-driven loop featuring randomized multi-character spawning, dynamic lounge seating across multiple spots, and unified CSS spritesheet speech bubbles (`f-bubbles.png`). To ensure a completely stable, bug-free playable build for this submission, I chose to ship the proven single-customer version first and save the multi-character expansion for a future update.

## Tech Stack
- **HTML5 & CSS3:** Custom keyframe animations, sprite stepping (`steps()`), `clip-path` framing, and `offset-path` circular conveyor motion.
- **Vanilla JavaScript:** DOM manipulation, bounding-box collision detection, and state-driven customer timers.


credits for background of .html page -Background asset by Florassence(free ver)
> 📖 **Check [DEVLOG.md](DEVLOG.md) to understand the logic behind the coding, game mechanisms, and bugs encountered while building this project.**

