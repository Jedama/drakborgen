# Ideas, loose ends and half-thoughts

The scratchpad. `vision.md` is the why and `design.md` is the what; this is the *maybe*:
ideas that were tossed around and never settled, options left open side by side, things
mentioned once in passing that deserve not to be forgotten.

Nothing here is decided. If something gets settled, it moves into `design.md` and its entry
here gets a line saying so (or is deleted). Add freely, in any state of doneness, and say
where an idea came from and how warm it was received — "Dan's idea, liked", "Claude's
suggestion, never answered", "considered and leaning against".

The first batch was recovered from the brainstorm transcripts of 21 Sep – 15 Oct 2026, after
a context compression lost the live conversation.

---

## Settled in conversation, never written into design.md

These were agreed at the time but didn't make it into the docs. Candidates to promote.

**How draws are weighted** — moved to `design.md` §Drawing a hand on 27 Oct.

**Auto-drawn cards.** Cards that arrive because of circumstance rather than the shuffle. The
first case: rare gear gets lost in a big deck, so **await with a loaded crossbow always
offers *fire bolt***. The same pattern covers a thrown rock when you're holding one, *get
up* when you're prone, and pain cards autoplaying. Worth naming as a general mechanism.

**Stances can be imposed, not only chosen.** *Blindsided*: ambushed, so you draw at random
or weighted toward quick and run-away cards, with brace at the floor, already close. Open:
whether that's the only imposed stance, or whether *floored* (prone) and *reeling* (dazed)
are stances too rather than status effects. "Just one general *unready* stance" was also on
the table. Berserk already does the same thing from the other side, locking you to
charge/attack. The unifying line, from Claude: a stance is "what your mind offers this
turn", whether you chose it or the situation chose it for you.

**Scaring things off needs no mechanic.** Charge adds intimidation → their fear rises →
their hand fills with run-away cards → they play one. A fleeing monster is a decision it made
with the hand it had. Mindless things never get fear cards, so they never flee.

**Disengages come in variants** like everything else: shield-up back off, roll and skip
away, turn your back and run, a couple of steps back. Some get pursued, and some are free
because the other side was blocking or dodging. Very far is reachable again this way: to
check wounds, fight at range, run, or just breathe.

---

## Stealth and sneaking

Long way off, deliberately not designed. What was said:

- **Sneaking comes before stances.** Stances are for when the fight starts. Trying to jam
  sneaking into the stance system felt wrong at first. Landing your first attack, or being
  spotted, is the handoff into combat.
- **But it drifted back.** By the end of the discussion: "see an enemy, choose a card —
  sneak up and stab, aim and shoot, sneak up and poison gas" looks more and more like the
  normal system with a **sneak stance**. That's probably where it lands.
- **The ambush is just a normal attack at zero brace.** No assassination rule. The fight
  then runs as if this were turn 2 and turn 1 was you getting stabbed in the back. The
  wound persists like any wound.
- **One-shots are allowed** and fall out of the anatomy: a crossbow bolt to the head,
  Yūbara's poison gas, a fireball, Aelfric's morningstar at full force into an unprotected
  skull. Claude: stealth becomes "delete the weak, enrage the strong" without anyone
  balancing it. A knife in a goblin's back is a kill; in a troll's back it's a wound and an
  angry troll at near.
- **The ambush hand.** You draw a generous hand filtered to cards that make sense against an
  unready target. The draw is there to bound the UI, not to create drama. Claude's
  addition: those cards are mostly the ones that are *bad* in a real exchange (precise
  throat cut, full wind-up, grapple from behind, carefully aimed bolt), so some cards might
  exist only for ambushes, which gives stealth builds something to collect.
- **Unanswered idea (Claude): time buys a better hand.** Watching the target for its
  routine, waiting for it to turn, spending clock to draw more or better cards. Patience
  traded for certainty, against midnight. It would give instinct/analysis a job here too.
  Dan wanted to park the whole thing before answering; "watching the enemy for their
  routine or weak points" was his own phrasing, so the shape is in his head too.
- **Sneaking past** should be possible but hard, gated by stats, armour and shield. It's
  essential for Yūbara and nearly impossible for Rohan.
- **Stealth as a stat** — mentioned as a possibility, never discussed. There's no stealth
  on the wheel; currently nothing owns "being quiet". Candidates: its own stat, or derived
  from footwork + mass + gear.

---

## Weapons and force, loose ends (20 Oct)

The settled shape is in `design.md` §Making the force and §Weapon; the full maths for
review is in `force-model-review.md`.

- **Contact shapes x × y can't express** (Claude's list, not yet discussed):
  - **how deep a part can go**: a morningstar's 3 cm spikes penetrate easily but can't reach
    a heart. A depth limit per part would stop it there and turn the rest into push.
  - **several points at once**: a morningstar's spikes, a trident's tines, claws. A count
    per part, mirroring holes (width and count).
  - **wedge versus blade** — settled 21 Oct as a per-part wedge (`design.md` §Elements).
- **The sword's sweet spot** — settled 21 Oct in `design.md` (body at hand speed, effective
  part weights, grip torque on tip strikes). Claude's other idea, that the tip also lays a
  shorter cut (less extent), still applies and could add to it.
- **Per-joint comfortable weight** (Claude, 21 Oct): each joint (wrist, elbow, shoulder,
  spine) handles its own weight, so a wrist flick of a spear comes out feeble without any
  rule. Dropped: every card is authored per weapon, so nonsensical cards just aren't written.
- **Soak with a cap** (Claude, after the round-one review): soak stays an amount but never
  takes more than some share of the incoming shock, so padding eats a fist but a troll's
  club mostly gets through. Only if a case needs it.
- **Punches and dagger stabs** carry nearly the same momentum (a fist weighs almost nothing,
  a dagger 0.3 kg); the dagger's lethality is the point. The reviewer flagged punches as a
  watchpoint; no change planned.
- **Joint radius by height**: arm length varies, so the lever's joint radius should probably
  scale with the fighter. Not decided.
- **Size tier numbers**: the table (baseline muscle, base action cost per tier) is agreed in
  shape, with no values yet.
- **Rigid-only card requirements** ("needs a rigid weapon"): Claude's idea for how
  flexibility limits a deck. Dan isn't sure cards want authoring like that.
- **Grip span** might be derived rather than authored, since disarms are its only job.
- **Penetration through armour** (war pick yes, rapier no) hasn't found its place in the
  body-plus-parts structure.
- **The penetration/shock split function** is still unwritten; the examples use fixed
  shares per contact type.
- **How the two channels combine** into one damage label for an element is undefined.
- **Let go of your weapon** (Dan, 23 Oct): a reaction card as the last way to bail out of a
  swing you can't stop. You're free, but unarmed, and the weapon's cards leave your deck.
  Ties to the ball and chain's "only bail is letting go".
- **Throwing and mechanisms**: speed lives on the card (a throw from the arm, a crossbow's
  mechanism at a fixed speed regardless of strength). Not worked through.
