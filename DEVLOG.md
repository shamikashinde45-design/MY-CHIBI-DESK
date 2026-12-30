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


credits for background of .html page -
















DEVLOGS - LOgic behin the code, BUGS ENCOUNTERED , FUTURE ADVANCEMENT DRAFT CODing


## 2026 29 Nov 5:30

**Goal:** design the home page for chibi desk

**Notes:**
- cant use href with button
- 1. You dont need to write a code for background image on html unless its video..u can alway use css for imge.
- Remember the selector rules:
  - `body` (no dot) selects the HTML tag itself
  - `.name` selects a class
  - `#name` selects an id

**Bug encountered:**
- `#note-` flexbox only moves html elemnts like texts and links it has zero effect on css bg image.
- **Solution:** use `min-height`

---

## 7th December (Start Day Official)

**Bug encountered:**
- without overflow hidden for game page the round table will be defaultly have scrollbars on side of the game  to see half of the circle.
- **Solution:** with `overflow:hidden ;` i can hide anything that overflows outside the screen border `>v<`

**Notes:**
1. When to Use a `<div>` Around Images vs. Standalone `<img>`
   - **Single Images (`#panda`, `#moving-ring`, `#counter-base`, `#board`):** Do not need a `<div>` wrapper around each one! Giving the `<img>` its own id directly keeps your HTML super clean and easy to read.
   - **Grouped Elements (`#trays-container`):** Wrapping your 3 ingredient trays inside one `<div id="trays-container">` is helpful because CSS Flexbox (`display: flex; gap: 20px;`) automatically spaces all three trays evenly in a neat row at the bottom without you having to calculate left pixels for each tray individually.

---

## Day 2 !!

**Notes:**
- using- `transform-origin : center center;` acts like a thumbtack where writing center center means put the pin at the horizontal center and vertical center of that object.
- `will-change : transform;` — defaultly web browser trats elemnts on webpage like flat drawings if you spin one drawing the browser erase and redraws whole page 60 times a sec -making game lag , so using will change tells browser its gonns rotate specific elemnt acting like warning - becuase of which browser hand it to gpu graphic card which builts it faster smoothly.
- `will-change` only accepts the names of actual CSS properties that change value over time—like `transform`, `opacity`, `left`, or `top`—not animation.

| Value | Valid? | Why? |
| :--- | :--- | :--- |
| `will-change: transform;` | Yes | Your JavaScript is literally changing `style.transform` every frame. |
| `will-change: opacity;` | Yes | Valid if you are fading an element in and out. |

