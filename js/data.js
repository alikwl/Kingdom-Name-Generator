// Kingdom Name Generator - Data File
// This file contains all word lists for name generation

const nameData = {
  "medieval": {
    "prefixes": ["Stone", "Iron", "Red", "Black", "White", "Clear", "Hay", "High", "Glen", "Axe", "Shield", "Sun", "Dew", "Oak", "Ash", "Bright", "Gold", "West", "East", "North", "South", "Far", "Deep", "Old", "New", "Mill", "Silver", "Ever", "Green", "Grey", "Long", "Eld", "Star", "Sea"],
    "suffixes": ["ford", "bridge", "wood", "helm", "field", "haven", "gard", "stead", "ton", "wick", "bury", "cliff", "shire", "worth", "hall", "hold", "keep", "watch", "crest", "wall", "gate", "rock", "water", "mead", "vale", "ridge", "dale", "fast", "land", "port", "brook", "burn"]
  },
  "fantasy": {
    "prefixes": ["El", "Anor", "Astra", "Myth", "Sol", "Lun", "Cael", "Aura", "Ny", "Thal", "Val", "Sil", "Ember", "Frost", "Star", "Moon", "Sun", "Fae", "Dra", "Glim", "Whis", "Sha", "Vyn", "Tyr", "Il", "Ar", "Eon", "Kai", "Zae"],
    "suffixes": ["spire", "gard", "myth", "ria", "vyn", "thra", "ia", "wyn", "fell", "peak", "dor", "nore", "loria", "scar", "light", "shade", "wind", "song", "whisper", "fire", "dawn", "dusk", "fall", "hollow", "dream", "tear", "soul", "flame", "gleam", "weaver"]
  },
  "ancient": {
    "prefixes": ["Aure", "Cas", "Tiber", "Alba", "Mar", "Bel", "Zan", "Khar", "Ur", "Bab", "Pal", "My", "Car", "Tar", "Olym", "Arg", "Eph", "Spar", "The", "Cor", "Per", "Hel", "Rom", "Egy", "Ath"],
    "suffixes": ["lia", "ion", "um", "os", "ia", "polis", "us", "des", "on", "ates", "cor", "terra", "ine", "ium", "es", "ean", "ac", "ad", "is", "or", "yn", "yssos", "antus"]
  },
  "elemental": {
    "prefixes": ["Fire", "Flame", "Ash", "Storm", "Cloud", "Sky", "Sea", "River", "Aqua", "Terra", "Stone", "Iron", "Wind", "Bolt", "Thunder", "Ice", "Frost", "Geo", "Pyro", "Hydro", "Aero", "Mag", "Cinder", "Gale", "Tide", "Peak"],
    "suffixes": ["fell", "peak", "helm", "crest", "mark", "flow", "borne", "ridge", "born", "deep", "scar", "grasp", "surge", "heart", "shatter", "coil", "burst", "forge", "song", "call", "tide", "drift", "spire", "core", "vein"]
  },
  "dark": {
    "prefixes": ["Shadow", "Dread", "Wraith", "Night", "Umbra", "Gloom", "Black", "Mourn", "Grave", "Serpent", "Raven", "Vex", "Mor", "Gul", "Dir", "Bar", "Dol", "Gorg", "Necro", "Mal", "Bane", "Blight", "Corpse"],
    "suffixes": ["wood", "watch", "more", "marsh", "croft", "fen", "keep", "hold", "crypt", "vault", "cliff", "mire", "shade", "grave", "curse", "bane", "rot", "doom", "dark", "deeps", "spine", "fang", "pit", "tomb", "waste", "end"]
  }
};

const epithetData = {
  "templates": [
    "the [adj]",
    "the [noun]",
    "the [adj] Kingdom",
    "the [adj] Empire",
    "the [adj] Realm",
    "the [noun]'s [noun_place]",
    "Kingdom of [noun]",
    "Kingdom of the [adj]",
    "Kingdom of [noun_plural]",
    "[title] of [noun]",
    "the [adj] [title]"
  ],
  "adj": ["Golden", "Shadow", "Hidden", "Forsaken", "Black", "Severed", "Eternal", "Unalloyed", "Grafted", "Blasphemous", "Full Moon", "Stalwart", "Absent", "Nimble", "Graceful", "Loyal", "Weird", "Holy", "High", "Fenced", "Wolf", "Moon", "Crowned", "Broken", "Ashen", "Scarred", "Fierce", "Bone"],
  "noun": ["Light", "Blasphemy", "Rot", "Stars", "Blood", "Night", "Justice", "War", "Fire", "Ashes", "Prophet", "Watcher", "Wolf", "Bear", "Sun", "Moon", "Serpent", "Doom", "Scourge", "Grace", "Faith", "Truth", "Lies", "Silence", "Whispers", "Grief", "Hope"],
  "noun_plural": ["Children", "Thorns", "Thousand Lanterns", "Ashes", "Storms", "Secrets", "Souls", "Stones", "Stars", "Gods", "Kings", "Ghosts", "Spears", "Shields", "Sorrows"],
  "noun_place": ["Stand", "Promise", "Perch", "Rest", "End", "Gate", "Folly", "Rise", "Lament", "Hold", "Reach", "Crossing", "Heights", "Deep", "March"],
  "title": ["Lord", "Queen", "King", "Conqueror", "Master", "Blade", "Monarch", "God", "Goddess", "Titan", "Demon", "Sage", "Juggernaut", "Butcher", "Thief", "Knight", "Prophet"]
};