- **Improvised objects** (a chair, a candlestick, a rock) as the generality test: should be
  describable from weight, size and shape alone.

---

## Exhaustion, stamina and weight, loose ends (21 Oct)

- **How stamina and exhaustion play together** — Dan wants to refine this. Current
  placeholder: stamina sets how fast exhaustion builds; fatigue lowers effective stamina, so
  a fatigued fighter gets winded sooner.
- **Which scale exhaustion and fatigue live on**: 0–20 like the stats keeps one mental model;
  a drifting resource might suit something else. Placeholder idea: effective stat = stat −
  exhaustion ÷ 4, which takes an average fighter's strength to the default at full
  exhaustion.
- **What raises exhaustion per card** (drive, arc, crossing ground, carried weight): belongs
  with timing.
- **Which states hit the mental stats** — adrenaline, heart rate, fear, stress, confusion,
  "or whatever I end up using" (Dan). Not designed yet.

---

## Mind states and new stat candidates (21 Oct)

Ideas from the pop-up discussion. The wheel is open to new stats and categories (Dan:
"we're not at all locked down by it").

- **Composure, steady versus volatile** (Dan, Claude agreed): keeping yourself together in
  dire circumstances. It **damps swings both ways**: less fear and panic, but also smaller
  spikes of adrenaline, heart rate and alertness. Low composure is volatile (great short
  fights, bad long ones); high is steady. It limits the *effects* pain and exhaustion have
  on you, but must not encroach on stamina or endurance. Claude's split: pain tolerance =
  how much the pain is, stamina = how much the exhaustion is, composure = how much they get
  to you. Reaction speed sits opposite composure on the wheel ("fast hands against a steady
  head"), and this gives that opposition a mechanical meaning.
- **Alertness** (Dan): a temporary boost to reaction speed and instinct under stress or
  fear, the mind in overdrive. Gives fear a double edge: a worse hand, sharper reflexes.
  *1 Dec:* it's its own state. Fear raises it, and it makes you jumpy, but being jumpy
  doesn't raise instinct. Being alert is usually good, especially where there might be traps
  (`design.md` §Fear and mind states).
- **Heart rate** (Claude): a visible hub state that adrenaline, fear and exertion push up,
  and the natural home for "the mental stats are hit by adrenaline and stress, not
  exhaustion". Its pop-up *ba-dump* at the current rate is information as well as flavour.
- **Awareness and instinct as separate stats** (Dan is considering it). Claude's split:
  awareness notices what's there to be seen (deliberate, mostly out of combat); instinct
  senses danger before there's evidence (involuntary).
- **Knowledge** (Dan): identifying magic amulets and relics; maybe damping the fear of
  meeting the dungeon's horrors for the first time. Claude: it could also raise how obvious
  a known creature's weak points are. Caution: it should help on top of the player learning
  monsters over runs, not replace it. Would naturally sit in Brain. **22 Oct: Dan leans
  more and more towards knowledge as a separate stat.** It now has a combat job too: it
  sharpens the fighter's picture of a target when choosing where to aim (`design.md` §How a
  fighter chooses), next to analysis (how many openings you weigh) and per-run familiarity.
- **Damage pop-ups** (Dan, liked more and more): a stack of short lines popping up — "Left
  shin: pain" (repeated), "Left tibia: potentially broken", "Left shin: bleeding", "Panic
  increased", "Alertness increased", "Heart rate increased", "Adrenaline" — mostly red for
  pain, a heartbeat *ba-dump* at the current rate, blue for adrenaline. "Potentially broken"
  is the fuzzy-injury idea surfacing exactly where it should.

---

## The wheel's groups, revisited (22 Oct)

- **Reaction speed belongs in Nerve** (Dan), maybe renamed **reflexes**. Reflexes really are
  nerves. It breaks the current grouping a little, since speed and movement live in Sinew.
  *Done 27 Oct, as the current shape: reflexes in Nerve, coordination in Sinew,
  decisiveness off the wheel (`character-creation.md` §2).* Open: the new opposite pairs
  (Pace ↔ Reflexes, Coordination ↔ Composure) haven't been looked at, and the adjacency
  link from Strategy into Reflexes is weak.
- **A fifth group** (Dan): Brain roughly opposite Muscle, Sinew and Nerve next to each other,
  the fifth opposite them. Home for willpower and luck. "Soul" is the placeholder, but Dan
  would rather keep the anatomy. Note: a five-sided wheel has no true opposites; each group
  faces the *gap between* two others. With the order Muscle, Sinew, Nerve, Brain, fifth,
  the fifth faces the Sinew–Nerve pair and Brain faces Muscle–Sinew.
- **Celerity reborn as finesse?** (Dan, 23 Oct): celerity makes little sense for timing,
  where strength fits better. But as **finesse** it could cover adjustability in swordplay
  and being good at feinting.
- **Decisiveness feels weak** (Dan): cards already have commitment for that domain.
  Claude: its remaining job (how tightly the hand concentrates on the chosen stance) could
  fold into willpower, freeing a Nerve slot for reflexes. *27 Oct: taken off the wheel;
  maybe to Bone if that group happens.*
- **Coordination vs celerity / finesse.** Dan, 27 Oct: "maybe this is just celerity? I never
  liked that name." Coordination covers chaining; finesse (adjustability, feinting) is
  still a separate idea. *1 Dec:* Dan prefers the name finesse and thinks it will
  exist in some form; what to do with it is open. Turning a failing attack into a feint, or
  redirecting one about to hit a shield, would depend on it (`design.md` §Reaction cards).
- **What the fifth group is.** Dan wants it anatomical, so not "soul". Dan: organs are still
  unused, "but... eh"; bone feels better; luck could live in bones; breath and a guardian
  spirit are both worse than soul. Claude's candidates, with roots: **heart** (the Egyptian
  heart weighed against a feather: fate, will), **breath** (pneuma, spiritus, ruach, prana,
  qi all mean both breath and spirit), **liver** (Babylonian and Etruscan liver divination;
  "lily-livered"), **blood** (lineage, hot-blooded), **gut** (Japanese *hara*, the belly as
  the seat of resolve). Also mentioned, as flavour: Norse *hamingja* (luck as a guardian
  spirit that could be lent), Greek *thumos* (spirited will, seated in the chest).
