// Every tag a card can use, with a short explanation shown as a tooltip.
//
// A FIRST SHAPE, NOT A DECIDED LIST. Add, rename or remove tags freely. If cards.js uses a
// tag that isn't here, the collection page lists it as a problem, which also catches typos.
// The thinking behind them is in design.md, "Tags and fields the draw uses".

const TAGS = {
  // In axis order: neighbours here are neighbours on the axis.
  // "ink" is the text colour on top of the stance colour.
  "stances": {
    "flee":   { "color": "#C65BC0", "ink": "#000000" },
    "defend": { "color": "#2B55B8", "ink": "#FFFFFF" },
    "await":  { "color": "#1FA7B3", "ink": "#000000" },
    "attack": { "color": "#F07F13", "ink": "#000000" },
    "charge": { "color": "#8A1C3A", "ink": "#FFFFFF" },
  },

  "does": {
    "attack":   "Meant to hurt",
    "control":  "Trips, shoves, grapples, pins and disarms",
    "block":    "Gets something in the way",
    "dodge":    "Gets you out of the way",
    "move":     "Changes your distance to the enemy",
    "recover":  "Gets something back, such as breath or calm",
    "read":     "Gives you information",
    "threaten": "Scares, provokes or holds them off",
    "glue":     "Joins cards together",
  },

  // Cards that are much alike. Drawing one makes the others a little less likely.
  "families": {
    "strike": "", "swing": "", "thrust": "", "shove": "", "punch": "", "kick": "",
    "pin": "", "grab": "", "block": "", "step": "", "sidestep": "", "reactive dodge": "",
    "roll": "", "scramble": "", "dive": "", "retreat": "", "get up": "", "brace": "",
    "breather": "", "scan": "", "taunt": "", "pull back": "", "fear": "",
    "rush": "Rush cards: the action, as opposed to the charge stance", "slam": "", "parry": "",
    "rap": "", "chop": "",
  },

  "situations": {
    "grounded":  "Good when they're on the floor",
    "heavy":     "Slow and devastating, so it needs an opening",
    "disengage": "Its purpose is getting away when they're too close",
    "clinch":    "Good when you're right up against each other",
    "hurt":      "Good when you're hurt",
    "fear":      "Comes up when you're frightened",
    "get up":    "Gets you back on your feet",
    "floored":   "Good when you're the one on the floor",
  },

  "reaction": {
    "no":   "A normal card, never drawn in reaction windows",
    "yes":  "Common in reaction windows, quite rare in normal draws",
    "only": "Never drawn outside reaction windows",
  },

  // The headings from the reaction draft. They're not decided reaction types.
  "moments": {
    "about to be hit":     "",
    "attack going wrong":  "Your attack is about to miss or hit a shield",
    "guard going wrong":   "Your block or parry is about to go wrong, or you think it is",
    "nothing happening":   "",
    "losing your footing": "Shelved",
    "they left an opening": "Shelved",
    "they're backing off": "Shelved",
  },

  "source": {
    "weapon": "Comes with your weapon",
    "body":   "Fists, kicks, footwork and most reactions",
    "mind":   "Breath, nerve, attention and magic",
  },

  // Cards with no weapon use null.
  "weapon": {
    "staff": "Part of the quarterstaff's deck",
    "any":   "A general card, but you need to be holding a weapon",
  },

  // Grip, part, height and side are optional, for now only on weapon attacks. They let the
  // draw avoid a hand of four low swings or nothing but backhands.
  // Two distinct grips are a quirk of the quarterstaff: swings from the end grip; shoves,
  // raps and half-staff cards from the middle.
  "grip": {
    "middle": "Balanced middle grip: swift, less momentum, quick when strung together",
    "end":    "Holding one end: the momentum",
  },

  // Which part of the weapon hits.
  "part": {
    "lead end": "The end nearest them: quick",
    "back end": "The end behind you, brought round or driven back",
    "shaft":    "The middle of the weapon",
  },

  "height": {
    "high": "", "level": "", "low": "",
    "rising":   "Comes up from below",
    "falling":  "Starts above the shoulder, slightly diagonal",
    "overhead": "Starts fully behind the head and comes straight down",
  },

  // Only the backhand is named on a card ("Backhand swing"). Forehand is the default.
  "side": {
    "forehand": "",
    "backhand": "Comes from the other side",
    "straight": "Goes straight in or straight down, so the side doesn't matter",
  },

  // In order, most common first. Working names: Dan wants the tiers to have their own.
  "rarity": {
    "common":    "Named with ordinary words",
    "uncommon":  "Often a blunt nickname",
    "rare":      "Says what it does",
    "legendary": "A proper name; poetry allowed",
  },

  "status": {
    "draft":       "Part of the current set",
    "placeholder": "Stands in for cards that aren't written yet",
    "idea":        "A loose idea that hasn't been reviewed or added to the set",
    "shelved":     "Put aside for now",
  },
};
