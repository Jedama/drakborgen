// Every card. This is the main version of card names, descriptions and tags.
// design.md has the rules and reasoning behind them. To see the cards, open collection.html.
//
//   id          never changes, even if the name does. Other cards and pages link to it.
//   text        what it does
//   catch       optional: the catch, the choice in it, or what it falls back to
//   note        optional: who suggested it, what's open, anything else worth knowing
//   source      "weapon", "body" or "mind"
//   weapon      the weapon it needs, or null
//   stances     in any order
//   reaction    "no", "yes" or "only". If it isn't "no", "moments" says when it fits.
//   status      "draft", "placeholder", "idea" or "shelved"
//   check       true: some of the tags or the rarity are Claude's guesses, not yet checked
//   drawn       false: stays out of normal draws for now. Leave it out otherwise.
//   similar     optional: ids of cards that may be duplicates. One card of the pair is enough.
//
// [] means "none, on purpose". LEAVING A LIST OUT means "not tagged yet", and the card shows
// up under "needs work" (unless it's an idea or shelved).
//
// The tags are listed in tags.js. Times, hands, distances, gates and openers come later, and
// draw weights will go with the draw rules.

const CARDS = [

  // ---------------------------------------------------------------- Quarterstaff (27 Oct)

  { "id": "quick-high-strike", "name": "Quick high strike",
    "text": "With a middle grip, one end snaps out at the head. Little force.",
    "catch": "Speed over hurt. The other end stays ready.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "stances": ["attack"],
    "does": ["attack"], "families": ["strike"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "heavy-overhead-swing", "name": "Heavy overhead swing",
    "text": "Hands at the end, full arc. Breaks shins and skulls.",
    "catch": "Everything goes in. A miss twists you round.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "stances": ["attack", "charge"],
    "does": ["attack"], "families": ["swing"], "situations": ["heavy"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "low-sweep", "name": "Low sweep",
    "text": "Sweeps at the ankles to trip them.",
    "catch": "Floors them without wounding.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "stances": ["attack", "await"],
    "does": ["control"], "families": ["swing"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "rising-strike", "name": "Rising strike",
    "text": "The lower end comes up from below.",
    "catch": "Flows naturally after anything high.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "stances": ["attack"],
    "does": ["attack"], "families": ["strike"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "thrust", "name": "Thrust",
    "text": "The end goes straight out, feet planted.",
    "catch": "Doesn't pursue. It holds them off.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "stances": ["await", "attack"],
    "does": ["attack", "threaten"], "families": ["thrust"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "level-the-staff", "name": "Level the staff",
    "text": "Point it at their face. Closing in means walking into it.",
    "catch": "Gives up the initiative to own the distance.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "stances": ["await", "defend"],
    "does": ["threaten"], "families": [], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "shove", "name": "Staff shove",
    "text": "Both hands push with the shaft.",
    "catch": "For distance and balance, not damage.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "stances": ["charge", "attack"],
    "does": ["control"], "families": ["shove"], "situations": ["clinch", "disengage"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "shaft-block", "name": "Shaft block",
    "text": "Staff across the body.",
    "catch": "The plain, reliable answer.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "stances": ["defend"],
    "does": ["block"], "families": ["block"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "back-off-behind-the-staff", "name": "Back off behind the staff",
    "text": "Backs away holding the end levelled at them. If they charge into it, your next card is very quick, even automatic.",
    "catch": "The slowest way to back off, and your footing is less solid, because you're focused on holding the staff.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "stances": ["flee", "defend"],
    "does": ["move", "threaten"], "families": ["retreat"], "situations": ["disengage"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "shin-cracker", "name": "Shin-cracker",
    "text": "A heavy, low strike with your hands at the end.",
    "note": "A targeting card.",
    "source": "weapon", "weapon": "staff", "rarity": "uncommon", "stances": ["attack"],
    "does": ["attack"], "families": ["strike"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "knuckle-rapper", "name": "Knuckle-rapper",
    "text": "A quick strike at their weapon hands. Loosens their grip and may disarm them.",
    "note": "A targeting card.",
    "source": "weapon", "weapon": "staff", "rarity": "uncommon", "stances": ["attack"],
    "does": ["attack", "control"], "families": ["strike"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "two-ends", "name": "Two ends",
    "text": "One end, then the other: two blows in one card.",
    "catch": "A single dodge only escapes the first.",
    "source": "weapon", "weapon": "staff", "rarity": "uncommon", "stances": ["attack"],
    "does": ["attack"], "families": ["strike"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "pinned", "name": "Pinned",
    "text": "Sweep them down, then plant the end on their chest.",
    "note": "Unlike Foot on their chest, it knocks them down itself, and it uses the staff rather than your foot.",
    "source": "weapon", "weapon": "staff", "rarity": "rare", "stances": ["attack"],
    "does": ["control"], "families": ["pin"], "situations": [],
    "reaction": "no", "status": "draft", "check": true,
    "similar": ["foot-on-their-chest"] },

  { "id": "shift-grip", "name": "Shift grip",
    "text": "Gets your hands ready, so your next card is faster if it uses the new grip.",
    "catch": "If the next card already matched your grip, you only lose time.",
    "note": "Name not final. Dan also thought a reaction version could be fun, but that's shelved.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "stances": [],
    "does": ["glue"], "families": [], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  // ---------------------------------------------------------------- General: footwork (27 Oct)

  { "id": "step-in", "name": "Step in",
    "text": "Closes the distance. Good against long weapons.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["attack", "charge"],
    "does": ["move", "dodge"], "families": ["step"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "step-back", "name": "Step back",
    "text": "Opens the distance.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["defend", "flee"],
    "does": ["move", "dodge"], "families": ["step"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "sidestep-left", "name": "Sidestep left",
    "text": "A guess made in advance, like a goalkeeper diving the moment the ball is kicked.",
    "catch": "Fast, and either right or wrong.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["defend"],
    "does": ["dodge"], "families": ["sidestep"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "sidestep-right", "name": "Sidestep right",
    "text": "A guess made in advance, like a goalkeeper diving the moment the ball is kicked.",
    "catch": "Fast, and either right or wrong.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["defend"],
    "does": ["dodge"], "families": ["sidestep"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "roll-left", "name": "Roll left",
    "text": "Rolls out of the way and brings you back up.",
    "note": "Whether rolling should be rarer is open.",
    "source": "body", "weapon": null, "rarity": "uncommon", "stances": ["defend", "flee"],
    "does": ["dodge"], "families": ["roll"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "roll-right", "name": "Roll right",
    "text": "Rolls out of the way and brings you back up.",
    "note": "Whether rolling should be rarer is open.",
    "source": "body", "weapon": null, "rarity": "uncommon", "stances": ["defend", "flee"],
    "does": ["dodge"], "families": ["roll"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "dive-out-of-the-way", "name": "Dive out of the way",
    "text": "The panicked dodge.",
    "catch": "Leaves you worse off than a roll.",
    "note": "How rare dives should be is open.",
    "source": "body", "weapon": null, "rarity": "uncommon", "stances": ["flee", "defend"],
    "does": ["dodge"], "families": ["dive"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "reactive-sidestep", "name": "Reactive sidestep",
    "text": "Waits a beat to see what's coming, then takes the best step, which can be in.",
    "catch": "Safer than guessing, but can be too slow for a quick jab.",
    "note": "A planned card, despite the name.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["await"],
    "does": ["dodge"], "families": ["sidestep", "reactive dodge"], "situations": [],
    "reaction": "no", "status": "draft", "check": true,
    "similar": ["reactive-dodge"] },

  { "id": "reactive-dodge", "name": "Reactive dodge",
    "text": "Waits a beat to see what's coming, then dodges the best way it can, which can be in.",
    "catch": "Safer than guessing, but can be too slow for a quick jab.",
    "note": "A planned card, despite the name. How it differs from Reactive sidestep isn't written down.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["await"],
    "does": ["dodge"], "families": ["reactive dodge"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "disengage", "name": "Disengage",
    "text": "Gets you away when they're too close.",
    "note": "Stands in for several variants.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["defend", "flee"],
    "does": ["move"], "families": ["retreat"], "situations": ["disengage", "clinch"],
    "reaction": "no", "status": "placeholder", "check": true },

  { "id": "slip-away", "name": "Slip away",
    "text": "Gets out of sight. Easier the further away they are, such as after running away.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["flee"],
    "does": ["move"], "families": ["retreat"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "hide", "name": "Hide",
    "text": "The stationary version of Slip away.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["flee"],
    "does": [], "families": [], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "run-away", "name": "Run away",
    "text": "Gets away from them. Good before Slip away.",
    "note": "The draft lists it with the fear cards that arrive on their own. It's in normal draws here so you can plan it before Slip away.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["flee"],
    "does": ["move"], "families": ["retreat"], "situations": ["fear"],
    "reaction": "no", "status": "draft", "check": true },

  // ---------------------------------------------------------------- General: getting up (1 Dec)

  { "id": "get-up", "name": "Get up",
    "text": "Gets you back on your feet.",
    "catch": "Everyone expects it.",
    "note": "If you start a turn prone, you pretty much always draw a way to get up. It has no stance for now, so any stance could bring it.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": [], "families": ["get up"], "situations": ["get up", "floored"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "block-and-get-up", "name": "Block and get up",
    "text": "Blocks from the floor first, then gets up.",
    "note": "Working name.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["defend"],
    "does": ["block"], "families": ["get up"], "situations": ["get up", "floored"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "roll-away-and-get-up", "name": "Roll away and get up",
    "text": "Rolls clear first, then gets up.",
    "note": "Working name.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["flee", "defend"],
    "does": ["dodge", "move"], "families": ["get up", "roll"], "situations": ["get up", "floored"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "roll-onto-your-feet", "name": "Roll onto your feet",
    "text": "Gets up by rolling straight onto your feet.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["attack"],
    "does": [], "families": ["get up", "roll"], "situations": ["get up", "floored"],
    "reaction": "no", "status": "draft", "check": true },

  // ---------------------------------------------------------------- General: body (27 Oct)

  { "id": "punch", "name": "Punch",
    "text": "Dead weight with a staff in both hands, exactly right when disarmed or in a clinch.",
    "note": "Stands in for many variants.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["attack"],
    "does": ["attack"], "families": ["punch"], "situations": ["clinch"],
    "reaction": "no", "status": "placeholder", "check": true },

  { "id": "kick", "name": "Kick",
    "text": "A basic kick.",
    "note": "Stands in for many variants.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["attack"],
    "does": ["attack"], "families": ["kick"], "situations": [],
    "reaction": "no", "status": "placeholder", "check": true },

  { "id": "brace", "name": "Brace",
    "text": "Gets your body ready to take a hit.",
    "note": "None of the \"does\" tags fit.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["defend"],
    "does": [], "families": ["brace"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "throw-weapon", "name": "Throw weapon",
    "text": "Throws what you're holding.",
    "catch": "You no longer have it.",
    "note": "A planned card, unlike Let go of weapon.",
    "source": "body", "weapon": "any", "rarity": "common", "stances": ["attack"],
    "does": ["attack"], "families": [], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  // ---------------------------------------------------------------- General: mind (27 Oct)

  { "id": "take-a-breath", "name": "Take a breath",
    "text": "A moment to recover.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": ["await"],
    "does": ["recover"], "families": ["breather"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "calm", "name": "Calm",
    "text": "Steadies you. May pay off next turn.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": ["await"],
    "does": ["recover"], "families": ["breather"], "situations": ["fear"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "analyse", "name": "Analyse",
    "text": "Studies your opponent. May pay off next turn.",
    "note": "How much analysis shows is undecided.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": ["await"],
    "does": ["read"], "families": ["scan"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "assess-damage", "name": "Assess damage",
    "text": "Finds out how badly you're hurt.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": ["defend"],
    "does": ["read"], "families": [], "situations": ["hurt"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "apply-pressure", "name": "Apply pressure",
    "text": "Presses on a wound.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": ["defend"],
    "does": ["recover"], "families": [], "situations": ["hurt"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "scan-surroundings", "name": "Scan surroundings",
    "text": "Looks for opportunities, and for a second enemy if there ever are several.",
    "note": "Maybe await and defend.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": ["await"],
    "does": ["read"], "families": ["scan"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "scan-for-exits", "name": "Scan for exits",
    "text": "Looks for a way out. The flee version of Scan surroundings.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": ["flee"],
    "does": ["read"], "families": ["scan"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "bellow", "name": "Bellow",
    "text": "Intimidates them and raises your own adrenaline.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": ["charge", "await"],
    "does": ["threaten"], "families": ["taunt"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "grit-teeth", "name": "Grit teeth",
    "text": "Raises brace, lowers pain and maybe raises adrenaline. Can clear pain cards that played themselves.",
    "note": "Possibly an attack card that's much likelier when you're hurt.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": ["attack"],
    "does": ["recover"], "families": ["brace"], "situations": ["hurt"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "pray", "name": "Pray",
    "text": "A prayer in the middle of a fight.",
    "note": "Marked as just an idea in the general pool.",
    "source": "mind", "weapon": null, "rarity": "common", "reaction": "no", "status": "idea" },

  // ---------------------------------------------------------------- Cards that arrive on their own
  // How these come up isn't worked out, so they stay out of normal draws for now.

  { "id": "falter", "name": "Falter",
    "text": "Uses up time, but restores a little composure.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": [],
    "does": ["recover"], "families": ["fear"], "situations": ["fear"],
    "reaction": "no", "status": "draft", "check": true, "drawn": false },

  { "id": "swallow", "name": "Swallow",
    "text": "Uses up time, but restores a little composure.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": [],
    "does": ["recover"], "families": ["fear"], "situations": ["fear"],
    "reaction": "no", "status": "draft", "check": true, "drawn": false,
    "similar": ["falter"] },

  { "id": "back-off", "name": "Back off",
    "text": "Gives ground because you're frightened.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": ["flee"],
    "does": ["move"], "families": ["retreat", "fear"], "situations": ["fear"],
    "reaction": "no", "status": "draft", "check": true, "drawn": false },

  { "id": "flinch", "name": "Flinch",
    "text": "Mostly wastes the moment, but sometimes helps by accident.",
    "note": "Can come up in reaction windows. Its moments aren't tagged yet.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": [],
    "does": [], "families": ["fear"], "situations": ["fear"],
    "reaction": "yes", "status": "draft", "check": true, "drawn": false },

  { "id": "freeze-up", "name": "Freeze up",
    "text": "You lock up.",
    "note": "Can come up in reaction windows. Its moments aren't tagged yet. Claude: it might beat a feint by accident.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": [],
    "does": [], "families": ["fear"], "situations": ["fear"],
    "reaction": "yes", "status": "draft", "check": true, "drawn": false },

  { "id": "stand-paralysed", "name": "Stand paralysed",
    "text": "You're too frightened to move.",
    "note": "Also called Remain paralysed, which may suit reactions better. Can come up in reaction windows. Its moments aren't tagged yet.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": [],
    "does": [], "families": ["fear"], "situations": ["fear"],
    "reaction": "yes", "status": "draft", "check": true, "drawn": false,
    "similar": ["freeze-up"] },

  { "id": "wince", "name": "Wince",
    "text": "Pain makes you wince.",
    "note": "Plays itself onto your timeline. Pain's part in reactions is shelved.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": [], "families": [], "situations": ["hurt"],
    "reaction": "no", "status": "draft", "check": true, "drawn": false },

  // ---------------------------------------------------------------- To build a plan around (1 Dec)

  { "id": "kick-them-while-theyre-down", "name": "Kick them while they're down",
    "text": "Best when they're prone. The payoff card that started this group.",
    "catch": "Needs them on the floor.",
    "source": "body", "weapon": null, "rarity": "uncommon", "stances": ["attack"],
    "does": ["attack"], "families": ["kick"], "situations": ["grounded"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "stomp", "name": "Stomp",
    "text": "A quick hit, best when they're prone.",
    "catch": "If they're still standing, maybe a much worse stomp on their foot.",
    "source": "body", "weapon": null, "rarity": "uncommon", "stances": ["attack"],
    "does": ["attack"], "families": ["kick"], "situations": ["grounded"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "drive-the-end-down", "name": "Drive the end down",
    "text": "Slams the staff's end straight down into someone prone.",
    "catch": "Needs them on the floor.",
    "note": "Name open.",
    "source": "weapon", "weapon": "staff", "rarity": "uncommon", "stances": ["attack"],
    "does": ["attack"], "families": ["thrust"], "situations": ["grounded"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "kick-their-arm-away", "name": "Kick their arm out from under them",
    "text": "As they get up, kicks away the arm they're pushing up with.",
    "note": "Was Kick their arm away, which made little sense unless they were prone.",
    "catch": "Weak. It only buys time.",
    "source": "body", "weapon": null, "rarity": "uncommon", "stances": ["attack"],
    "does": ["control"], "families": ["kick"], "situations": ["grounded"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "dont-let-them-up", "name": "Don't let them up",
    "text": "Waits by someone prone, then hits them as they start to rise.",
    "catch": "If they stay down, you just stand there.",
    "source": "body", "weapon": null, "rarity": "uncommon", "stances": ["await"],
    "does": ["attack"], "families": [], "situations": ["grounded"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "foot-on-their-chest", "name": "Foot on their chest",
    "text": "Pins someone prone and leaves your staff free.",
    "catch": "You can't go anywhere.",
    "source": "body", "weapon": null, "rarity": "uncommon", "stances": ["attack"],
    "does": ["control"], "families": ["pin"], "situations": ["grounded"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "stand-on-their-weapon", "name": "Stand on their weapon",
    "text": "When their weapon is on the floor, they have to pull it free or let go. Works if they're prone, or after a big overhead misses and hits the ground.",
    "catch": "Cancelled if there's nothing to stand on.",
    "note": "Dan's standout. Grounded only covers part of it: a missed overhead has no tag.",
    "source": "body", "weapon": null, "rarity": "uncommon", "stances": ["await", "attack"],
    "does": ["control"], "families": [], "situations": ["grounded"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "line-it-up", "name": "Line it up",
    "text": "Makes your next attack much more precise. Safest when they're dazed.",
    "catch": "Takes time, so they might hit you first.",
    "note": "None of the \"does\" tags fit well. Glue is the closest.",
    "source": "mind", "weapon": null, "rarity": "uncommon", "stances": ["await", "attack"],
    "does": ["glue"], "families": [], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "hit-where-it-hurts", "name": "Hit where it hurts",
    "text": "Goes for a wound.",
    "catch": "If they're not wounded, it's a pretty pathetic general attack.",
    "note": "There's no tag for \"they're wounded\".",
    "source": "body", "weapon": null, "rarity": "uncommon", "stances": ["attack"],
    "does": ["attack"], "families": [], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "punish-overreach", "name": "Punish overreach",
    "text": "A hard hit while they're recovering from a miss or overreach.",
    "catch": "You have to get them to miss first.",
    "note": "There's no tag for \"they've missed\".",
    "source": "body", "weapon": null, "rarity": "uncommon", "stances": ["await", "attack"],
    "does": ["attack"], "families": [], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "send-them-sprawling", "name": "Send them sprawling",
    "text": "After a miss or overreach, shoves them the way they're already going, maybe to the floor.",
    "catch": "If they're not moving, it's a weak shove.",
    "note": "Name open. There's no tag for \"they've missed\".",
    "source": "body", "weapon": null, "rarity": "uncommon", "stances": ["await", "attack"],
    "does": ["control"], "families": ["shove"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "kick-their-weapon-away", "name": "Kick their weapon away",
    "text": "Stops a disarmed enemy simply picking their weapon back up.",
    "catch": "Needs a dropped weapon.",
    "note": "There's no tag for \"they're disarmed\".",
    "source": "body", "weapon": null, "rarity": "uncommon", "stances": ["attack"],
    "does": ["control"], "families": ["kick"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "make-them-flinch", "name": "Make them flinch",
    "text": "Lunges at a frightened enemy without meaning to hit, hoping they'll react.",
    "catch": "Does little if they hold their nerve.",
    "note": "There's no tag for \"they're frightened\".",
    "source": "mind", "weapon": null, "rarity": "uncommon", "stances": ["attack", "await"],
    "does": ["threaten"], "families": [], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "leave-them-a-way-out", "name": "Leave them a way out",
    "text": "Steps aside so a frightened enemy can run.",
    "catch": "They may stay and use the space.",
    "note": "There's no tag for \"they're frightened\".",
    "source": "body", "weapon": null, "rarity": "uncommon", "stances": ["await", "defend"],
    "does": ["move"], "families": [], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "kick-from-the-floor", "name": "Kick from the floor",
    "text": "Goes for their knees while you're prone. Works after a dive, or as a follow-up to a reactive dodge.",
    "catch": "You're still on the floor.",
    "source": "body", "weapon": null, "rarity": "uncommon", "stances": ["defend", "attack"],
    "does": ["attack"], "families": ["kick"], "situations": ["floored"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "play-dead", "name": "Play dead",
    "text": "Lures them in while you're prone, especially after a nasty hit.",
    "catch": "If they don't believe it, you're lying there helpless.",
    "note": "Rarer (Dan), but which rarity is open. Maybe needs imagination. Might work very well on skeletons.",
    "source": "mind", "weapon": null, "rarity": "uncommon", "stances": ["await", "flee"],
    "does": [], "families": [], "situations": ["floored"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "dont-let-them-breathe", "name": "Don't let them breathe",
    "text": "Relentless: for the rest of the turn, all your cards are faster. For when you want to end the fight soon.",
    "catch": "Costs a lot of exhaustion, and maybe fatigue.",
    "note": "Rarer, but which rarity is open. None of the \"does\" tags fit.",
    "source": "mind", "weapon": null, "rarity": "uncommon", "stances": ["charge", "attack"],
    "does": [], "families": [], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  // ---------------------------------------------------------------- Rush cards (2 Dec)
  // Charge is the stance; rush cards are the action. Crossing happens anyway, but a rush card
  // does it faster, so they get no time for an opener. Most work like glue: the payoff is
  // your next card. In melee they add a little momentum to it, at the cost of their own time,
  // and make bailing out harder.

  { "id": "approach", "name": "Approach",
    "text": "Walks up to them, with no special flair.",
    "note": "Dan: doing it explicitly is always better than letting it happen on its own.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["charge", "attack"],
    "does": ["move"], "families": ["step"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "rush-in", "name": "Rush in",
    "text": "Closes the distance fast, then your next card starts.",
    "catch": "Adds only a little momentum to your next card. You can still pull up short.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["charge"],
    "does": ["move", "glue"], "families": ["rush"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "charge", "name": "Charge",
    "text": "Closes the distance and attacks in one: your next card plays during the run, with its momentum behind it.",
    "catch": "Once you're running, you can't stop, so a set polearm or a braced shield punishes you.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["charge"],
    "does": ["move", "glue"], "families": ["rush"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "walk-them-down", "name": "Walk them down",
    "text": "A relentless advance. Still fairly fast, and a bit intimidating.",
    "catch": "Slower than rushing, but you stay balanced.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["charge", "attack"],
    "does": ["move", "threaten"], "families": ["rush"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "barrel-in", "name": "Barrel in",
    "text": "Crashes in, putting huge momentum into your next card.",
    "catch": "Your next card is much less accurate. Great with cards that don't need aim, like Body slam, Staff shove or Thrust.",
    "note": "A rushing thrust is fairly easy to dodge, but devastating if it lands, even if it isn't aimed at anything.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["charge"],
    "does": ["move", "glue"], "families": ["rush"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "leap-in", "name": "Leap in",
    "text": "Jumps across the last of the distance.",
    "catch": "In the air, you can't change direction.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["charge"],
    "does": ["move", "glue"], "families": ["rush"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "weave-in", "name": "Weave in",
    "text": "An approach that's harder to hit with a thrust or a bolt.",
    "catch": "Slower.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["charge", "attack"],
    "does": ["move", "dodge"], "families": ["rush"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "battlecry-rush", "name": "Battlecry charge",
    "text": "A charge and a bellow in one: closes the distance and attacks, intimidates them, and raises your adrenaline.",
    "catch": "Slightly worse than either on its own, but quicker than playing both. Too busy screaming to aim, so your next card is less accurate.",
    "note": "Merged with Yelling rush, which said much the same.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["charge"],
    "does": ["move", "threaten", "glue"], "families": ["rush", "taunt"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "body-slam", "name": "Body slam",
    "text": "Hits them with your whole body. You stay on your feet.",
    "catch": "If you miss, you might topple over.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["charge"],
    "does": ["attack", "control"], "families": ["slam"], "situations": ["clinch"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "tackle", "name": "Tackle",
    "text": "Takes them to the floor, meaning to end up on top.",
    "catch": "You're on the floor too.",
    "note": "Sets up grounded cards. Full grappling is still parked.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["charge"],
    "does": ["control"], "families": ["slam"], "situations": ["clinch"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "drive-them-back", "name": "Drive them back",
    "text": "Keeps stepping in so they have to keep retreating.",
    "note": "Losing ground doesn't mean anything yet, so for now it's mostly pressure.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["charge", "attack"],
    "does": ["move", "control"], "families": [], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "staff-ram", "name": "Staff ram",
    "text": "End first, with your weight behind it. Pushes them back.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "stances": ["charge", "attack"],
    "does": ["attack", "control"], "families": ["thrust"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "lunging-thrust", "name": "Lunging thrust",
    "text": "A thrust with one big step behind it.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "stances": ["attack", "charge"],
    "does": ["attack", "move"], "families": ["thrust"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "running-thrust", "name": "Running thrust",
    "text": "Point forward, almost like a joust, with the whole run behind it.",
    "catch": "Fairly easy to dodge, but devastating if it lands.",
    "note": "Any vaguely pointed weapon could have one. Barrel in and Thrust together make something similar.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "stances": ["charge"],
    "does": ["attack", "move"], "families": ["thrust", "rush"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "running-overhead", "name": "Running overhead",
    "text": "A heavy overhead swing with a run-up.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "stances": ["charge"],
    "does": ["attack", "move"], "families": ["swing", "rush"], "situations": ["heavy"],
    "reaction": "no", "status": "draft", "check": true },

  // ---------------------------------------------------------------- Filling defend, await and flee (2 Dec)

  // Defend: meeting their weapon

  { "id": "high-block", "name": "High block",
    "text": "Staff raised across, covering your head.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "stances": ["defend"],
    "does": ["block"], "families": ["block"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "low-block", "name": "Low block",
    "text": "Staff dropped low, covering your legs.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "stances": ["defend"],
    "does": ["block"], "families": ["block"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "beat-aside", "name": "Beat aside",
    "text": "Knocks their weapon off its line.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "stances": ["defend", "await"],
    "does": ["block"], "families": ["parry"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "deflect", "name": "Deflect",
    "text": "Lets their blow slide off the shaft instead of meeting it.",
    "catch": "Takes less force than a block, but needs good timing.",
    "note": "Angle it off is the panicked reaction version. Turn it aside would also work as a name.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "stances": ["defend"],
    "does": ["block"], "families": ["parry"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "bind", "name": "Bind",
    "text": "Catches their weapon on the shaft and holds it there.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "stances": ["defend", "await"],
    "does": ["block", "control"], "families": ["parry"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "block-and-counter", "name": "Block and counter",
    "text": "Blocks with one end, then hits straight back with the other.",
    "catch": "If the block doesn't land cleanly, there's no counter.",
    "note": "Dan's idea. Working name; Block and butt or Catch and counter were suggested.",
    "source": "weapon", "weapon": "staff", "rarity": "uncommon", "stances": ["defend"],
    "does": ["block", "attack"], "families": ["block"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "keep-your-guard-up", "name": "Keep your guard up",
    "text": "Raises the staff defensively for the rest of the turn. Defensive cards get shorter windups, and normal defensive cards can show up in reaction windows.",
    "catch": "All your attacks get longer windups.",
    "note": "Dan's idea. Working name. A passive card: it lasts the whole turn, unless you play another passive card. How it changes reaction windows hasn't been thought through.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "stances": ["defend"],
    "does": ["block"], "families": [], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  // Defend: making space

  { "id": "kick-away", "name": "Kick away",
    "text": "A push kick that drives them back.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["defend"],
    "does": ["control", "move"], "families": ["kick"], "situations": ["disengage", "clinch"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "shove-away", "name": "Shove away",
    "text": "Shoves them off you.",
    "note": "Staff shove is the staff version.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["defend"],
    "does": ["control", "move"], "families": ["shove"], "situations": ["disengage", "clinch"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "keep-them-at-bay", "name": "Keep them at bay",
    "text": "Swings your weapon wildly, so there's a space they can't step into.",
    "catch": "Tiring, and it doesn't really hit anything.",
    "source": "body", "weapon": "any", "rarity": "common", "stances": ["defend", "flee"],
    "does": ["threaten"], "families": [], "situations": ["disengage"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "wide-sweep", "name": "Wide sweep",
    "text": "A wide swing that makes space as you back away.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "stances": ["defend", "flee"],
    "does": ["threaten", "move"], "families": ["swing"], "situations": ["disengage"],
    "reaction": "no", "status": "draft", "check": true },

  // Flee: three ways of backing off, plus Back off behind the staff (with the staff cards)

  { "id": "give-ground", "name": "Give ground",
    "text": "Backs off quickly, with good footwork.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["flee", "defend"],
    "does": ["move"], "families": ["retreat"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "back-away", "name": "Back away",
    "text": "Backs off ready for them, so your next card comes quicker if they come in. The mirror of Walk them down.",
    "catch": "Slower than Give ground, though your footwork is still good.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["flee", "defend"],
    "does": ["move"], "families": ["retreat"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "prod-as-you-go", "name": "Prod as you go",
    "text": "Backs off, jabbing at them as they follow.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "stances": ["flee", "defend"],
    "does": ["move", "threaten", "attack"], "families": ["thrust", "retreat"], "situations": ["disengage"],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "beg-for-mercy", "name": "Beg for mercy",
    "text": "Throws yourself on their mercy.",
    "catch": "Mindless things ignore it, and most monsters won't care. Might help against a compassionate orc or another adventurer.",
    "note": "Dan's idea. Could also be a fear card. How mercy would work at all is open.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": ["flee"],
    "does": [], "families": ["fear"], "situations": ["fear"],
    "reaction": "no", "status": "draft", "check": true },

  // Await: waiting for their attack, then answering it. It can waste time, but it saves stamina.

  { "id": "ready-guard", "name": "Ready guard",
    "text": "Waits for their attack, then blocks it wherever it comes.",
    "catch": "Slower to commit, but always in the right place. Wasted time if they don't attack.",
    "source": "body", "weapon": "any", "rarity": "common", "stances": ["await", "defend"],
    "does": ["block"], "families": ["block"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "wait-for-it", "name": "Wait for it",
    "text": "Waits for their attack, then counters into the opening it leaves.",
    "catch": "Wasted time if they don't attack.",
    "source": "body", "weapon": null, "rarity": "common", "stances": ["await"],
    "does": ["attack"], "families": [], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  { "id": "stop-thrust", "name": "Stop-thrust",
    "text": "Catches them with the end as they step in. Especially good against rush cards.",
    "catch": "Wasted time if they don't come.",
    "note": "Set the staff (an idea) is the bigger version.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "stances": ["await"],
    "does": ["attack", "threaten"], "families": ["thrust"], "situations": [],
    "reaction": "no", "status": "draft", "check": true },

  // ---------------------------------------------------------------- Reactions: about to be hit (1 Dec)
  // The set hasn't been reviewed as a whole. Any dodge here can also come up when your guard
  // is going wrong (Bail out was never its own card).

  { "id": "duck", "name": "Duck",
    "text": "Drops your head under a high attack.",
    "catch": "Chops and stomps come down on you.",
    "note": "Added by Claude.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": ["dodge"], "families": [], "situations": [],
    "reaction": "yes", "moments": ["about to be hit", "guard going wrong"],
    "status": "draft", "check": true },

  { "id": "scramble-to-the-side", "name": "Scramble to the side",
    "text": "Gets you out of the way.",
    "catch": "Your feet are a mess, so your next card is slower.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": ["dodge"], "families": ["scramble"], "situations": [],
    "reaction": "yes", "moments": ["about to be hit", "guard going wrong"],
    "status": "draft", "check": true },

  { "id": "scramble-back", "name": "Scramble back",
    "text": "Gets you back in a hurry.",
    "catch": "Your feet are a mess, so your next card is slower. An attack that follows you may still hit.",
    "note": "Added by Claude.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": ["dodge", "move"], "families": ["scramble"], "situations": [],
    "reaction": "yes", "moments": ["about to be hit", "guard going wrong"],
    "status": "draft", "check": true },

  { "id": "scramble-inside", "name": "Scramble inside",
    "text": "A desperate stumble in past a long weapon.",
    "catch": "Your feet are a mess, so your next card is slower. Very bad against a short weapon.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": ["dodge", "move"], "families": ["scramble"], "situations": [],
    "reaction": "yes", "moments": ["about to be hit", "guard going wrong"],
    "status": "draft", "check": true },

  { "id": "drop-flat", "name": "Drop flat",
    "text": "Anything high goes over you.",
    "catch": "You're prone.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": ["dodge"], "families": ["dive"], "situations": [],
    "reaction": "yes", "moments": ["about to be hit", "guard going wrong"],
    "status": "draft", "check": true },

  { "id": "swat-away", "name": "Swat away",
    "text": "Knocks a light attack aside with whatever you're holding.",
    "catch": "Hopeless against anything heavy.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": ["block"], "families": ["block"], "situations": [],
    "reaction": "yes", "moments": ["about to be hit"], "status": "draft", "check": true },

  { "id": "throw-up-your-guard", "name": "Throw up your guard",
    "text": "Gets your shield or weapon in the way.",
    "catch": "A poor block, because it's improvised.",
    "note": "Added by Claude.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": ["block"], "families": ["block"], "situations": [],
    "reaction": "yes", "moments": ["about to be hit"], "status": "draft", "check": true },

  { "id": "forearm-block", "name": "Forearm block",
    "text": "Takes the blow on your arm instead of somewhere worse.",
    "catch": "Your arm pays for it.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": ["block"], "families": ["block"], "situations": [],
    "reaction": "yes", "moments": ["about to be hit"], "status": "draft", "check": true },

  { "id": "roll-with-it", "name": "Roll with it",
    "text": "Moves with a blunt blow to soften it.",
    "catch": "Edges still cut. Your feet end up where you hadn't intended.",
    "note": "None of the \"does\" tags fit.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": [], "families": ["brace"], "situations": [],
    "reaction": "yes", "moments": ["about to be hit"], "status": "draft", "check": true },

  { "id": "brace-up", "name": "Brace up",
    "text": "Gets you ready to take it, and you hope for the best.",
    "catch": "It may still maim or kill you.",
    "note": "None of the \"does\" tags fit.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": [], "families": ["brace"], "situations": [],
    "reaction": "yes", "moments": ["about to be hit"], "status": "draft", "check": true,
    "similar": ["brace"] },

  { "id": "grab-their-weapon", "name": "Grab their weapon",
    "text": "Could work on a staff or polearm. Harder on an axe, bad on a blade.",
    "catch": "Needs a free hand.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": ["control"], "families": ["grab"], "situations": [],
    "reaction": "yes", "moments": ["about to be hit"], "status": "draft", "check": true },

  { "id": "grab-their-wrist", "name": "Grab their wrist",
    "text": "Goes for the weapon arm instead, such as against a sword.",
    "catch": "Needs a free hand, and you have to be close. Likely a bad idea against a polearm.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": ["control"], "families": ["grab"], "situations": ["clinch"],
    "reaction": "yes", "moments": ["about to be hit"], "status": "draft", "check": true },

  { "id": "trade-blows", "name": "Trade blows",
    "text": "Makes sure you get a hit in as you're hit.",
    "catch": "You still get hit.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": ["attack"], "families": [], "situations": [],
    "reaction": "yes", "moments": ["about to be hit"], "status": "draft", "check": true },

  // ---------------------------------------------------------------- Reactions: attack going wrong (1 Dec)
  // Several of these change an attack that's already moving, and no "does" tag covers that.

  { "id": "pull-it-back", "name": "Pull it back",
    "text": "Tries to stop the attack.",
    "catch": "Harder the more momentum it has.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": [], "families": ["pull back"], "situations": [],
    "reaction": "yes", "moments": ["attack going wrong"], "status": "draft", "check": true },

  { "id": "wrench-it-back", "name": "Wrench it back",
    "text": "A harder, faster stop.",
    "catch": "Exhausting.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": [], "families": ["pull back"], "situations": [],
    "reaction": "yes", "moments": ["attack going wrong"], "status": "draft", "check": true },

  { "id": "turn-it-into-a-feint", "name": "Turn it into a feint",
    "text": "Makes the failing attack a feint.",
    "catch": "Early only.",
    "note": "Would depend on finesse.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": [], "families": [], "situations": [],
    "reaction": "yes", "moments": ["attack going wrong"], "status": "draft", "check": true },

  { "id": "redirect", "name": "Redirect",
    "text": "Changes where the attack is going.",
    "catch": "Early only, and weaker.",
    "note": "Added by Claude. Would depend on finesse when you're about to hit a shield.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": [], "families": [], "situations": [],
    "reaction": "yes", "moments": ["attack going wrong"], "status": "draft", "check": true },

  { "id": "let-go-of-weapon", "name": "Let go of weapon",
    "text": "Frees you from the swing.",
    "catch": "You're unarmed.",
    "source": "body", "weapon": "any", "rarity": "common", "stances": [],
    "does": [], "families": [], "situations": [],
    "reaction": "yes", "moments": ["attack going wrong"], "status": "draft", "check": true },

  { "id": "follow-it-round", "name": "Follow it round",
    "text": "Lets a miss spin you into your next swing.",
    "catch": "Your back is turned for a moment.",
    "note": "Maybe rarer.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": [], "families": [], "situations": [],
    "reaction": "yes", "moments": ["attack going wrong"], "status": "draft", "check": true },

  { "id": "find-your-feet", "name": "Find your feet",
    "text": "Shifts your footing to catch yourself, so missing with a heavy weapon costs less recovery.",
    "catch": "Only slightly.",
    "note": "Dan's card. Name open.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": ["recover"], "families": [], "situations": [],
    "reaction": "yes", "moments": ["attack going wrong"], "status": "draft", "check": true },

  { "id": "ease-off", "name": "Ease off",
    "text": "Lets your attack land softly on a shield, so you recover faster.",
    "catch": "Little force.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": [], "families": ["pull back"], "situations": [],
    "reaction": "yes", "moments": ["attack going wrong"], "status": "draft", "check": true },

  { "id": "put-your-back-into-it", "name": "Put your back into it",
    "text": "Tries to force your attack through a shield.",
    "catch": "Longer recovery if it fails.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": ["attack"], "families": [], "situations": [],
    "reaction": "yes", "moments": ["attack going wrong"], "status": "draft", "check": true },

  { "id": "shoulder-in", "name": "Shoulder in",
    "text": "Their shield stops your weapon, but the rest of you doesn't stop.",
    "catch": "You end up very close.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": ["control", "move"], "families": ["shove"], "situations": [],
    "reaction": "yes", "moments": ["attack going wrong"], "status": "draft", "check": true },

  // ---------------------------------------------------------------- Reactions: guard going wrong (1 Dec)
  // For a block or parry.

  { "id": "dig-in", "name": "Dig in",
    "text": "Against a heavy blow, plants your feet and puts everything into holding.",
    "catch": "You're stuck there if it doesn't hold.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": ["block"], "families": ["brace"], "situations": [],
    "reaction": "yes", "moments": ["guard going wrong"], "status": "draft", "check": true },

  { "id": "give-a-little", "name": "Give a little",
    "text": "Lets a heavy blow move you, using up some of its force.",
    "catch": "Your feet end up where you hadn't intended.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": ["block"], "families": ["brace"], "situations": [],
    "reaction": "yes", "moments": ["guard going wrong"], "status": "draft", "check": true,
    "similar": ["roll-with-it"] },

  { "id": "angle-it-off", "name": "Angle it off",
    "text": "Tilts your guard so a heavy blow slides away.",
    "catch": "Worse than before if you get it wrong.",
    "note": "Maybe needs finesse.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": ["block"], "families": ["block"], "situations": [],
    "reaction": "yes", "moments": ["guard going wrong"], "status": "draft", "check": true },

  { "id": "commit-to-the-block", "name": "Commit to the block",
    "text": "Treats a possible feint as real and blocks it.",
    "catch": "If it was a feint, the real attack finds you committed.",
    "note": "From Dan. Name open.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": ["block"], "families": ["block"], "situations": [],
    "reaction": "yes", "moments": ["guard going wrong"], "status": "draft", "check": true },

  { "id": "dont-bite", "name": "Don't bite",
    "text": "You suspect a feint, so you hold your guard for the real attack.",
    "catch": "If this one was real, you've let it through.",
    "note": "From Dan.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": [],
    "does": ["block"], "families": [], "situations": [],
    "reaction": "yes", "moments": ["guard going wrong"], "status": "draft", "check": true },

  { "id": "call-their-bluff", "name": "Call their bluff",
    "text": "You don't think they'll go through with it, so you counterattack while they're adjusting.",
    "catch": "If it was real, you've swung instead of blocking.",
    "note": "From Dan. Name open.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": [],
    "does": ["attack"], "families": [], "situations": [],
    "reaction": "yes", "moments": ["guard going wrong"], "status": "draft", "check": true },

  { "id": "shrug-it-off", "name": "Shrug it off",
    "text": "You suspect a feint but don't really care. You tank it and focus on your next card, which may come faster or hit harder.",
    "catch": "You take whatever comes.",
    "note": "From Dan. Name open; was Snap back. Rarer, because reactions shouldn't usually power up your next move, but which rarity is open. You can tank it with your shield or otherwise.",
    "source": "body", "weapon": null, "rarity": "uncommon", "stances": [],
    "does": [], "families": ["brace"], "situations": [],
    "reaction": "yes", "moments": ["guard going wrong"], "status": "draft", "check": true },

  { "id": "mind-your-fingers", "name": "Mind your fingers",
    "text": "Takes a hand off what you're blocking with, such as a shield or long shaft. Your fingers may be at risk, or it's just a vague feeling.",
    "catch": "A weaker grip, so you're more likely to be disarmed. Your fingers may never have been at risk.",
    "note": "Dan really loves it.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": [], "families": [], "situations": [],
    "reaction": "yes", "moments": ["guard going wrong"], "status": "draft", "check": true },

  // ---------------------------------------------------------------- Reactions: nothing is happening (1 Dec)

  { "id": "hold-your-ground", "name": "Hold your ground",
    "text": "Keeps your guard up and waits.",
    "catch": "Tiring.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": ["block"], "families": ["block"], "situations": [],
    "reaction": "yes", "moments": ["nothing happening"], "status": "draft", "check": true },

  { "id": "get-on-with-it", "name": "Get on with it",
    "text": "Starts your next card now.",
    "catch": "May be just what they wanted.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": [],
    "does": [], "families": [], "situations": [],
    "reaction": "yes", "moments": ["nothing happening"], "status": "draft", "check": true },

  { "id": "edge-closer", "name": "Edge closer",
    "text": "Closes a little distance without attacking.",
    "catch": "You're nearer if they strike first.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": ["move"], "families": ["step"], "situations": [],
    "reaction": "yes", "moments": ["nothing happening"], "status": "draft", "check": true },

  { "id": "edge-away", "name": "Edge away",
    "text": "Opens a little distance.",
    "catch": "Gives them room.",
    "note": "Added by Claude.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": ["move"], "families": ["step"], "situations": [],
    "reaction": "yes", "moments": ["nothing happening"], "status": "draft", "check": true },

  { "id": "egg-them-on", "name": "Egg them on",
    "text": "Tries to provoke an attack.",
    "catch": "It may work. Mindless things don't care.",
    "note": "Or Taunt.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": [],
    "does": ["threaten"], "families": ["taunt"], "situations": [],
    "reaction": "yes", "moments": ["nothing happening"], "status": "draft", "check": true },

  { "id": "snatch-a-breath", "name": "Snatch a breath",
    "text": "A small recovery.",
    "catch": "You're less ready if they attack.",
    "note": "Added by Claude.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": [],
    "does": ["recover"], "families": ["breather"], "situations": [],
    "reaction": "yes", "moments": ["nothing happening"], "status": "draft", "check": true },

  { "id": "make-a-run-for-it", "name": "Make a run for it",
    "text": "Gives up the plan to get away.",
    "catch": "Your back may be turned.",
    "note": "Added by Claude.",
    "source": "body", "weapon": null, "rarity": "common", "stances": [],
    "does": ["move"], "families": ["retreat"], "situations": [],
    "reaction": "yes", "moments": ["nothing happening"], "status": "draft", "check": true,
    "similar": ["run-away"] },

  // ---------------------------------------------------------------- Reactions: going on with the plan (1 Dec)

  { "id": "let-things-play-out", "name": "Let things play out",
    "text": "You carry on as planned.",
    "note": "Name open; also called Stick to the plan. Normally offered in every reaction window. Only fear or pain might take it away.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": [],
    "does": [], "families": [], "situations": [],
    "reaction": "only",
    "moments": ["about to be hit", "attack going wrong", "guard going wrong", "nothing happening"],
    "status": "draft", "check": true },

  { "id": "see-it-through", "name": "See it through",
    "text": "You go on with your own plan with more dedication, knowing you may be hit.",
    "note": "Dan's card. Working name. Open: exactly what the dedication does, and whether it covers the next card or the rest of the plan. Its moments aren't tagged yet.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": [],
    "does": [], "families": [], "situations": [],
    "reaction": "yes", "status": "draft", "check": true },

  // ================================================================ Ideas and shelved cards
  // Hidden by default and not fully tagged. ideas.md has the discussion behind them.

  // ---------------------------------------------------------------- Signature cards, parked

  { "id": "unbroken-circle", "name": "Unbroken circle",
    "text": "A spinning, mostly impenetrable perimeter for a whole turn.",
    "note": "Dan's favourite. Signature cards each break one rule, so they're parked until the ordinary rules work.",
    "source": "weapon", "weapon": "staff", "rarity": "legendary", "reaction": "no", "status": "shelved" },

  { "id": "the-mill", "name": "The mill",
    "text": "Hits every few quarters for as long as your stamina lasts.",
    "note": "Signature card. Parked until the ordinary rules work.",
    "source": "weapon", "weapon": "staff", "rarity": "legendary", "reaction": "no", "status": "shelved" },

  { "id": "ferrymans-pole", "name": "Ferryman's pole",
    "text": "Ignores distance and holds the enemy where it is.",
    "note": "Signature card. Parked until the ordinary rules work.",
    "source": "weapon", "weapon": "staff", "rarity": "legendary", "reaction": "no", "status": "shelved" },

  // ---------------------------------------------------------------- Staff and acrobatic ideas

  { "id": "staff-spin-show-off", "name": "Spin: showing off",
    "text": "Intimidates them and gives you some adrenaline. Hurts nobody.",
    "note": "Dan liked all three spins, likely at different rarities. Name open.",
    "source": "weapon", "weapon": "staff", "rarity": "uncommon", "reaction": "no", "status": "idea", "check": true },

  { "id": "staff-spin-wall", "name": "Spin: spinning wall",
    "text": "Whatever steps in gets hit.",
    "catch": "Tiring.",
    "note": "Dan liked all three spins, likely at different rarities. Name open.",
    "source": "weapon", "weapon": "staff", "rarity": "uncommon", "reaction": "no", "status": "idea", "check": true },

  { "id": "staff-spin-winding-up", "name": "Spin: winding up",
    "text": "A huge amount of arc, and devastating.",
    "catch": "Slow, obvious, and a long recovery if it misses.",
    "note": "Dan liked all three spins, likely at different rarities. Name open, and maybe where a poetic one earns its place.",
    "source": "weapon", "weapon": "staff", "rarity": "rare", "reaction": "no", "status": "idea", "check": true },

  { "id": "backflip", "name": "Backflip",
    "text": "For an acrobatic fighter.",
    "catch": "Exhausting and risky.",
    "note": "Dan's idea. Gated by footwork and coordination, and maybe brought in by a background such as dancer.",
    "source": "body", "weapon": null, "rarity": "rare", "reaction": "no", "status": "idea", "check": true },

  { "id": "slip-thrust", "name": "Slip thrust",
    "text": "Your back hand slides up the shaft, so your reach suddenly grows.",
    "note": "Claude's idea, not reviewed.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "reaction": "no", "status": "idea", "check": true },

  { "id": "set-the-staff", "name": "Set the staff",
    "text": "Butt on the ground, tip at the enemy, like a boar spear.",
    "catch": "Punishes a charge, but little else.",
    "note": "Claude's idea, not reviewed.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "stances": ["await"], "reaction": "no", "status": "idea", "check": true },

  { "id": "pry", "name": "Pry",
    "text": "Gets an end behind their knee and levers it.",
    "note": "Claude's idea, not reviewed.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "reaction": "no", "status": "idea", "check": true },

  { "id": "pass-behind-the-back", "name": "Pass behind the back",
    "text": "A flashier glue card that changes sides.",
    "note": "Claude's idea, not reviewed.",
    "source": "weapon", "weapon": "staff", "rarity": "uncommon", "does": ["glue"], "reaction": "no", "status": "idea", "check": true },

  { "id": "throw-the-staff", "name": "Throw the staff",
    "text": "A desperate throw.",
    "catch": "Leaves you empty-handed.",
    "note": "Claude's idea, not reviewed.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "reaction": "no", "status": "idea", "check": true,
    "similar": ["throw-weapon"] },

  { "id": "pole-vault", "name": "Pole vault",
    "text": "Uses the staff to vault over or past them.",
    "note": "Claude's idea, not reviewed. Acrobatic.",
    "source": "weapon", "weapon": "staff", "rarity": "rare", "reaction": "no", "status": "idea", "check": true },

  { "id": "vaulting-kick", "name": "Vaulting kick",
    "text": "Hang on the planted staff and kick with both feet.",
    "note": "Claude's idea, not reviewed. Acrobatic.",
    "source": "weapon", "weapon": "staff", "rarity": "rare", "reaction": "no", "status": "idea", "check": true },

  { "id": "hop-the-sweep", "name": "Hop the sweep",
    "text": "Uses the staff to push off and jump a low attack. It's a guess.",
    "note": "Claude's idea, not reviewed. Acrobatic.",
    "source": "weapon", "weapon": "staff", "rarity": "uncommon", "reaction": "no", "status": "idea", "check": true },

  { "id": "leaping-overhead", "name": "Leaping overhead",
    "text": "Spin into a jumping overhead.",
    "catch": "Nearly impossible to bail out of.",
    "note": "Claude's idea, not reviewed. Acrobatic.",
    "source": "weapon", "weapon": "staff", "rarity": "rare", "reaction": "no", "status": "idea", "check": true },

  // ---------------------------------------------------------------- Opener ideas (Dan, 2 Dec)
  // Openers are played before you lock your plan (design.md, Openers). Names may change.

  { "id": "get-creative", "name": "Get creative",
    "text": "Draws one or two more cards, depending on imagination, with a higher chance of rarer ones.",
    "note": "An opener. Dan's idea.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": ["await"],
    "does": ["glue"], "reaction": "no", "status": "idea", "check": true },

  { "id": "think-again", "name": "Think again",
    "text": "Redraws your hand, with one or two fewer cards than before.",
    "catch": "Costs a quarter or two, like any opener's time.",
    "note": "An opener. Dan's idea. Keeps your stance, and redraws from its pool.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": ["await"],
    "does": ["glue"], "reaction": "no", "status": "idea", "check": true },

  { "id": "build-a-plan", "name": "Build a plan",
    "text": "Keep one or two cards, depending on imagination, and discard the rest. Draw new ones that vaguely go with them, one or two fewer than before.",
    "note": "An opener. Dan's idea. A playable version of the synergy stat idea. What \"go with\" means will be defined later.",
    "source": "mind", "weapon": null, "rarity": "common", "stances": ["await"],
    "does": ["glue"], "reaction": "no", "status": "idea", "check": true },

  { "id": "change-your-stance", "name": "Change your stance",
    "text": "Like Think again, but you also switch to a new stance and redraw from its pool.",
    "catch": "Costs time, like any opener.",
    "note": "An opener. Dan's idea; the name is a placeholder. A bluff, or a way to adapt: their plan is already locked against your old stance. Rarer than Think again.",
    "source": "mind", "weapon": null, "rarity": "uncommon", "stances": ["await"],
    "does": ["glue"], "reaction": "no", "status": "idea", "check": true },

  // ---------------------------------------------------------------- Magic ideas

  { "id": "read-the-future", "name": "Read the future",
    "text": "Shows the monster's whole locked timeline.",
    "note": "An opener that needs instinct and magic. Dan: \"such a cool concept\".",
    "source": "mind", "weapon": null, "rarity": "rare", "reaction": "no", "status": "idea", "check": true },

  { "id": "psychic-supremacy", "name": "Psychic supremacy",
    "text": "Scares monsters off with a big push to their fear.",
    "catch": "Mindless things ignore it.",
    "note": "Two board-game heroes have it. It has its own gate.",
    "source": "mind", "weapon": null, "rarity": "rare", "reaction": "no", "status": "idea", "check": true },

  { "id": "walk-through-walls", "name": "Walk through walls",
    "text": "Walks through walls.",
    "note": "An example of a spell that needs pace and magic. May not be a combat card.",
    "source": "mind", "weapon": null, "rarity": "rare", "reaction": "no", "status": "idea", "check": true },

  // ---------------------------------------------------------------- Shelved general reactions

  { "id": "cheap-shot", "name": "Cheap shot",
    "text": "A quick kick or punch.",
    "catch": "Little damage, but little cost.",
    "source": "body", "weapon": null, "rarity": "common", "reaction": "yes", "moments": ["they left an opening"], "status": "shelved" },

  { "id": "stick-a-foot-out", "name": "Stick a foot out",
    "text": "Trips them as they rush past. Can set up a grounded card in your plan.",
    "source": "body", "weapon": null, "rarity": "common", "reaction": "yes", "moments": ["they left an opening"], "status": "shelved" },

  { "id": "pounce", "name": "Pounce",
    "text": "Drops the rest of the plan and goes for them.",
    "source": "body", "weapon": null, "rarity": "common", "reaction": "yes", "moments": ["they left an opening"], "status": "shelved" },

  { "id": "catch-yourself", "name": "Catch yourself",
    "text": "A hand goes down to catch you.",
    "catch": "That hand is busy for a moment.",
    "source": "body", "weapon": null, "rarity": "common", "reaction": "yes", "moments": ["losing your footing"], "status": "shelved" },

  { "id": "grab-onto-them", "name": "Grab onto them",
    "text": "They keep you up, or you both go down.",
    "source": "body", "weapon": null, "rarity": "common", "reaction": "yes", "moments": ["losing your footing"], "status": "shelved" },

  { "id": "go-with-the-fall", "name": "Go with the fall",
    "text": "You get up faster.",
    "catch": "You still end up prone.",
    "source": "body", "weapon": null, "rarity": "common", "reaction": "yes", "moments": ["losing your footing"], "status": "shelved" },

  { "id": "dont-let-them-go", "name": "Don't let them go",
    "text": "Chases them.",
    "catch": "It may be a lure.",
    "source": "body", "weapon": null, "rarity": "common", "reaction": "yes", "moments": ["they're backing off"], "status": "shelved" },

  { "id": "let-them-go", "name": "Let them go",
    "text": "You catch your breath.",
    "catch": "They rest too.",
    "source": "mind", "weapon": null, "rarity": "common", "reaction": "yes", "moments": ["they're backing off"], "status": "shelved" },

  { "id": "lift-your-leg", "name": "Lift your leg",
    "text": "Saves your leg from a low kick or sweep.",
    "catch": "You're on one foot for a moment.",
    "note": "Dan: \"a bit too specific\".",
    "source": "body", "weapon": null, "rarity": "common", "reaction": "yes", "moments": ["guard going wrong"], "status": "shelved" },

  { "id": "shove-them-off", "name": "Shove them off",
    "text": "Pushes back against a grab.",
    "catch": "May give them an arm to grab.",
    "note": "Dan: \"a bit too specific\".",
    "source": "body", "weapon": null, "rarity": "common", "reaction": "yes", "moments": ["guard going wrong"], "status": "shelved" },

  { "id": "hang-on", "name": "Hang on",
    "text": "You refuse to let go of your weapon.",
    "catch": "Can drag you off balance.",
    "note": "One of the weapon-gripping cards. Dan: \"your cards were good\".",
    "source": "body", "weapon": "any", "rarity": "common", "reaction": "yes", "moments": ["guard going wrong"], "status": "shelved" },

  { "id": "both-hands", "name": "Both hands",
    "text": "Adds your free hand for a wider grip and a better hold.",
    "note": "One of the weapon-gripping cards. Dan: \"your cards were good\".",
    "source": "body", "weapon": "any", "rarity": "common", "reaction": "yes", "moments": ["guard going wrong"], "status": "shelved" },

  { "id": "catch-it-close", "name": "Catch it close",
    "text": "Takes the blow nearer your hands, so it twists your weapon less.",
    "catch": "It lands nearer your fingers.",
    "note": "One of the weapon-gripping cards. Dan: \"your cards were good\".",
    "source": "body", "weapon": "any", "rarity": "common", "reaction": "yes", "moments": ["guard going wrong"], "status": "shelved" },

  // ---------------------------------------------------------------- Shelved staff reactions

  { "id": "plant-the-staff", "name": "Plant the staff",
    "text": "Jams an end into the ground to keep you up.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "reaction": "yes", "moments": ["losing your footing"], "status": "shelved" },

  { "id": "jam-it-between-you", "name": "Jam it between you",
    "text": "A panicked Shaft block.",
    "catch": "Your fingers are at risk.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "reaction": "yes", "moments": ["about to be hit"], "status": "shelved" },

  { "id": "slope-the-staff", "name": "Slope the staff",
    "text": "A blow from above slides off.",
    "catch": "Little help from the side.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "reaction": "yes", "moments": ["about to be hit"], "status": "shelved" },

  { "id": "brush-it-aside", "name": "Brush it aside",
    "text": "Sweeps the shaft across a thrust.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "reaction": "yes", "moments": ["about to be hit"], "status": "shelved" },

  { "id": "prod-them-off", "name": "Prod them off",
    "text": "Can stop an early windup.",
    "catch": "Much harder against late momentum, or a monster that feels no pain.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "reaction": "yes", "moments": ["about to be hit"], "status": "shelved" },

  { "id": "let-it-run-long", "name": "Let it run long",
    "text": "The staff slides through your hands for more reach. A reaction version of Slip thrust.",
    "catch": "A weaker hit and grip.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "reaction": "yes", "moments": ["attack going wrong"], "status": "shelved" },

  { "id": "draw-it-back-through-your-hands", "name": "Draw it back through your hands",
    "text": "The staff's Pull it back. Good for thrusts.",
    "catch": "Leaves you holding it short.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "reaction": "yes", "moments": ["attack going wrong"], "status": "shelved" },

  { "id": "bring-the-back-end-round", "name": "Bring the back end round",
    "text": "When a shield stops one end, pivots on it to bring the other round.",
    "catch": "Needs your hands near the middle.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "reaction": "yes", "moments": ["attack going wrong"], "status": "shelved" },

  { "id": "dip-under", "name": "Dip under",
    "text": "Drops the attack below a shield.",
    "catch": "Early only, and weaker.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "reaction": "yes", "moments": ["attack going wrong"], "status": "shelved" },

  { "id": "drive-the-shaft-in", "name": "Drive the shaft in",
    "text": "Steps in and shoves. The staff's Shoulder in.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "reaction": "yes", "moments": ["attack going wrong"], "status": "shelved" },

  { "id": "lean-on-it", "name": "Lean on it",
    "text": "A lesser taunt and a small recovery.",
    "catch": "Your guard is down.",
    "note": "One of Dan's favourites: \"a fantastic variant\".",
    "source": "weapon", "weapon": "staff", "rarity": "common", "reaction": "yes", "moments": ["nothing happening"], "status": "shelved" },

  { "id": "twirl-the-staff", "name": "Twirl the staff",
    "text": "Showing off.",
    "catch": "You're in trouble if they attack mid-twirl.",
    "note": "One of Dan's favourites.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "reaction": "yes", "moments": ["nothing happening"], "status": "shelved",
    "similar": ["staff-spin-show-off"] },

  { "id": "tap-their-weapon", "name": "Tap their weapon",
    "text": "Knocks their weapon to see what they do.",
    "catch": "Only makes sense if you're in range.",
    "source": "weapon", "weapon": "staff", "rarity": "common", "reaction": "yes", "moments": ["nothing happening"], "status": "shelved" },
];