- **Bone as the fifth group** — Dan's leaning. Claude's framing: bone is the innermost part
  of you and what's left when everything else is gone, so it's an anatomical stand-in for
  soul. Order Muscle, Sinew, Nerve, Brain, Bone puts Bone between Muscle (anchored to bone)
  and Brain (inside the skull), facing the Sinew–Nerve pair. Colour: ivory, bone-white.
  - **Luck: the knucklebones.** Dan: "luck could live in bones". Claude: the oldest dice
    were sheep's knucklebones, "rolling the bones", casting bones for fortunes; relics are
    bones too (a saint's finger bone), tying luck to chapels and relics.
  - **Willpower** — Dan sees it as ambition, drive and will to live. Dan: grit and steeling
    your bones feel more like pain tolerance. Claude: **the marrow** (where blood is made)
    for will to live: how long you hold on when you should already be dead, like Darkest
    Dungeon's death's door.
  - **Composure in the spine** — Dan's question ("having a spine and not being a coward?").
    Claude: yes, "spineless", "standing firm" say *holding together* better than Nerve;
    moving it leaves Nerve with instinct, intimidation and reflexes.
  - **Recovery** (Claude): also marrow, how quickly you heal between rooms and the ache
    fades, and recovering from blood loss.
  - **Pain tolerance** (Claude, prompted by Dan's grit remark): could fit Bone now it carries
    a bit of toughness, but moving it would thin out Muscle.
  - Claude's possible four: luck, will to live, composure, and recovery or pain tolerance.
  - Luck would stop being a hub-only stat and could be raised by notches like any other.
    Dan: we can always change how luck is used.
- **Symmetry matters to Dan.** Four stats in each of five groups would be nice, but not if
  it means shoehorning stats in. He wants to see more before deciding.
- **A ring order with Bone** (Dan, 27 Oct): Muscle, Bone, Brain, Nerve, Sinew, back to
  Muscle. Sinew then sits between Nerve and Muscle again, which the 27 Oct reshuffle
  strained. (Differs from the earlier order above, which put Bone between Muscle and
  Brain *and* Sinew next to Muscle.)
- **Cognitive speed** (Dan, 27 Oct): had an idea for it before sleeping and lost it. Hard
  to place beside reflexes, analysis and improvisation unless it finds a job none of them
  does.

## Magic (27 Oct)

- **The lever is cost:** magic costs a lot of exhaustion *and* fatigue, and is generally
  better than everything else. Mrishnahk is balanced by being terrible physically (around
  −10 in strength, footwork and the rest), which makes him the test case for stats that
  scale sensibly below zero.
- **Not a switch.** One trait unlocking all of magic feels off to Dan because it's binary.
  Instead, **magic potential** as an amount: a *mage* background has a lot of it for big
  drawbacks elsewhere; an *occultist* (tarot, predicting the future) a little, for little
  or no drawback. Claude: it could live in Bone beside luck one day.
- **Spells gated by what you're good at:** high instinct + magic gives *read the future*;
  high pace + magic gives *walk through walls*. Two mages are never the same mage. Same
  structure as the other gates (`design.md` §Decks).
- **Psychic supremacy** (two board-game heroes have it): scares monsters off. Needs no new
  mechanic, just a big push to their fear; mindless things ignore it for free.
- ***Read the future*** shows the monster's whole locked timeline. It's the far end of
  analysis's hints. Played as an opener (`design.md` §Openers).

---

## Exhaustion cost per card (23 Oct), open

Claude's list of where effort goes, not yet discussed in detail:

- **getting things moving**: the same momentum as force and bailing, against strength (a
  committed mallet swing costs a lot, a sword flick almost nothing)
- **stopping things**: bailing out, and pulling up a missed heavy blow (missing is tiring)
- **holding things**: a raised shield or a heavy weapon held in guard costs over time, even
  without a card, so a turtle tires
- **moving your body**: footwork, closing distance, run-up; pace × total mass
- **taking hits**: absorbing shock, blocking a heavy blow on your shield
- **carrying weight**: total mass raises everything a little
- **being afraid**: a racing heart burns you out faster

Brought down by: catching your breath, empty time, low-effort cards, rest between fights, the
forced *gasp* cards. Modified by stamina (rate), fatigue (lowers stamina), and strength
(effort is relative to it — where the death spiral lives). Open: derive most of it from the
momentum already computed, with authored exceptions; per card, per unit of time, or both.
Heavy weapons being slow *and* tiring should be deliberate.

## The armoured tank (23 Oct), Dan's worry

A max-endurance, fully armoured build: endurance spills onto stamina and pace, which offset
armour's costs. What counters it, beyond the clock:

- **the wheel** (Dan): all in on endurance leaves strength around 2 and composure and reflexes
  near 0, so maybe it's simply a poor build. Claude: and Brain at its weakest — a thin hand,
  crude aim, poor improvisation — while timing reads strength against total mass, so its
  swings are slow
- **armour in combat** (Claude): dodging nearly gone (Dan: less important in armour), slow
  to stand when prone, shock passing plate (softened by a gambeson), precision finding gaps,
  heat raising exhaustion, the helm narrowing awareness (Dan: great call; now in `design.md`)
- **things that ignore armour** (grapplers, fire, gas, drowning): Dan says there won't be many
- **loot**: Claude suggested total mass makes the tank unable to haul much out; Dan doesn't
  want carrying loot to be very debilitating for anyone, so it's a weak counter
- **traps**, the main one in Dan's view: falling down a trapdoor in full armour; debris,
  holes and coordination challenges in rooms

Might be fine; needs much more of the game to judge.

---

## Shaping stats before the maths reads them (20 Oct)

Dan's note while authoring force numbers: strength currently grows linearly (`1 + strength
/ 10`), and that's fine for now — strength 20 *should* be overpowered, paid for by zeroing
much of the rest of the wheel. But for the future, consider a **transform step**: map the
raw 0–20 value onto a curve first, then let the mechanic read the mapped value. Something
like the top half of an S-curve, or a sigmoid, so high values give diminishing returns.
Dan is happy to apply transforms like this per stat, to give each one the shape we want.

**The bottom end too** (27 Oct): stats go negative and the scaling must never break
(`character-creation.md`). Linear multipliers like `1 + strength / 10` hit zero at −10.
The same transform step could fix both ends, with a curve that flattens towards a small
positive value going down and diminishing returns going up. Claude's observation, not
discussed.

---

## Doubts about the distance system (20 Oct)

Dan: "I'm starting to doubt our distance system again", said while working out run-up for
force, and deliberately not discussed then. The run-up term (pace × mass × ground crossed)
assumes a solid way of knowing how much ground was crossed; the current measure bands
(very far, far, normal, near) are the placeholder. Worth picking up on its own.

---

## Direction: front, side, behind

Raised during the anatomy-graph discussion (16–17 Oct). Shelved for now; the graph is
front-facing only. What came up:

- **Why it would matter:** sneak attacks and backstabs, flanking, the Achilles, armour that
  covers only some sides (a greave with an open back, a breastplate without a backplate),
  and shields, which are inherently a front thing.
- **Side probably isn't needed for bodies.** A side hit is a different *column*, and
  columns already exist. It might matter for armour (front-and-sides vs back).
- **The catch:** the depth order itself depends on direction. From the front the heart is
  behind sternum and ribs; from behind it's behind spine and shoulder blade. Authoring a
  second chain per body would roughly double the anatomy work.
- **Cheapest version on the table (Claude):** the body graph is the same from every
  direction, and only armour and a few features know front from back. Not discussed
  further.
- **Backstabs may not need direction at all.** Dan: if you've snuck up on someone you
  probably go for the neck, and the neck is its own row. The neck's order differs too
  (spine first from behind, throat first from the front), but for a full-force blow
  that probably doesn't matter.
- **Direction as tags** (Dan, 21 Oct, "starting to consider direction more", parked again):
  tag elements rather than authoring a second chain. The back of the head tagged *back*. The
  atlas (top vertebra) reachable from the front through the windpipe, or through the back
  of the neck. Shoulders and scalp tagged *top*, so jumping cleaves make sense. The front of
  the shin (bare bone, no muscle) separated from the calf, tagged *back* and maybe *sides*.
  Useful for guiding attacks. Anatomy note: the bare part is the inner front face of the
  tibia; the outer front has a muscle (tibialis anterior); the calf is the muscle group
  behind.
- What exists already: features can be tagged **needs-an-opening** (reachable from
  behind, or only while prone).
- **Backstab targets, once there's a system:** the **brainstem**. It's inside the skull,
  at its base, where it becomes the spinal cord, so it belongs to the head graph, not the
  neck. From the front it's only reachable through the brain (already a near-fatal hard
  line), so it adds little. From behind, at the base of the skull, it's the instant kill:
  breathing and heartbeat stop. A reviewer also suggested a thrust through the open mouth
  past the back of the throat. Kidneys and the back of the neck are other likely
  candidates.

---

## Spotting, traps and hiddenness (20 Oct)

Out of scope for the combat proof of concept, but it fell out of the stats discussion.

- **Spotting as build–compare–band** (Dan's idea): instinct (and awareness, if it survives
  as a separate stat) plus your condition, against a thing's **hiddenness** — a trap, an
  ambusher, hidden loot. Bands: doesn't spot it / spots it late / spots it in advance.
- **Spotting late chains into a second check** (Dan): reaction speed, pace and condition
  against thresholds decide whether you get clear.
- **The bands are combat's three states** (Claude): spotted in advance is planning (go round,
  disarm, set your own ambush); spotted late is a danger **reaction opportunity**; not
  spotted is the **blindsided** stance at zero brace. So traps and ambushes could be attacks
  the dungeon makes, resolved by the combat machinery, with no separate system.
- **Stealth as your own hiddenness** (Claude): built from footwork, mass and armour, maybe
  plus a stat, and compared against the other side's instinct. The same comparison facing
  the other way. Might answer whether stealth needs to be a wheel stat at all: it could be a
  built quantity, like force.

---

## The encounter, before any fight

- **Four exits, none free:** fight (costs limbs), scare (intimidation vs its
  self-preservation; never works on skeletons), sneak (contradicted by armour), run (it
  chases you, or stands guard and you need another route deeper).
- Claude's observation: the cost of running is *geographic*. A monster that chases or blocks
  a corridor means the dungeon remembers where things are, so your route matters.
- **Blue Prince-style drafting of the castle.** Dan's idea, flagged as needing "a lot of
  different considerations". Pulls the same way as the spatial consequences above: a
  castle you navigate, not a sequence of encounters. Drafting randomness also came up as
  a luck source (below).
- **What turn one is for**, Claude's framing, which Dan agreed with: less about combat
  than about *whether this fight happens*. Very far is the "do I want this?" band.

---

## Luck: the options not taken

`design.md` §Luck has the agreed shape. These were raised along the way and are still
available:

- **Luck biases the draw.** Philosophically the cleanest, since randomness already lives in
  the deck: lucky means the cards you came up with happen to suit the moment. Downside: it's
  invisible and never produces a "Lucky!" moment.
- **Luck outside combat.** Claude asked whether combat is even luck's natural home. In the
  board game it's mostly about what you find and what happens to you. "The room you opened
  had treasure instead of a troll" is a different, maybe better, fantasy than a sword
  wandering into throats. Not answered.
- **Deeds** as discrete luck lumps: sparing something that fled, carrying a dead hero's
  medal out, closing a corpse's eyes. Easy to author, and the dungeon feels like it's
  watching you. Not answered.
- **Vows.** A monk whose luck accrues faster while he keeps a vow and dries up when he
  breaks it. That makes Aelfric's signature a behaviour, not a multiplier. Flagged as easy
  to make annoying. Not answered.
- **A ledger, not a pool**, drifting either side of zero. Adopted in spirit for Faithless
  and desecration; as a general mechanic, ruled against for now (bad luck feels bad).
- **Risk-based accrual variants**, all rejected but recorded: danger of the moment (what's
  in front of you vs your state), commitment, and choices not taken (could have fled and
  didn't; went deeper).
- **Prayer efficiency.** If praying is a good deal, everyone prays constantly and it becomes
  a chore. It probably wants to be slow, weak, or restricted to the characters it suits.
- Luck as compensation for an unlucky **draft** (of the castle, or of cards).

---

## The soul: traits, willpower, drive, luck

- **The soul hub** at the centre of the wheel: what the character believes in, as against
  what they are made of. It holds traits (faithful / faithless) and is where luck lives.
- **A fifth sector instead of a hub.** Dan: "we might introduce soul as a 5th sector of the
  circle, with will to live and luck and drive and other things." That gives luck a home on
  the wheel after all, with its own notch behaviour. Open questions: does a fifth sector
  break the four-way opposition structure (Muscle↔Brain, Sinew↔Nerve), and would the
  soul stats then be notch-driven like everything else, or chosen?
- **Candidates:** **willpower** (refusing to give up over time; does it live in Nerve or the
  soul?), **drive**, **will to live**. None of them has a mechanical job yet. Possible jobs
  to look at: what keeps you fighting late in the salvage phase, resisting panic over many
  turns (where composure is the moment-to-moment version), and whether you pass out or keep
  crawling at high blood loss.
- **Trait names considered:** for Faithless, also Godless, Unblessed, Unfavoured,
  Self-reliant ("trusts nothing but his own hands" — reads as a boast rather than a flaw).
  For the category, also creeds and vows.
- **The quaternary notch as currency:** unlocked during a run, or traded away for a trait,
  luck, or another auxiliary system.
- **Backgrounds, drafted before the notches** (Dan, 27 Oct). Background and trait are the
  same thing for now; maybe later you draft two backgrounds and three traits, or similar.
  Examples: *religious* (luck and more), *slave* (huge endurance, at some cost), one that
  gains composure but loses intimidation directly. Possible costs: a single stat, a notch
  (a special weapon for your tertiary notch), every stat down two steps so what you don't
  invest in goes negative, or narrowing (a trained swordsman useless with other weapons).
  - **Drafted from a random subset of offers.** You should never be able to make the same
    character twice in a row. Claude: this also pushes against the parked worry that
    players converge on a best build and the game gets easier (`vision.md` §Heroes).
  - **Where weapon variety comes from.** Dan wants many weapons, but character creation
    alone can't carry them ("who would choose a bad weapon?"), and finding weapons in the
    dungeon will be rarer than in an RPG. Claude: a weapon bundled with a background, or
    offered by the draft, gets taken for the package; and "bad" is contextual anyway (the
    staff in the crypt). Not discussed further.
  - **The default heroes** should be part of this somehow. Dan isn't solving it yet.

---

## Stat structure: roads explored

The wheel won, but the alternatives explored on the way may matter again, especially for
monsters or for presentation.

- **Disco Elysium-style parent groups** (Physique / Motorics / Intellect / Psyche, children
  set relative to the parent). Liked as "an idea to keep in mind"; it evolved into the
  wheel. Psyche fell apart because composure and intimidation aren't the same faculty.
- **Group by what degrades them** (stats that fail when tired, hurt, afraid, or never). Your
  category would tell you *how you lose*. Never discussed.
- **Group by timescale** (tick / exchange / fight / expedition). Rejected for categories, but
  as a lens it says something useful about a character: "devastating in the instant, weak
  across a fight, fine over days."
- **Named rungs as input** (Feeble / Poor / Ordinary / Trained / Expert / Peerless), with
  continuous values underneath. Dan liked rungs for making creation sensible; the wheel
  replaced them.
- **Practices** (Claude): author a body plus a list of practices — staff forms, mountain
  walking, sitting meditation — and stats fall out. Rejected as a creation system. Claude
  flagged it as the best *progression* surface anyone had proposed, since a run could give
  you practices. Might be worth revisiting for the roguelite question.
- **Width as a body fact** beside height and mass (lean vs bulky: wide means more force and
  stability, narrow means a smaller target). The Frame screen currently has only height
  and mass.
- **Grip** was considered as a stat and rejected ("nobody builds a grip character"). It's
  derived from strength and the state of the hand.

---

## Cards and card ideas

- **Rarities** — settled 27 Oct, moved to `design.md` §Card names. Still true: the neck
  row being a twentieth of the body is already *Decapitate*'s gate.
- **Open from the deck talk (27 Oct):**
  - **An off-stance penalty**: Dan is toying with a very small one, could go either way.
    Bluffing and "what they probably hold" work with or without it.
  - **How rare are dives and rolls?** `design.md` §Dodges says the flashy dodges should be
    rare or hero signatures, so they feel earned. No contradiction with the general pool
    (Dan: it can hold rare cards too). Whether rolling should be rare is open; maybe the
    second tier.
  - **The rarity tiers want their own names.** Dan doesn't like common / uncommon / rare /
    legendary.
  - **Left and right against an arc.** Dan: stepping away from an arc is generally better.
    The dodge lineup says a sidestep fails against wide arcs "where you move along the
    sweep". Which way is "away", and whether the two agree, isn't pinned down.
  - **Same act, different stance** (Claude): a way to author, by taking one act and asking
    what it looks like from each stance (scan surroundings in await, scan for exits in
    flee). Not answered.
  - **Claude's first quarterstaff batch didn't land** (staff sweep, overhead strike, end
    jab, rising end, set the end, shaft block…). Dan couldn't say why. Claude's guess: they
    were plain motions with no choice or personality in them, unlike the goalkeeper
    dodges or *grit teeth*. Also out: authored feint cards (feints are their own system)
    and a staff "hook" (a staff has nothing to hook with).
  - **Drawing a rare card in your instinct hand** pulls you toward the stance that brings
    the cards to set it up. Mentioned, nothing to decide.
  - Fields aren't locked before authoring; Dan chose to name and describe cards first and
    fill fields as they're needed, accepting some rewriting.
- **Spinning the staff** (Dan, 27 Oct): unrealistic, belongs in martial arts shows, and
  wanted anyway for excitement. "Realism vs cool resolves through scarcity" (§Dodges).
  Dan liked all three of Claude's readings, likely as separate cards at different
  rarities: **showing off** (intimidation, some adrenaline, hurts nobody), a **spinning
  wall** (whatever steps in gets hit; tiring), and **winding up** (a spin is a huge amount
  of arc: slow, obvious, devastating, big recovery on a miss; maybe where a poetic name
  earns its place).
- **Acrobatics** (Dan, 27 Oct): spin, strike, backflip, spin, bring it down. Not
  Aelfric's style, but a fighter Dan wants: exhausting and risky.
  - Claude: the flow can come from **chaining**, cards that each end where the next
    begins, so the player builds the routine rather than drawing an "acrobatic combo".
    *Jump* in the dodge lineup already says airborne means no steering, no bail, easy
    knockdown.
  - **Why the staff suits it:** held in the middle, its weight is centred (felt weight
    already grows with distance from the hands), so it spins easily. Same for a polearm
    held mid-shaft. Any weapon held at one end makes acrobatics near impossible.
  - Either way to tie acrobatic cards to the staff: through positions (a backflip ends
    where a staff spin starts) or through draw weights. Not decided.
  - Gated by footwork and **coordination**, and brought in by a background: **dancer**
    (court dancer, troupe member). Tumbler and jongleur were rejected as too niche: ten
    jongleurs turned adventurer would be silly.
- **A synergy stat** (Dan, 1 Dec: "not now", maybe in the future). *2 Dec:* Dan's opener idea *Build a
  plan* is a playable version (`design.md` §Openers). Some stat, or something
  else, raises the odds of drawing cards that **synergise with your hand, or balance it**.
  Draw a high-rarity card and, if you specced into this, the rest of your hand is built to
  match. Without it, finding the combo is left to luck and the player.
  - Related: should drawing a trip make grounded cards likelier? Claude suggested not by
    default, so finding the combo feels like your own idea. This stat would be a way to
    earn it.
  - Which stat is open. Claude: it might be the extra job decisiveness needs to come back,
    or fit strategy, which already shapes the deck.
- **Open from the tag talk (1 Dec),** raised by Claude and not answered one by one,
  unless noted:
  - When both of a card's stances match, use the better match instead of adding them, so
    two-colour cards don't come up too often.
  - The luck correction should compare against the deck **and the chosen stance**, or it
    works against your choice. Instinct cards are drawn uncorrected but could still count
    towards what the stance draw balances.
  - Reaction cards add up: the more there are, the lower each one's weight must be in
    normal draws, or together they fill the instinct hand.
  - Many reaction cards could be **panicked versions of planned ones**: throw / let go,
    sidestep / scramble to the side, shaft block / swat away. Their uselessness in a plan
    can come from timing alone, with no penalty rule.
  - **Reaction types** (Dan likes the idea, 1 Dec): which types there are is open. Danger,
    stall and offensive (`design.md` §Reaction opportunities) are only examples.
  - A card could be in more than one family (*quick jab*: thrust and jab), with the
    narrower one counting more.
  - None of the 13 staff cards is clearly grounded, so some need writing.
- **What tagging the cards turned up** (Claude, 2 Dec, not discussed). Nearly all the tags are
  Claude's first guesses, marked `"check": true` in `cards/cards.js`.
  - **Missing situations:** *they're wounded* (*Hit where it hurts*), *they've missed*
    (*Punish overreach*, *Send them sprawling* and part of *Stand on their weapon*),
    *they're disarmed* (*Kick their weapon away*) and *they're frightened* (*Make them
    flinch*, *Leave them a way out*). *Fear* only covers **you** being frightened. Without
    these tags, the draw can't make those cards likelier when they're useful.
  - **Missing "does" tags:** something for changing an attack that's already moving (*Pull it
    back*, *Redirect*), something for taking a hit (*Brace*, *Brace up*, *Roll with it*), and
    maybe something for powering up later cards (*Line it up*, *Don't let them breathe*).
  - **Stance-less cards that aren't reactions** (*Shift grip*, *Get up*) can't come from a
    stance's pool, so the draw needs another way to bring them.
  - **The set is mostly general cards, and charge has the fewest.** That's the opposite of
    Dan's mostly-weapon hands, so the draw needs more staff cards, strong weights, or both.
    *2 Dec:* charge now has rush cards and four staff cards. Defend, await and flee got
    16 more cards later the same day, 10 of them staff cards (`design.md` §Filling defend,
    await and flee). **Still to talk through** (Dan wants to): staff cards for close range
    (*Half-staff slam* and *Back-end rap* passed the glossary test but aren't cards), the
    staff's share of the deck, and cards with a side (forehand or backhand).
    *3 Dec:* a first batch of 21 staff attacks covers all three. Staff cards are now 50 of
    the 115 cards you can draw normally.
  - **Possible duplicates** are linked with `"similar"` for Dan to look at. *Reactive
    sidestep* and *Reactive dodge* are one pair: how they differ isn't written down.
  - Left out of the collection: the older dodge lineup's extra cards, such as *slip*, *void
    the limb* and *jump* (`design.md` §The lineup), and the glossary's test names.
  - Loose ideas that were never added to the set use the status *idea*, so they aren't mixed
    up with cards Dan deliberately shelved.
- **Opener and rush cards, open** (2 Dec):
  - **Build a plan:** "vaguely go with them" would need working out from tags, not written
    for each pair of cards (Claude). Dan: synergy needs defining, but not yet. Claude also
    suggested strategy as its gate. Not discussed yet.
  - **Get creative** uses up a card itself, so drawing one card only replaces it (Claude).
    Its real payoff may be the chance of rarer cards.
  - **Cut off their escape** (Claude): approach from an angle that blocks their way out.
    Dan: interesting, but the escape is usually behind them; if it isn't, it's a cool card.
    Probably needs position in the room, which is parked.
  - **Couched staff** was Claude's alternative name for *Running thrust*; Dan chose the
    latter.
  - Most rush cards are general. Whether more of them need staff versions wasn't answered.
  - **A general rule?** (Claude) A few basic actions happen anyway, slowly and badly
    (crossing, getting up), and cards do them better.
- **Shelved reaction cards** (drafted by Claude, 1 Dec). Dan shelved these moments to limit
  the scope, not because the ideas are bad. He's also unsure he wants the opening ones.
  Names are open, and the headings are moments, not decided reaction types.
  - **They've left an opening:** *cheap shot* (a quick kick or punch: little damage, little
    cost); *stick a foot out* (trip them as they rush past, which can set up a grounded card
    already in your plan); *pounce* (drop the rest of the plan and go for them).
  - **You're losing your footing:** *catch yourself* (a hand goes down and is busy for a
    moment); *grab onto them* (they keep you up, or you both go down); *go with the fall*
    (still prone, but up faster). For the staff: *plant the staff* (jam an end into the
    ground to stay up).
  - **They're backing off:** *don't let them go* (chase, maybe into a lure); *let them go*
    (catch your breath, but they rest too).
    *2 Dec:* Dan explained what this moment is for. It's for when **you're not pressing**:
    your shield is up and you're waiting, but they run away instead. That's usually good,
    but you may want to chase them. If you're already charging or attacking, you just carry
    on.
- **Quarterstaff reactions, shelved** (drafted by Claude, 1 Dec). Dan shelved them because
  they're quite specific, and how they'd be used needs some thought. The general set comes
  first (`design.md` §Reaction cards). Names are open, and the headings are moments, not
  decided types.
  - **Mind your fingers** (Dan "really loves" it): take a hand off the shaft before it gets
    hit. Your fingers are safe, but your grip is weaker, and (Dan) **you're more likely to
    be disarmed**. The parry model may already give us that: holding = strength × grip span,
    and one hand has far less span than two on a staff.
    - When does it come up? Dan wondered about **"you're about to block an enemy attack"**.
      Claude: a block going to plan may not open a reaction window, but one that's **about
      to go wrong** could (it's heading for your fingers, it's too heavy, or it's a feint).
      That would be the defensive twin of "your attack is about to go wrong". *Later on
      1 Dec:* Dan agreed there are such moments, including an attack aimed at your hands.
      The card is now in the base set draft (`design.md` §Reaction cards).
  - **About to be hit:** *jam it between you* (a panicked *Shaft block*; fingers at risk);
    *slope the staff* (a blow from above slides off; little help from the side); *brush it
    aside* (sweep the shaft across a thrust; might need less accuracy than meeting the
    point, which would be new to the parry rule); *prod them off* (can stop an early
    windup; late momentum or a monster that feels no pain makes it much harder).
  - **About to miss:** *let it run long* (the staff slides through your hands for reach;
    weaker hit and grip; a reaction version of *Slip thrust*); *draw it back through your
    hands* (a staff *Pull it back*, good for thrusts; leaves you holding it short).
  - **About to hit a shield:** *bring the back end round* (pivot on the stopped end; needs
    your hands near the middle); *dip under* (drop the attack below the shield; early only,
    weaker); *drive the shaft in* (step in and shove; the staff's *Shoulder in*).
  - **Nothing is happening:** Dan finds *twirl* and *lean* fun.
    - *Lean on it*: a lesser taunt **and** a small recovery, which Dan calls "a fantastic
      variant". Your guard is down.
    - *Twirl the staff*: showing off; you're in trouble if they attack mid-twirl.
    - *Tap their weapon*: knock it to see what they do. Makes sense if you're in range (Dan).
    - *Shift grip*: gets your hands ready for the next card. Could be fun (Dan).
- **Losing ground doesn't mean anything yet** (Dan, 1 Dec: "we're circling something").
  Several cards cost you ground, but nothing really cares about it. What could matter is
  **your feet ending up somewhere you hadn't fully intended**. Dan's ideas:
  - you might trip
  - your back might hit something
  - you're less flexible, so your next attack loses some force because your feet aren't
    planted how you wanted

  Existing pieces that could fit: posture has a **feet** field, planted feet suit heavy
  swings, and bad posture makes a card slower and/or weaker. **Position in the room** (walls
  and obstacles) stays parked. If we get to it, losing your footing would be extra bad: you
  might hit an obstacle or step through a hole in the floorboards (Dan). A reaction dodge
  can already cost you your preferred distance (`design.md` §Measure), but Dan has doubts
  about that system. *Find your feet* could be
  the fix for unsettled feet after a miss. All open.
- **"Your guard can't stop this" reactions, shelved** (drafted by Claude, 1 Dec; Dan: "a bit
  too specific"): *lift your leg* (save it from a low kick or sweep; on one foot for a
  moment) and *shove them off* (push back against a grab; may give them an arm to grab).
- **Fear and reactions, open** (1 Dec). Dan's current thinking is in `design.md` §Fear and
  mind states and §Reaction opportunities. Dan's open options: whether every window is a
  hesitation or mainly fear's, whether composure softens it, and how often "let things play
  out" is missing. The rest are Claude's thoughts, not discussed:
  - **The hesitation adds up.** A quarter for each window would cost a fighter with six
    windows 1.5 units of a 10-unit turn. It may need to be under a quarter, or smaller for
    specific instinct windows than for vague fear ones.
  - **It could follow the disruption rule** (early in the windup the mind, late in it the
    body): hesitation matters early in a windup, but hardly touches a swing that's already
    moving.
  - Because you still choose between the cards, you choose **how you panic**, so fear cards
    don't need to play themselves.
  - **Composure could damp both:** a calm fighter would be less afraid and less jumpy, but
    get less of alertness's speed too. That fits §Mind states and new stat candidates.
  - **Fear lowering improvisation** (`design.md` §Fuzzy injuries) means fewer reaction cards
    as more of them become fear cards. It may need to be gentle, since Dan wants most
    reaction hands to still have good options.
  - **See it through** could be the card that carries on **without** the hesitation. Fear
    cards would crowd it out when you need it most.
  - **Fear windows must sometimes be right,** or players learn to ignore them. The text can
    stay equally vague whether the danger is real or not.
  - **Frightened enemies could be easier to feint,** because feints bait reactions. That
    would link intimidation and feints without a special rule. Their own planned attacks
    would be slower, but their real reactions faster.
  - **Freezing up could beat a feint by accident,** because you didn't react. It's like
    *flinch* in the dodge lineup, which "sometimes helps by accident".
- **Pain in reactions, shelved** (Dan, 1 Dec: no big decisions about pain for now). Dan had
  said pain might sometimes take "let things play out" away, though mostly it's fear.
  Claude's ideas, not discussed: fear makes you doubt your plan, while pain makes it hard
  for your body to carry on, so pain could bring cards like *wince* or *clutch the wound*
  instead. *Grit teeth* beforehand could help you keep the option.
- **Keeping hold of your weapon, shelved** (drafted by Claude, 1 Dec; Dan: "your cards were
  good", but he doesn't feel like considering this now): *hang on* (refuse to let go; can
  drag you off balance), *both hands* (add your free hand for a wider grip and better hold),
  *catch it close* (take the blow nearer your hands, so it twists the weapon less; it lands
  nearer your fingers).
- **Seeing enemy plans with analysis** (Dan, 1 Dec, open; he "really likes this concept").
  The current thinking is in `design.md` §Turn structure: blurry, faint ideas that get clearer
  with analysis. How much it shows, and at what levels, is undecided.
  - He first remembered seeing some enemy attacks on the timeline, but may have been thinking
    of *read the future*, which he thinks is "such a cool concept".
  - If you can roughly see where a big attack will land, *dodge → Punish overreach* becomes a
    very strong combo. Without analysis it still works, but it's riskier.
  - **Who can use it:** Dan sees a trade-off, because speccing into Brain tells you more about
    what's coming, but Brain is opposite the body you need to make use of it.
    Claude: on the current wheel, Muscle is opposite Brain, and strength is directly opposite
    analysis. Precision is right next to analysis, though, and footwork isn't far away. So a
    reader could still dodge and place a precise hit, but would lack force. **Don't rely on
    those positions:** Dan expects probably 4 more stats, and things might move. Only Brain
    being opposite-ish the body should hold (`character-creation.md`).
  - Claude's ideas, not discussed: knowledge of the creature could make it clearer too, and
    *read the future* would stay the only way to see the whole timeline.
- **Play dead and skeletons** (Dan, 1 Dec): it might work very well on one, because it's
  mindless. "Not moving = job's done." Claude: that would make being mindless a weakness too,
  since fear and taunts don't work on them. Smarter enemies could check or finish you off.
- **Imagination and unusual ideas** (1 Dec): Dan suggested maybe gating *Play dead* behind
  it. Claude: other odd cards could use it too, so imagination would affect how unusual your
  ideas are as well as how many you get.
- **Mercy, out of scope** (Dan, 1 Dec, thinking aloud). He does intend you to be able to fight
  other adventurers: the other default characters, and maybe some random ones. You knock one
  down, a new turn starts, and you draw *Offer them a hand*. *Don't let them up* could also
  be mercy, if they stay down and you just stand there. Whether mercy would ever help is
  open. Claude: it could be another way to earn a hero's medal (`vision.md`). *2 Dec:* Dan
  added *Beg for mercy* as a flee card, but isn't sure yet how mercy would work at all.
- *Make them chase you* was dropped: it's just backing off (Dan).
- **Signature cards break one rule** (Claude's idea, 29 Oct; Dan: "a great idea", and
  not to be designed yet). Cards that do crazy things get proper names, and each is the
  only card allowed to break some rule everything else obeys. Dan: "something that changes
  things completely". **We need the ordinary rules working first**, then find cool ways to
  break them. Baseline examples, not final:
  - **Unbroken circle** (Dan's favourite): a spinning, (mostly) impenetrable perimeter for
    a whole turn. Wastes the enemy's stamina, maybe hits back, maybe makes them burn their
    best cards on it.
  - **The mill:** hits every few quarters for as long as your stamina lasts.
  - **Ferryman's pole:** ignores distance and holds the enemy where it is.
  - Unanswered: what a signature is tied to (a weapon, a character, a background, e.g.
    *Pilgrim's road* for a pilgrim).
- **More staff card ideas** (Claude, 29 Oct, not reviewed one by one):
  - **Slip thrust:** the back hand slides up the shaft, reach suddenly grows; fools the
    distance read.
  - **Set the staff:** butt grounded, tip at the enemy, boar-spear style. Await; punishes a
    charge, little else.
  - **Pry:** an end behind their knee, levered. (A *reap* makes no sense on a straight
    pole, Dan; keep reap for weapons that hook.)
  - **Pass behind the back:** a flashier glue card that changes sides.
  - **Throw the staff:** desperate, leaves you empty-handed.
  - Acrobatic, using the staff to push off: **pole vault** (over or past them; later maybe
    their back), **vaulting kick** (hang on the planted staff, kick with both feet),
    **hop the sweep** (a guessed jump over a low attack), **leaping overhead** (spin into a
    jumping overhead; nearly impossible to bail).
  - Claude asked whether **being airborne means no reactions** should be acrobatics'
    price everywhere, or too punishing for a dancer. Not answered.
- **A test batch of glossary names** (29 Oct), with Dan's verdicts: *Rap*, *Falling blow*,
  *Overhead blow*, *Rising backhand*, *Quick jab*, *Half-staff slam*, *Back-end rap*,
  *Lunging thrust* passed without comment; *Slam* alone works too. *Skimming sweep*: no
  ("skimming sounds off"; name the goal, *Tripping blow*). *Low reap*: no. *Driving thrust*:
  works, but a more natural name exists (*Ram*). *Outside beat*: strange (*Knock aside*?).
  *Return rap* and *Other-end rap*: worse than *back-end*.
- **Ball and chain:** your one bail option is letting go of it to dodge. Generalises to
  dropping or throwing any weapon (if you draw such a card), which swaps your weapon cards
  out of the deck.
- **The environment:** pick something up to chuck it, use it as a blunt weapon, shove a
  table. Far future.
- **Prayer** as a mid-fight card. **Assess damage** and **apply pressure** as the rare
  mid-fight self-care.
- **Mind cards** that pay off next turn: calming, analysing, cards that draw you more or
  better cards later. That's the await playstyle's reward.
- **Strategy carries a card over** between turns, so your plan survives the turn boundary.
- **Monster tactic:** a turtling plan that lets an opponent overcommit and exhaust
  themselves (raise shield, then slamming block, letting them wear out).

---

## Open threads

**The ribcage — settled 17 Oct.** It became the anatomy graph with holes (`design.md`
§Anatomy). Ribs are an element with many narrow holes: points slip between, swings and
blunt meet bone, and a skeleton's ribs have nothing behind them. Claude's side remark from
15 Oct, still worth keeping: against a skeleton, precision gets **re-aimed** rather than
becoming useless. It means hitting a narrow *solid* thing (spine, joint, skull) instead of
finding a gap.

**Anatomy graph, loose ends** (from 16–17 Oct):
- **Temple artery: a node, or a property of the temple?** A reviewer suggested it as a node
  between temple bone and brain: a cracked temple tears it, and the bleed builds slowly
  ("feels fine, collapses an hour later"). Claude liked it as a hidden clock that fits
  adrenaline masking, fuzzy injuries and *assess damage*. Open: whether a death you couldn't
  see is fair. Claude's view: yes, as long as *assess damage* can find it.
- **Face muscles:** none in the head graph for now. Optional candidates: the temporalis
  (padding over the thin temple) and the masseter (side of the jaw).
- **Cranium as one element.** Real skulls fracture locally (a cracked forehead doesn't
  weaken the crown), but Dan judged that too niche to matter. Split later only if it ever
  does.
- **Eyebrows** sit on the orbit as flavour. Possible use: a cut to the brow bleeding into
  the eyes.
- **An anatomy graph viewer**, later an editor, drawn as a Sankey diagram with a column per
  tier. Dan wants one for authoring. Claude's suggestion: two modes, the anatomy as authored
  and "show me where this hit went", since force flows along the same arrows.
- **Two systems for "where".** Spreading uses adjacency inside a cell and the grid between
  cells, so a cut follows different rules depending on which side of a cell border it is.
  Claude diagnosed that seam as why the result felt "fine, not great". Dan accepted rough
  spreading on the grounds that the player never sees the distribution, which removes the
  pressure. If it ever bites again, the options raised were: one spatial system (the grid
  does everything, finer where it matters; or the surface map does everything and cells
  shrink to labels), or adjacency edges that cross cell borders so the whole body surface
  is one connected map.
- **Where a blow lands, loose ends** (18 Oct; the pipeline itself is in `design.md`):
  - **Show the spread on the card**, so you know a wild swing might go anywhere around the
    head before committing. Claude's idea for keeping "you can see why" despite the roll.
    Not discussed.
  - **Wild and precise cards** — settled 22 Oct: cards trade force for precision and
    analysis (`design.md` §Where a blow lands).
  - **Decisiveness and precision.** Dan wondered whether decisiveness should raise
    precision. Claude: that double-dips (it already shapes the hand); a narrower version
    is decisiveness cutting drift only on committed cards.
  - **Instinct as spotting openings**: noticing he turned or dropped his guard, so
    *needs-an-opening* elements are briefly reachable. Analysis knows where weak points
    are; instinct notices when one is exposed. Claude's suggestion, after Dan said he
    wasn't sure how awareness/instinct plays in.
  - **Vital value** — superseded 22 Oct: there's no authored vital value; a target's worth
    is how much worse off the hypothetical blow leaves the defender (`design.md` §How a
    fighter chooses). Claude's other suggestions there, not taken: authored values on deep
    elements inherited outward; noisy evaluation of every spot instead of sampling; card-
    supplied goals for trips and disarms (Dan: no, consequences cover it); weighting stats
    by how much the defender relies on them (Dan: too much).
  - **Obviousness and monsters** — settled 22 Oct as per-run **familiarity**. Open: whether
    adventurers who make it out keep some, as a reward for surviving.
  - **Where the drift comes from: the roads not taken.** Dan's first instinct was chaos
    that looks like chance (derived from the fight's state, reproducible but not
    followable), and the defender moving into a blow is still real through card dynamics.
    Settled on a fenced-in roll instead. Also considered: a smeared average over the
    possible area (rejected: it averages the drama away).
  - **Per-cell aiming** for swings that carry into the next cell, rejected for now in
    favour of aiming once; revisit if multi-cell swings turn out to matter.
- **Lodging could fall out of passthrough.** If penetration runs out *inside* a hard element
  (an axe in a skull, a spear in a shoulder blade), the weapon could be stuck: the
  subtraction hit zero inside bone. That's engagement territory. Claude noticed it comes
  free; Dan isn't sure he wants lodging at all, but wanted it noted.
- **Orientation is ignored for holes and edges.** Physically, a horizontal slice runs
  parallel to the ribs and could slip between them while a vertical chop crosses them all.
  Deliberately left out; revisit only if a case needs it.

**The end-to-end fight plan.** The original plan was lost to the compression. The rebuilt
one: author Aelfric (done) → author the skeleton the same way → gear in the same terms → the
opening → one full turn → one meeting resolved completely → carry state into turn two → end
it and write down what broke. Dan's direction: no newtons, no unit translation chains; the
reference forces are the right currency, and celerity's absence doesn't block anything.

---

## Not recovered

The stat wheel itself was designed in a separate brainstorm outside Claude Code (pasted in
on 15 Oct as "Character stat wheel — design"). That conversation isn't on this machine, so
whatever was said there beyond the pasted summary isn't in this file.