- `animateTable`: The name you invented for your trick.
- `()` (Parentheses): Every function needs parentheses after its name. They act like an "input slot" in case the trick needs extra info to work (ours doesn't, so we leave it empty!).
- `{}` (Curly Braces): These group all the steps together so the computer knows where the animateTable instructions start and end.
- `const` (short for constant): A locked box. Once you put something inside, you cannot replace it later.
  - Why it fits `table`: Your `.rotating-p` HTML element never changes into a different HTML element during the game, so `const table = ...` locks it in safely.
- `let`: An unlocked box. You can change what's inside whenever you want.
  - Why it fits `angle` and `isSpinning`: angle changes every frame (`0`, `0.5`, `1.0`...), and `isSpinning` changes from `true` to `false` when the timer ends. If you used `const` for those, JavaScript would throw an error!
- In programming, the `=` sign doesn't mean "equals" like in math class—it means "take the new answer on the right and save it into the box on the left."

**Mistake & Fix:**
- **Mistake:** I had given class inside img tag due to which It couldnt hold the childelemnts- plates .
- **Fix:** used div tag for the rotating part img

---

## Day 3 - 8pm

- **Goal:** to complete all coding for design 1st part .
- **Mistake:** in game.html as i wrapped all plates images , it moved the whole gorup instead of curving each indivudal plate in css
- **Fix:** removeed plates as class and each plate img class.
- **Accomplishment:** was able to bring all the plates in circular manner

---

## Day 6 - 11pm (Dragging Mechanism Used)

- `onmousedown` : player grab their choclate peice. 
- `onmousemove`: the choclate follows your mouse pointer
- `onmouseup`: when you let go of the mouse,javascript checks if the choclate is touchinf the mochi dough -if it is mochi img changes to choclate png, abd either way choclate snaps right back into its tray.

**Notes on how `clientX` and `clientY` work:**
- `clientX`/`CLientY` = TELLS the mouse's EXACT PIXEL COORDINATED on your browser screen at that current time
- `event.clientX-drinkStartX` = SUBTRACTS Yyour STARTING click point from your current mouse spot TO CALCULATE PIZEL DSITANCE YOUR MOUSE HAS been Dragged.

---

## Day 8

*(kinda missed day 7 thats why coding at 12 am of day 6)*

**So how to drag the choclate from choclate tray to mochi and change the mochi to choclatemochi?**
- `on.moudedown` = means the excat second the player pressed down mouse button on choclate like grbas it
- `on.mousemove` = every single second the player slides the mouse anywhere across scrren (document-which neabs tge wgike webpage )

**What is `function(event)`?**
- `function (event)` means whenever my mouse move, the browser creates a tiny visible report card called event that xonstains everything about that moment which button was clikced where mouse went = to read mouse cordinates

**Bugs encountered:**
- i was missing document.onmousemove so the choclate never recieved instruction to follow my curosr moving
- typo and syntax mistakes and forgeting to connect game html to js JavaScript.

---

## Day 9 - Understanding Logic

- empty `function()` - your telling javasc just run these steps - i dont need any extral detail or info about this clikce
- with `function(event)` - hand me the browsers live report card (event ) for this exact moment because I need to read details from it .
- by `holdingchoc= true` we give choclate permission to follow mouse , and by `if` we make sure it only happens when we have grabbed it like we codded before
- THE CURLY BRACKET AFTER `HOLDING.CHOCO==TRUE` ells javasc which line of code belon inside that if decision

**Notes:**
- using `window.onmouseup` ensures the drag ends even if the user releases the mouse outside the browser window .
- whereas `document` only tracks events inside the webpage's viewport.

**Bugs encountered:**
- **Bug:** omsode womdpw.onmousemove, the variable had an space, causing js to throw a syntax error and stop excutiom
  - **The fix:** removed the sapce 
- **Bug:** JavaScript requires multi-word CSS properties to be written in camelCase. because of which Writing `Zindex` instead of `zIndex` and `animationPlaystate` instead of `animationPlayState` caused the browser to silently ignore those lines.
  - **The fix:** updates both properties to proper camelcase and typo mistakes here and there

---

## Day 10

- **Goal:** fix the design and learn how to put choclate mochi on any plate
- **Keeping chocolate mochi on any plate:**
  - in order for the chochi to be pciked up byt the characther we aligned the cholcate mochi with a plate in order for the characther to pick it up.
  - for not showwing the choclta emochi on plates beforehand user places it i used `display:none` on css for mochi plate class.

---

## Day 11

- missed because of headache

---

## Day 12 :>

**The Story of Chibi Ibi:**
> In the morning chibi ibi is just an ordinary mochi shop with an cafe opposite to them who are their rivals—each missing a forgotten memory. Serving their exact favorite mochi flavor restores a piece of their memory (unlocking cute illustrated memory cards and secret recipes) and earns Starlight Coins to buy out the greedy rival chain trying to shut down your grandpa's old shop.

- characther design and strawberry mochi coding

---

## Day 14

- since whichever imgae is liste d lower in html sits on top - it caused the chochi to turn to strawchi everytime it was kept on the plate
  - **The fix:** i used different class name for both strawchi and chochi and group them together in css .

**Bugs & Fixes:**
- **Bug:** facing issue aligning the items correctly and making the game run accordingly at the same time.
- **Bug 1:** strawberry and choclate could not be grabbed and disappeared underneath the table area
  - **Fix:** `rotating-p` 's index was 2 and it sat above the `strawchi-set` and `choco-set` `mochi-set` . so i simply added z-index 30 and 9999 on the sets and `pointer-events none` on `rotating-p` .
- **Bug:** dropping strawberry or choclate onto the mochi at the bottom of the screen didnt trigger flavour transformation
  - **Fix:** `mochi-setup` was missing top and left values in css and a typo error.
- **Imp bug:** strawberry,choclate, and mochi vanished when grabbed and failed to snap back into trays on release.
  - **Cause:** js forced `position:fixed` with screen cirdinates inside parents tray which was using `transform:translatex(-50)` which traped the fixed elements.
  - **Fix:** I removed all the layout style from script js. anf switched to relative `transform:translate(X,y)` using `startX` `startY` click anchors .
- **Behavior:** dragging plain white mochi onto a rotating plate doesnt place anything onto plate.
  - **How:** inside `plates.foreach` i have written `display="block"` when `currentflavour== "choco"` or `smochi` so empty currentflavour natrually leave the plate empty.

---

## Day 14 (Part 2)

**Goal:** make the characthers move to order `:>`

**Notes:**
- i had made two classes `customer` and `customer sprite` in game html because-
  - the `customer` class carries the characther smmoothly from door from the corner to red cusion then parks by `forwards` function.
  - the `customer sprite` class flips between page1 and page 2 of spritesheet over and over by using `infinity`.
  - why seperate them - cuz if i haf combined them the toy car wouldnt roll smoothly.


  • i used @keyframes in the csspart in order to create the animation mechanism
	• from - acts asa starting pose
	• to - acts asa finishing pose
	• spritestep purpose - is to control whic half of the 2 frame png flipbook will it display
	• from {background position:0% 0%;} - actually shows the left half of the image which is frame 1
	• to {backgorund-position: -200% 0%} - shifts the image left so the right part frame 2 appears in the window. because we paired this with step (@) infinite it snaps back and forth blike a continuous flipbook
• style related things will be done from css cuz in js it becomes hard to reset everything cleanly after customer 2 arrives.
• how does the computer knows when to stop the characther at the seat - using settimeout which acts likea timer - it takes 3500 secs to reach red seat ,so we set that timeout and add function -of adding the label seated to the charcathers html tag so css knows to stop the animation and show her bubble
• css neded 3.5secs in characther class to slide characther slowly across the screen whereaswhat javascript does it uses 3.5secs as a matching alarm clock so it know the second she arrivesto sit down.
• css only handles visuals - but it cannot tell when an animation finishes tot rigger new actions like popping up buble or starting a customer order- js does it.
• Difference in purpose of using fixed and absolute for position:
	• position:absolute places an item relative to its parent container whereas position:fixed pins an item directly to you broswer screen window regardless of where cafe container would be.
	• position absolute is best for game characthers, plates,speech bubles whereas position fix is good for puase buttons pinned to screencorner.
	• using fixed cause it to break if any parent container has transform.
Bugs:
• Bug: the animaion didnt showed TvT
	• Fix: typo error in keyframes
• Bug: the charcther look like it was glitching
	• Cause/Diagnosis: using -200% with step(2) shifts one step past the edge of image, causing breif blank flash on every cycle. 0% is showing frame1 (left half) and 100% shows frame 2 right half.
	• Fix: use 100& and step (1,end)
• Bug: both of the stop the bounce and show the speech bubble action failed at same time
	• Cause: because both of them required to be turned on by js.
	• Fix: typo error in js TvT

1am Day 14

• GOAL: fix the sizing of the characther and make it below tables index - done !!
• Goal: make the reward coing mechanism in the simplest mvp way.
• Bug encountered rn: the icharacther is not moving underneath the table but on the table because of the indexes
• Bug: because the woodntable isd painted directly on bg image z-index alone cant fix it.
• Bug encountered rn: table-cut is right in center but need to be minmised its 2 x right now , and other than strawberry and plate every other elemengt is under it - so thats index error as well
	• Cause: because table-cut didnt got z-index it covered mochi setup and customer

Day 15 - Notes for HOW PICHI/CHARACTHER GIVES ORDER?

• let isseated = false - acts as an on/off switch so the game only chcekc for food after the customer sitsdown.
• How does the computer understand isseated? isseated is just an empty labeled boc in its memory storing. you just tell when to flip on .
• setInterval - is like a built in javascript timer unlike setimeout which ringsonce thens tops, setinterval checks each plate
• if (!isseated) return - is a bouncer t the door that tells js the customer isnt seated , return -means skip all the line belwo it .
Notes:
• on html I placed the orderbubble insdie customers container- css hides it while walking and reveals it after the timer is over which is when she is sitting - js .
• leaveAndGoToTV() is the custom function i created to run Pichi's/characther departure sequence—first pausing so the player sees the heart reaction, then walking her off to the right, and finally placing her in her sitting pose by the TV.
javascript let reachedCustomer =  plateBox.right>= customerBox.left&& // checks if right edge of plate tocuhes left edge of pichi plateBox.left<=customerbox.right&& // checks if left horizontal edge of plate hasnt gone completely past the ridght edge of pichi plateBox.bottom>= csutomerbox.top // vertical check 
• we compare opposite edges (left v/s right and left vs right)inorder to catch everymonment they overlap.
• What i learned: for any standard browser screen coordinates checking if two boxes overlap always follws exact same same pattern stating from boxA.right >= boxb.left ending with boxA.top<=boxB.bottom
```javascript
if (reachedCustomer) // only runs when the rotating plate enters within 170x distance of customer
let chocoOnplate = plate.querySelector('.mochiplate');
let smochiOnplate = plate.querySelector('.strawchiplate');
let chocoVisible = chocoOnplate && window.getComputedStyle(chocoOnplate).display !== "none";
let smochiVisible = smochiOnplate && window.getComputedStyle(smochiOnplate).display !== "none";
```
Bugs:
• Bug: the order check isnt working
	• Cause (wrong understanding): the plates with choco mochi - the plates rotate along the wooden track, whereas customer is psoitioned higher up on red chair - due to which platebox and cusgomer box never actually overlap.
	• Fix: rewrite the whole code TvT
• Bug: the mochi still isn't vanishing when right infront of characther
	• What can be the fix: to change the code for making the coumputer understand when the characther should eat butdespite making distance 260px she still isnt eating which proves the issue wasnt distance numbe ror about compute rnot knowing when but the setinterval loop is either never starting or crashing before line 1.
• Imp bug: why strawberry and chocia re getting dragged together
	• Cause: when two draggable elemnts like strawchi and chochi sit near eachother both onmousedown handles fire on the same click , settng both holdingChoco= true and holdingstraw = true .
	• How to fix: to esnure that only one item can be held at a time by reseting all holding flags to false inside every onmousedown while dragging. FIXED YAY!!
• Note: js treats "smochi" and "smochi " as completely different strings.
• Bug: a huge smochi was ebing placed on the game from starting
	• Fix: jsut wrote smochiplate isntead of strawchi plat for plate 8 TvT

Day 16 - How did i make THE CHARACTHER MOVE LEFT TO RIGHT ?

• .customer - holds characther + her f-bubble
	• top: 38% places the customer boc 38% down from the top edge of the screen
	• left: 40%; places the box 40% across from left edge
	• z-index: 20 - puts characther infront of table so her face isnt covered.
• (imp) animation:walkLeftIn 3.5s linear forwards - here walkLeftIn is a identifierI created. by which we label the animation as walkleftIn and gives it a name , "linear" tells the browser u need to move steadily so no speed ing up and forwards tells the browser to keep your characther at the finish line instead of teleporitng them back to the starting line when the timer hits zero. 3.5s is the timer. so this is what animation:walkLeftIn 3.5 linear forwards; means.
Keyframes for customer to move left:
• keyframes exist to tell the browser what a multi-step animation looks like at specific points in time . defines how it should work at each point of time.
• from{..} is the starting point OR u can use 0% instead
• left:-250px; pushes element 250px to left
• to{..} ending point OR you can use 100% too.
• Tip:
	• use from and to : for simple two step animation
	• use 0% and 100% : whenever u want to add middle steps tocreatea bounce .
• left:40%- moves elemn tleft edge to 40% across width of screen.
• For the bounce in characther walk we added the bounce to the customer-sprite containing the characthe rimage - why -because walkLeftIn runs only once over 3.5 secs but we wanted her to repeat he rbouncy footsetps so:
	• customer acts like a otuterbox
	• customer-sprite acts likea inner sprite .
• here we gave the animation name spritestep and time duration 0.65s- it sets how fast one single loop of 2 step animation takes place- so it looks like walking.
• steps(1,end) - animation- timing -IT FACILITATES TO SLIDE EBTWEEN KEYFRAMES OF A SPRITE, FROM one frame to the next
• infinite - tells the browser to loop the walk cycle forever INSTEAD OF STOPPING AFTER ONE LOOP.
• #note: @keyframes only can descirbe positions of animation not control animation's loops or stops,
• How does the infinite loop stops then? Because of the outer covering of customer class which stops after 3.5 second and since Because in HTML .customer is the parent of .customer-sprite - (IMP)#note- their order in css never changed who is the parent!.
Keyframes explanation for spritestep (bouncing EFFECT DESCRIPTION):
css @keyframes spritestep{ 0% {bakcground-psoition:0% 0%; transform :translateY(0px);} /* 0% starts the loop , bg-position: 0% 0%: shows the 1st left sprite in spritesheet , transform:TranslateY(0px) - keeps the characther flat on the ground. */ 50% {background-position:100% 0%; transform:translateY(-4px);} /* 50% divide the time 0.65s into first sprite and second sprite and the code is divide in them as well,bakcground-psoition:100% 0%; -shifts image to right side sprite ; transform :translateY(-4px)- moves characther 4px up to create bounce.negative for top */ } 
Bugs:
• Bug: walkleftin is still replaying instead of making characther sit after order fullfilement .
	• Explanation of why this happened: .customer class is like our eveeryda clothes and .walking out likea temporary raincoat to put on. when i had walkleftin inside .customer -so by default .customer always repeats the walkleft in when itdoesnt has any other instruction,after 3 secs js took .wsalking out off (classlist.remove('walking-out")) and the momet it was off by default walking-left played.
	• Fix: we put it as a aseparate sticker - .customer.walking-in and remove it after she sits. and writing customer.class.lsit.add('walking-in') and removing walking in when she is seated so it doesnt repeat.
• Bug: after walking to the right side the characther is again spawning at the seat with bouncing animation
	• Fix: problem in java - because of typo issue by writing L capital in leaveAndGoToTV() TvT
	• Typo errors in css:
		1. Missing space betweeen .pichi-sits and .customer-sprite
		2. writing assets/pichi-sits/png instead of .png
		3. background-psoition center; instead of adding : center
• Bug: characther was walking on the same spot
	• Fix: because keyframeswalk out right wasnt added to style.css yet

Day 17 (12–4pm) - 3hrs completed

• Accomplishing the goals of making the characther moevment swift and adding the drink element as well .
• #note: animation:none is validCSS whereas "Block" is NOT VALID CSS
	• none - tells broswer stop running nay @keyframes animation on elemnt
	• whereas block is not an animation keyword so browser ignores it - block is for showing element . none is for stopping all keyframes

DAY 17 (9pm)

• Goal: making drink draggable like other items + creating the night version
Notes:
• Why window.addEventlistener('mousmove') instead of drink.onmousemove??
	• drink.onmousemove breaks the moment your cursor leave the drink's boc- dirnk stops reciving mous current updayes - the DRINKFREEZES MID-AIR like in the case of sttraebrry and choco. since window covers entire screen - its more effecient .
• Why do we make holdingDrink=false inside mouseup?
	• Logic: I turned off the drag switch so that - MOUSEUP SENSE THE exact moment YOU LIFT YOU CUROSR OFF THE DRINK.-stopping the drink from sticking .
• Doubt: if the holdingdrink is off in mouse move how is it that the drink is seen being dragged with the curosr??
	• Clarification: mousemove updates the drink.style.transform every milisecond due to which drinkchi image physically moves accros screen. drink.style.transform = "";- means the css detials we had wrote for drinkchi is deleted by setting transform trasnlate to -"" -ONCE THE TANSFORM IS ERASED - THE broswer ATUOMATICALLY FALLS BACK TO -"" it acts like a dleet button for tempeorary js movement , revealing the permanent home adress aved in CSS.
!! things i need to make notes of still !!
1. how had i fixxed the bug of draggable items circle getting overlapped
2. hos did i code the dragging part and its logic
3. pichi sitting and all those .xys before .customer what were those
4. orderingmechaism TvT
5. explain coin counting mechanism
Bugs:
• Bug encountered ugh: characther is again bouncing on her seat instead of walking from left to right TvT
	• Fix: drink is crashing the entire scripts TvT - because on line 6 drink.onmousedown= - the class of drink was mentioned wrong the js script threw a typerror and stop reading the rest of the file by default. now because it crashes on line 6 the customer part which is after it nver runs
• Bug encountered: because the wooden table cutout is only at bottom 35% of the screen hile characther walks across at top : 38% -which is physically above the top edge of table.cutout png changing z-index cant cover her legs

Day 18

Mechanism for adding a clocktimeline for the game:
• 60secs of real life = 1hr in gamehr .
• so 1 second = 1minute in game
• as minute hand moves 6 degrees everysecond - as per the game the minute hand will move 6 degrees each inute.
• and hour hand moves 0.5 degree every second (30 degree per hour/60mins = 0.5degree)
• alt was added to the image tag in any case where image filenevame break or failed to uplaod, the users will understand its time .
• #note: what pointer-event :none; does - it tells the browser to make the eleement completely invisble to mouse clicks and frags.
Bugs:
• Bug: clock wasnt moving on the x axis
	• Fix: console showed "failed to load resource" for game .html
• Bug: while making a seperate intro part for michi sa the strawberry and drink had a higher z-index than .intro-vide which caused them to shine brightly
	• Fix: rather than decreasing the z-index of elemnts - you increase the z-index of intro-vide to 99999. (why 1000 as index didnt work but 99999 did?)
Notes:
• Why used position fixed and inset 0 in intro-vide:
	• position:fixed; pins your screen directly to broswer window rathen than any parent container inside the page so that our screen stays locked over the full screen no matter how big or wide the monitor is .
	• inset:0; IS USED FOR WRITING NEATCSS SHORTCUT FOR WRITING THESE FOUR HANDS AT ONCE: top:0; lefT:0; right:0; bottom:0;
• How the intro overlay & dimmed backdrop works:
	• used position:fixed with insert 0- so the intro overlay locks directly to the broswe window edge to edge with width and height 100%
	• applied a semi transparent dark brown tint paired with a high z-ibdex so the rest of the sprites sit softly dimmed in background while michisa and her dialogue card stay crisp.
Bugs encountered, 9pm Day 18:
1. unclose div
2. css selector typo
3. console flagged syntaxerror:unexpectended end of input at the end of script js traced the missing breacket at he end of the file so the open cafe click handler executes cleanly.
Mechanism for inputting name and pasting it on signature board:
• (a)
	• #notes: in js putting paraentheses right after a identifier tells the browsers to execute or run an specific action.
	• let playername = nameinput.value.trim() - value grabs the exact text typed into box , trim deletes extra spaces, saves it into temperary variable.
	• this only plays when player lefts the box blank: if (playername==""), === means 'if its strictly equal to" , the single = here - this overwrites the emoty. we add cozy incase the player leave the box blank.
• (b) logic for how to tell the broswer to find the wooden signboard in your cafe, create a text label inside itand write the player's cafe name across two lines.
	• if (cafesignboard) - checks for the signboard in html box. why its there?- its saftey guard so incase it cant find cafesignboard box it prevents crashout

Day 19

Goals:
1. to polsih few feature like the naming the cafe
2. the clock alignement
3. code the advanced part to allow random orders and random customer from the desgined customer characthers.
4. clean the README.
5. find a bakcground video.
Bugs & Fixes:
• Bug: the reaosn left:112px is pushing the text away from the cafe board - creating the gap is because of the image itself has a transparent margin.
	• Fix: image cripping
• Bug encountered using the same mechanism for the first characther ordering:
	• i called startgame again to bring 2nd customer , because of which js started second setinterval loop running on top of the first one- causing the coin collector collect 4 coins instead of 1 for a single plate. and the thrid characther 's walk was glitching.
	• Fix: seperated spawncustomer() from startgame()- in order to keep ONLY ONE SETINTERVAL RUNNING FOR THE ENTIRE game
• Bug encountered: when characther 2 walked in and finished eating with the heart emoji to confirm it , the past code of pichi sitting morphered characther2 into pichi -due to which ill have to write the css code double times causing extra unnecessary complexity.
	• Fixed: stored {walksprite,sitsprite} in an aarray instead in one css animation work for all characthers .

-----------------------Thankyou .THis is the end of Ver1------------------------------------


Code draft for the further part of game (15hrs out of 45hrs were spent on this)


#method 1 - explaining the more technical code and logic used to carry out so many characthers and random orders

• const menu : creates a pemranent variable named menu to hold food items
• in codeline 315 and 316 null literally jsut means empty-ita cts as a placeholder so the code can check whether a solt it blank or occupied , so before a customer arrives it will be activeorder=null when a customer orders it will be activeorder=meu[0]
• by using let randomcharindex for math floor which chopps off the decicmal rounding off with math random generating a random decimal number below 1 and above 0 multiplied by the characthers.length which is 5 so that it doesnt exceed the number 5 as well.
• line 322 simply copies the choosen characther's detail/nu. in list into activecustomer variable -SO THAT THE REST OF THE GAME KNOWS WHO IS CURRENTLY ON SCREEN.
LOGIC OF SEETING UP THE VISUAL BEFORE CHAR WALKING IN:
• 'url("'+active customer.sprite+'")'; ---the activecustomer card picked previous by math system -if for pichi was chosen, activeCustomer.sprite = assets/pichipng.
• orderbubble.style.display=none - hides the food
Logic BEHIND STARTING THE WALK IN ANIMATION:
• customer.className='customer walkng in' - wipes any oldd css classes off customer and applies walking in which triggers css walk in movement
• customer.style.dislay='block; - makes customer visible
• setting timeout to tell browser to carry out walking animation for 3.5 secs to sitdown
• putting math floor for randomitemindex in setimeout is to prevent early serving and keeping everything synced
Why not use url for Activeorderbubble but use img??
• in line 340 since fbubble in game html chas a complete spritesheet of bubble in file name fbubbles
• here orderbubble.className=activeOrder.id - makes browser looks inside the active orderobject that was picked from menu array and grab its id text

#WHy method 1 didnt work TvT (bugs in it)

1. bringNewCustomer() and setInterval are trapped insdie customerLeaving - because those lines sit inside the { } of customer leaving - BOTH OF THEM WONT TRUN UNTIL A CUSTOMER LEAVES
2. STartgame () was never actually called/triggered
3. wrong function name and typos.
4. missing variables like plate coin display coins .
5. space typos
```javascript
function startgame(){
const customer=document.querySelector('#customer');
const customersprite=document.querySelector('#customer-s');
const orderbubble=document.querySelector('#f-bubble');
const menu=[
{id:'choco',bubbleIcon:'assets/cbubble-left.png',plateSelector:'.mochiplate'},
{ id :'smochi',bubbleIcon:'assets/sbubble-right.png',plateSelector:'.strawchiplate'},
{id :'drink',bubbleIcon:'assets/dble-left',plateSelector:'.drinkplate'}
];
const characters=[
{walksprite: ' assets/pichi.png',behavior:'sit',sittingclass:'sit-tvright',hasSat:false},
{walksprite:'assets/char2-spritesheet.png',behavior:'sit',sittingclass:'sit-tvleft',hasSat:false},
{walksprite:'assets/char3-spritesheet.png',behavior:'sit',sittingclass:'sit-sofa',hasSat:false},
{walksprite: 'assets/char4-spritesheet.png',behavior:'walksby'},
{walksprtie:'assets/char5-spritesheet.png',behavior:'walksby'}
];
let isseated = false;
let activeCustomer=null;
let activeOrder= null;
```