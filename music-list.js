// Set to [] if you don't want to use the tag system
const allTags = [];

// You can remove the attributes "tags" if you set allTags to []
var musicNameList = [
  {
    id: 0,
    name: "Demon's Souls",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "Demon's Souls",
    tags: ["Event"]
  },
  {
    id: 1,
    name: "The Beginning",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "The Beginning",
    tags: ["Event"]
  },
  {
    id: 2,
    name: "Tales of Old",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "Tales of Old",
    tags: ["Event"]
  },
  {
    id: 3,
    name: "Maiden in Black",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "Maiden in Black",
    tags: ["Event"]
  },
  {
    id: 4,
    name: "The Nexus",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "The Nexus",
    tags: ["City"]
  },
  {
    id: 5,
    name: "Phalanx",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "Phalanx",
    tags: ["Battle"]
  },
  {
    id: 6,
    name: "Tower Knight",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "Tower Knight / Penetrator",
    tags: ["Battle"]
  },
  {
    id: 7,
    name: "Vanguard",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "Vanguard Demon",
    tags: ["Battle"]
  },
  {
    id: 8,
    name: "Old King Allant",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "False King Allant",
    tags: ["Battle"]
  },
  {
    id: 9,
    name: "Old Hero",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "Old Hero",
    tags: ["Battle"]
  },
  {
    id: 10,
    name: "Storm King",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "Storm King",
    tags: ["Battle"]
  },
  {
    id: 11,
    name: "Adjudicator",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "Adjudicator",
    tags: ["Battle"]
  },
  {
    id: 12,
    name: "Fool's Idol",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "Fool's Idol",
    tags: ["Battle"]
  },
  {
    id: 13,
    name: "Maneater",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "Maneater",
    tags: ["Battle"]
  },
  {
    id: 14,
    name: "Old Monk",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "Old Monk",
    tags: ["Battle"]
  },
  {
    id: 15,
    name: "Dirty Colossus",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "Dirty Colossus",
    tags: ["Battle"]
  },
  {
    id: 16,
    name: "Leechmonger",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "Leech Monger",
    tags: ["Battle"]
  },
  {
    id: 17,
    name: "Maiden Astraea",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "Maiden Astraea",
    tags: ["Battle"]
  },
  {
    id: 18,
    name: "Dragon God",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "Dragon God",
    tags: ["Battle"]
  },
  {
    id: 19,
    name: "Flamelurker",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "Flamelurker",
    tags: ["Battle"]
  },
  {
    id: 20,
    name: "Armor Spider",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "Armour Spider",
    tags: ["Battle"]
  },
  {
    id: 21,
    name: "The Old One",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "The Old One",
    tags: ["Event"]
  },
  {
    id: 22,
    name: "One Who Craves Souls",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "One Who Craves Souls",
    tags: ["Event"]
  },
  {
    id: 23,
    name: "Return to Slumber",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "Return to Slumber",
    tags: ["Event"]
  },

  //// Demon's Souls (2009) - additional in-game music
  // https://www.reddit.com/r/demonssouls/comments/k1k8pd
  {
    id: 24,
    name: "Souls of Mist",
    help: "",
    game: "Demon's Souls (2009)",
    unofficial: "Character Creation",
    tags: ["Event"]
  },

  //// Dark Souls - base game and Artorias of the Abyss
  // https://gamemusic.bn-ent.net/en/release/895/
  {
    id: 25,
    name: "Prologue",
    help: "",
    game: "Dark Souls",
    unofficial: "Prologue",
    tags: ["Event"]
  },
  {
    id: 26,
    name: "Firelink Shrine",
    help: "",
    game: "Dark Souls",
    unofficial: "Firelink Shrine",
    tags: ["City"]
  },
  {
    id: 27,
    name: "Taurus Demon",
    help: "",
    game: "Dark Souls",
    unofficial: "Taurus Demon",
    tags: ["Battle"]
  },
  {
    id: 28,
    name: "Bell Gargoyle",
    help: "",
    game: "Dark Souls",
    unofficial: "Bell Gargoyles",
    tags: ["Battle"]
  },
  {
    id: 29,
    name: "Pinwheel",
    help: "",
    game: "Dark Souls",
    unofficial: "Pinwheel",
    tags: ["Battle"]
  },
  {
    id: 30,
    name: "Gaping Dragon",
    help: "",
    game: "Dark Souls",
    unofficial: "Gaping Dragon",
    tags: ["Battle"]
  },
  {
    id: 31,
    name: "Chaos Witch Quelaag",
    help: "",
    game: "Dark Souls",
    unofficial: "Chaos Witch Quelaag",
    tags: ["Battle"]
  },
  {
    id: 32,
    name: "Daughters of Chaos",
    help: "",
    game: "Dark Souls",
    unofficial: "Daughters of Chaos",
    tags: ["City"]
  },
  {
    id: 33,
    name: "Iron Golem",
    help: "",
    game: "Dark Souls",
    unofficial: "Iron Golem",
    tags: ["Battle"]
  },
  {
    id: 34,
    name: "Ornstein & Smough",
    help: "",
    game: "Dark Souls",
    unofficial: "Ornstein and Smough",
    tags: ["Battle"]
  },
  {
    id: 35,
    name: "Gwynevere, Princess of Sunlight",
    help: "",
    game: "Dark Souls",
    unofficial: "Gwynevere, Princess of Sunlight",
    tags: ["Event"]
  },
  {
    id: 36,
    name: "Great Grey Wolf Sif",
    help: "",
    game: "Dark Souls",
    unofficial: "Great Gray Wolf Sif",
    tags: ["Battle"]
  },
  {
    id: 37,
    name: "Ceaseless Discharge",
    help: "",
    game: "Dark Souls",
    unofficial: "Ceaseless Discharge",
    tags: ["Battle"]
  },
  {
    id: 38,
    name: "Centipede Demon",
    help: "",
    game: "Dark Souls",
    unofficial: "Centipede Demon",
    tags: ["Battle"]
  },
  {
    id: 39,
    name: "Four Kings",
    help: "",
    game: "Dark Souls",
    unofficial: "Four Kings",
    tags: ["Battle"]
  },
  {
    id: 40,
    name: "Seath the Scaleless",
    help: "",
    game: "Dark Souls",
    unofficial: "Seath the Scaleless",
    tags: ["Battle"]
  },
  {
    id: 41,
    name: "Gravelord Nito",
    help: "",
    game: "Dark Souls",
    unofficial: "Gravelord Nito",
    tags: ["Battle"]
  },
  {
    id: 42,
    name: "Bed of Chaos",
    help: "",
    game: "Dark Souls",
    unofficial: "Bed of Chaos",
    tags: ["Battle"]
  },
  {
    id: 43,
    name: "The Ancient Dragon",
    help: "",
    game: "Dark Souls",
    unofficial: "Ash Lake",
    tags: ["Event"]
  },
  {
    id: 44,
    name: "Crossbreed Priscilla",
    help: "",
    game: "Dark Souls",
    unofficial: "Crossbreed Priscilla",
    tags: ["Battle"]
  },
  {
    id: 45,
    name: "Dark Sun Gwyndolin",
    help: "",
    game: "Dark Souls",
    unofficial: "Dark Sun Gwyndolin",
    tags: ["Battle"]
  },
  {
    id: 46,
    name: "Gwyn, Lord of Cinder",
    help: "",
    game: "Dark Souls",
    unofficial: "Gwyn",
    tags: ["Battle"]
  },
  {
    id: 47,
    name: "Nameless Song",
    help: "",
    game: "Dark Souls",
    unofficial: "Nameless Song",
    tags: ["Event"]
  },
  {
    id: 48,
    name: "Sanctuary Guardian",
    help: "",
    game: "Dark Souls",
    unofficial: "Sanctuary Guardian",
    tags: ["Battle"]
  },
  {
    id: 49,
    name: "Knight Artorias",
    help: "",
    game: "Dark Souls",
    unofficial: "Artorias the Abysswalker",
    tags: ["Battle"]
  },
  {
    id: 50,
    name: "Battle of Stoicism",
    help: "",
    game: "Dark Souls",
    unofficial: "Battle of Stoicism",
    tags: ["Battle"]
  },
  {
    id: 51,
    name: "Manus, Father of the Abyss",
    help: "",
    game: "Dark Souls",
    unofficial: "Manus, Father of the Abyss",
    tags: ["Battle"]
  },
  {
    id: 52,
    name: "Kalameet",
    help: "",
    game: "Dark Souls",
    unofficial: "Black Dragon Kalameet",
    tags: ["Battle"]
  },
  {
    id: 53,
    name: "DARK SOULS",
    help: "",
    game: "Dark Souls",
    unofficial: "DARK SOULS",
    tags: ["Event"]
  },
  {
    id: 54,
    name: "Overture",
    help: "",
    game: "Dark Souls",
    unofficial: "Overture",
    tags: ["Event"]
  },
  {
    id: 55,
    name: "A Moment's Peace",
    help: "",
    game: "Dark Souls",
    unofficial: "A Moment's Peace",
    tags: ["Event"]
  },

  //// Dark Souls II - base game, Crown DLCs and Scholar of the First Sin
  // https://gamemusic.bn-ent.net/en/release/897/
  {
    id: 56,
    name: "Departure",
    help: "",
    game: "Dark Souls II",
    unofficial: "Departure",
    tags: ["Event"]
  },
  {
    id: 57,
    name: "Fire Keepers",
    help: "",
    game: "Dark Souls II",
    unofficial: "Fire Keepers",
    tags: ["Event"]
  },
  {
    id: 58,
    name: "Majula",
    help: "",
    game: "Dark Souls II",
    unofficial: "Majula",
    tags: ["City"]
  },
  {
    id: 59,
    name: "The Last Giant",
    help: "",
    game: "Dark Souls II",
    unofficial: "The Last Giant",
    tags: ["Battle"]
  },
  {
    id: 60,
    name: "The Pursuer",
    help: "",
    game: "Dark Souls II",
    unofficial: "The Pursuer",
    tags: ["Battle"]
  },
  {
    id: 61,
    name: "Old Dragonslayer",
    help: "",
    game: "Dark Souls II",
    unofficial: "Old Dragonslayer",
    tags: ["Battle"]
  },
  {
    id: 62,
    name: "Dragonrider",
    help: "",
    game: "Dark Souls II",
    unofficial: "Dragonrider",
    tags: ["Battle"]
  },
  {
    id: 63,
    name: "Sparring",
    help: "",
    game: "Dark Souls II",
    unofficial: "Sparring",
    tags: ["Battle"]
  },
  {
    id: 64,
    name: "Flexile Sentry",
    help: "",
    game: "Dark Souls II",
    unofficial: "Flexile Sentry",
    tags: ["Battle"]
  },
  {
    id: 65,
    name: "Ruin Sentinel",
    help: "",
    game: "Dark Souls II",
    unofficial: "Ruin Sentinels",
    tags: ["Battle"]
  },
  {
    id: 66,
    name: "Belfry Gargoyle",
    help: "",
    game: "Dark Souls II",
    unofficial: "Belfry Gargoyles",
    tags: ["Battle"]
  },
  {
    id: 67,
    name: "The Lost Sinner",
    help: "",
    game: "Dark Souls II",
    unofficial: "The Lost Sinner",
    tags: ["Battle"]
  },
  {
    id: 68,
    name: "Executioner's Chariot",
    help: "",
    game: "Dark Souls II",
    unofficial: "Executioner's Chariot",
    tags: ["Battle"]
  },
  {
    id: 69,
    name: "Duel",
    help: "",
    game: "Dark Souls II",
    unofficial: "Duel",
    tags: ["Battle"]
  },
  {
    id: 70,
    name: "Skeleton Lord",
    help: "",
    game: "Dark Souls II",
    unofficial: "Skeleton Lords",
    tags: ["Battle"]
  },
  {
    id: 71,
    name: "Covetous Demon",
    help: "",
    game: "Dark Souls II",
    unofficial: "Covetous Demon",
    tags: ["Battle"]
  },
  {
    id: 72,
    name: "Mytha, the Baneful Queen",
    help: "",
    game: "Dark Souls II",
    unofficial: "Mytha, the Baneful Queen",
    tags: ["Battle"]
  },
  {
    id: 73,
    name: "Old Iron King",
    help: "",
    game: "Dark Souls II",
    unofficial: "Old Iron King",
    tags: ["Battle"]
  },
  {
    id: 74,
    name: "Scorpioness Najka",
    help: "",
    game: "Dark Souls II",
    unofficial: "Scorpioness Najka",
    tags: ["Battle"]
  },
  {
    id: 75,
    name: "Royal Rat Authority",
    help: "",
    game: "Dark Souls II",
    unofficial: "Royal Rat Authority",
    tags: ["Battle"]
  },
  {
    id: 76,
    name: "The Duke's Dear Freja",
    help: "",
    game: "Dark Souls II",
    unofficial: "The Duke's Dear Freja",
    tags: ["Battle"]
  },
  {
    id: 77,
    name: "Royal Rat Vanguard",
    help: "",
    game: "Dark Souls II",
    unofficial: "Royal Rat Vanguard",
    tags: ["Battle"]
  },
  {
    id: 78,
    name: "The Rotten",
    help: "",
    game: "Dark Souls II",
    unofficial: "The Rotten",
    tags: ["Battle"]
  },
  {
    id: 79,
    name: "Queen of Drangleic",
    help: "",
    game: "Dark Souls II",
    unofficial: "Queen of Drangleic",
    tags: ["Event"]
  },
  {
    id: 80,
    name: "Looking Glass Knight",
    help: "",
    game: "Dark Souls II",
    unofficial: "Looking Glass Knight",
    tags: ["Battle"]
  },
  {
    id: 81,
    name: "Darklurker",
    help: "",
    game: "Dark Souls II",
    unofficial: "Darklurker",
    tags: ["Battle"]
  },
  {
    id: 82,
    name: "Milfanito",
    help: "",
    game: "Dark Souls II",
    unofficial: "Milfanito",
    tags: ["Event"]
  },
  {
    id: 83,
    name: "Demon of Song",
    help: "",
    game: "Dark Souls II",
    unofficial: "Demon of Song",
    tags: ["Battle"]
  },
  {
    id: 84,
    name: "Velstadt, the Royal Aegis",
    help: "",
    game: "Dark Souls II",
    unofficial: "Velstadt, the Royal Aegis",
    tags: ["Battle"]
  },
  {
    id: 85,
    name: "King Vendrick",
    help: "",
    game: "Dark Souls II",
    unofficial: "King Vendrick",
    tags: ["Battle"]
  },
  {
    id: 86,
    name: "Throne Defender, Throne Watcher",
    help: "",
    game: "Dark Souls II",
    unofficial: "Throne Watcher and Throne Defender",
    tags: ["Battle"]
  },
  {
    id: 87,
    name: "Guardian Dragon",
    help: "",
    game: "Dark Souls II",
    unofficial: "Guardian Dragon",
    tags: ["Battle"]
  },
  {
    id: 88,
    name: "Ancient Dragon",
    help: "",
    game: "Dark Souls II",
    unofficial: "Ancient Dragon",
    tags: ["Battle"]
  },
  {
    id: 89,
    name: "Nashandra",
    help: "",
    game: "Dark Souls II",
    unofficial: "Nashandra",
    tags: ["Battle"]
  },
  {
    id: 90,
    name: "Longing",
    help: "",
    game: "Dark Souls II",
    unofficial: "Longing",
    tags: ["Event"]
  },
  {
    id: 91,
    name: "Elana, the Squalid Queen",
    help: "",
    game: "Dark Souls II",
    unofficial: "Elana, the Squalid Queen",
    tags: ["Battle"]
  },
  {
    id: 92,
    name: "Sinh, the Slumbering Dragon",
    help: "",
    game: "Dark Souls II",
    unofficial: "Sinh, the Slumbering Dragon",
    tags: ["Battle"]
  },
  {
    id: 93,
    name: "Worshippers of the Dead",
    help: "",
    game: "Dark Souls II",
    unofficial: "Graverobber, Varg and Cerah",
    tags: ["Battle"]
  },
  {
    id: 94,
    name: "Fume Knight",
    help: "",
    game: "Dark Souls II",
    unofficial: "Fume Knight",
    tags: ["Battle"]
  },
  {
    id: 95,
    name: "Sir Alonne",
    help: "",
    game: "Dark Souls II",
    unofficial: "Sir Alonne",
    tags: ["Battle"]
  },
  {
    id: 96,
    name: "Aava, the King's Pet",
    help: "",
    game: "Dark Souls II",
    unofficial: "Aava, the King's Pet",
    tags: ["Battle"]
  },
  {
    id: 97,
    name: "Burnt Ivory King",
    help: "",
    game: "Dark Souls II",
    unofficial: "Burnt Ivory King",
    tags: ["Battle"]
  },
  {
    id: 98,
    name: "Zallen and Lud",
    help: "",
    game: "Dark Souls II",
    unofficial: "Lud and Zallen",
    tags: ["Battle"]
  },
  {
    id: 99,
    name: "Aldia, Scholar of the First Sin",
    help: "",
    game: "Dark Souls II",
    unofficial: "Aldia, Scholar of the First Sin",
    tags: ["Battle"]
  },
  {
    id: 100,
    name: "Nowhere",
    help: "",
    game: "Dark Souls II",
    unofficial: "Nowhere",
    tags: ["Event"]
  },
  {
    id: 101,
    name: "Remains",
    help: "",
    game: "Dark Souls II",
    unofficial: "Remains",
    tags: ["Event"]
  },
  {
    id: 102,
    name: "Bearer of the Curse",
    help: "",
    game: "Dark Souls II",
    unofficial: "Bearer of the Curse",
    tags: ["Event"]
  },
  {
    id: 103,
    name: "Sin and Crowns",
    help: "",
    game: "Dark Souls II",
    unofficial: "Sin and Crowns",
    tags: ["Event"]
  },

  //// Dark Souls III - base game, Ashes of Ariandel and The Ringed City
  // https://gamemusic.bn-ent.net/en/release/901/
  {
    id: 104,
    name: "Premonition",
    help: "",
    game: "Dark Souls III",
    unofficial: "Premonition",
    tags: ["Event"]
  },
  {
    id: 105,
    name: "DARK SOULS III",
    help: "",
    game: "Dark Souls III",
    unofficial: "DARK SOULS III",
    tags: ["Event"]
  },
  {
    id: 106,
    name: "Prologue",
    help: "",
    game: "Dark Souls III",
    unofficial: "Prologue",
    tags: ["Event"]
  },
  {
    id: 107,
    name: "Firelink Shrine",
    help: "",
    game: "Dark Souls III",
    unofficial: "Firelink Shrine",
    tags: ["City"]
  },
  {
    id: 108,
    name: "Iudex Gundyr",
    help: "",
    game: "Dark Souls III",
    unofficial: "Champion Gundyr",
    tags: ["Battle"]
  },
  {
    id: 109,
    name: "Vordt of the Boreal Valley",
    help: "",
    game: "Dark Souls III",
    unofficial: "Vordt of the Boreal Valley",
    tags: ["Battle"]
  },
  {
    id: 110,
    name: "Curse-rotted Greatwood",
    help: "",
    game: "Dark Souls III",
    unofficial: "Curse-rotted Greatwood",
    tags: ["Battle"]
  },
  {
    id: 111,
    name: "Crystal Sages",
    help: "",
    game: "Dark Souls III",
    unofficial: "Crystal Sage",
    tags: ["Battle"]
  },
  {
    id: 112,
    name: "Deacons of the Deep",
    help: "",
    game: "Dark Souls III",
    unofficial: "Deacons of the Deep",
    tags: ["Battle"]
  },
  {
    id: 113,
    name: "High Lord Wolnir",
    help: "",
    game: "Dark Souls III",
    unofficial: "High Lord Wolnir",
    tags: ["Battle"]
  },
  {
    id: 114,
    name: "Pontiff Sulyvahn",
    help: "",
    game: "Dark Souls III",
    unofficial: "Pontiff Sulyvahn",
    tags: ["Battle"]
  },
  {
    id: 115,
    name: "Dancer of the Boreal Valley",
    help: "",
    game: "Dark Souls III",
    unofficial: "Dancer of the Boreal Valley",
    tags: ["Battle"]
  },
  {
    id: 116,
    name: "Dragonslayer Armour",
    help: "",
    game: "Dark Souls III",
    unofficial: "Dragonslayer Armor",
    tags: ["Battle"]
  },
  {
    id: 117,
    name: "Old Demon King",
    help: "",
    game: "Dark Souls III",
    unofficial: "Old Demon King",
    tags: ["Battle"]
  },
  {
    id: 118,
    name: "Oceiros, the Consumed King",
    help: "",
    game: "Dark Souls III",
    unofficial: "Oceiros, the Consumed King",
    tags: ["Battle"]
  },
  {
    id: 119,
    name: "Ancient Wyvern",
    help: "",
    game: "Dark Souls III",
    unofficial: "Ancient Wyvern",
    tags: ["Battle"]
  },
  {
    id: 120,
    name: "Nameless King",
    help: "",
    game: "Dark Souls III",
    unofficial: "Nameless King",
    tags: ["Battle"]
  },
  {
    id: 121,
    name: "Abyss Watchers",
    help: "",
    game: "Dark Souls III",
    unofficial: "Abyss Watchers",
    tags: ["Battle"]
  },
  {
    id: 122,
    name: "Yhorm the Giant",
    help: "",
    game: "Dark Souls III",
    unofficial: "Yhorm the Giant",
    tags: ["Battle"]
  },
  {
    id: 123,
    name: "Aldrich, Devourer of Gods",
    help: "",
    game: "Dark Souls III",
    unofficial: "Aldrich, Devourer of Gods",
    tags: ["Battle"]
  },
  {
    id: 124,
    name: "Twin Princes",
    help: "",
    game: "Dark Souls III",
    unofficial: "Lorian and Lothric",
    tags: ["Battle"]
  },
  {
    id: 125,
    name: "Soul of Cinder",
    help: "",
    game: "Dark Souls III",
    unofficial: "Soul of Cinder",
    tags: ["Battle"]
  },
  {
    id: 126,
    name: "Secret Betrayal",
    help: "",
    game: "Dark Souls III",
    unofficial: "Secret Betrayal",
    tags: ["City"]
  },
  {
    id: 127,
    name: "Sister Friede",
    help: "",
    game: "Dark Souls III",
    unofficial: "Sister Friede and Father Ariandel",
    tags: ["Battle"]
  },
  {
    id: 128,
    name: "Champion's Gravetender",
    help: "",
    game: "Dark Souls III",
    unofficial: "Champion's Gravetender and Gravetender Greatwolf",
    tags: ["Battle"]
  },
  {
    id: 129,
    name: "The Demon Prince",
    help: "",
    game: "Dark Souls III",
    unofficial: "Demon Prince",
    tags: ["Battle"]
  },
  {
    id: 130,
    name: "Halflight, Spear of the Church",
    help: "",
    game: "Dark Souls III",
    unofficial: "Halflight, Spear of the Church",
    tags: ["Battle"]
  },
  {
    id: 131,
    name: "Darkeater Midir",
    help: "",
    game: "Dark Souls III",
    unofficial: "Darkeater Midir",
    tags: ["Battle"]
  },
  {
    id: 132,
    name: "Slave Knight Gael",
    help: "",
    game: "Dark Souls III",
    unofficial: "Slave Knight Gael",
    tags: ["Battle"]
  },
  {
    id: 133,
    name: "For the Dark Soul",
    help: "",
    game: "Dark Souls III",
    unofficial: "For the Dark Soul",
    tags: ["Event"]
  },
  {
    id: 134,
    name: "Epilogue",
    help: "",
    game: "Dark Souls III",
    unofficial: "Epilogue",
    tags: ["Event"]
  },
  {
    id: 135,
    name: "E3 2015 Debut Trailer",
    help: "",
    game: "Dark Souls III",
    unofficial: "E3 2015 Debut Trailer",
    tags: ["Event"]
  },

  //// Bloodborne - base game and The Old Hunters
  // https://www.bloodborne-wiki.com/2015/12/soundtracks.html
  {
    id: 136,
    name: "Omen",
    help: "",
    game: "Bloodborne",
    unofficial: "Omen",
    tags: ["Event"]
  },
  {
    id: 137,
    name: "The Night Unfurls",
    help: "",
    game: "Bloodborne",
    unofficial: "The Night Unfurls",
    tags: ["Event"]
  },
  {
    id: 138,
    name: "Hunter's Dream",
    help: "",
    game: "Bloodborne",
    unofficial: "Hunter's Dream",
    tags: ["City"]
  },
  {
    id: 139,
    name: "The Hunter",
    help: "",
    game: "Bloodborne",
    unofficial: "Father Gascoigne",
    tags: ["Battle"]
  },
  {
    id: 140,
    name: "Cleric Beast",
    help: "",
    game: "Bloodborne",
    unofficial: "Cleric Beast",
    tags: ["Battle"]
  },
  {
    id: 141,
    name: "Blood-Starved Beast",
    help: "",
    game: "Bloodborne",
    unofficial: "Blood-Starved Beast",
    tags: ["Battle"]
  },
  {
    id: 142,
    name: "Terror",
    help: "",
    game: "Bloodborne",
    unofficial: "Terror",
    tags: ["Battle"]
  },
  {
    id: 143,
    name: "Watchers",
    help: "",
    game: "Bloodborne",
    unofficial: "Merciless Watchers",
    tags: ["Battle"]
  },
  {
    id: 144,
    name: "Hail the Nightmare",
    help: "",
    game: "Bloodborne",
    unofficial: "Hail the Nightmare",
    tags: ["Dungeon"]
  },
  {
    id: 145,
    name: "Darkbeast",
    help: "",
    game: "Bloodborne",
    unofficial: "Darkbeast Paarl",
    tags: ["Battle"]
  },
  {
    id: 146,
    name: "The Witch of Hemwick",
    help: "",
    game: "Bloodborne",
    unofficial: "The Witch of Hemwick",
    tags: ["Battle"]
  },
  {
    id: 147,
    name: "Amygdala",
    help: "",
    game: "Bloodborne",
    unofficial: "Amygdala",
    tags: ["Battle"]
  },
  {
    id: 148,
    name: "Rom, the Vacuous Spider",
    help: "",
    game: "Bloodborne",
    unofficial: "Rom, the Vacuous Spider",
    tags: ["Battle"]
  },
  {
    id: 149,
    name: "Moonlit Melody",
    help: "",
    game: "Bloodborne",
    unofficial: "Moonlit Melody",
    tags: ["City"]
  },
  {
    id: 150,
    name: "The One Reborn",
    help: "",
    game: "Bloodborne",
    unofficial: "The One Reborn",
    tags: ["Battle"]
  },
  {
    id: 151,
    name: "Micolash, Nightmare Host",
    help: "",
    game: "Bloodborne",
    unofficial: "Micolash, Nightmare Host",
    tags: ["Battle"]
  },
  {
    id: 152,
    name: "Of the Pthumerian Line",
    help: "",
    game: "Bloodborne",
    unofficial: "Of the Pthumerian Line",
    tags: ["Battle"]
  },
  {
    id: 153,
    name: "Queen of the Vilebloods",
    help: "",
    game: "Bloodborne",
    unofficial: "Queen of the Vilebloods",
    tags: ["Event"]
  },
  {
    id: 154,
    name: "Soothing Hymn",
    help: "",
    game: "Bloodborne",
    unofficial: "Soothing Hymn",
    tags: ["Dungeon"]
  },
  {
    id: 155,
    name: "Celestial Emissary",
    help: "",
    game: "Bloodborne",
    unofficial: "Celestial Emissary",
    tags: ["Battle"]
  },
  {
    id: 156,
    name: "Ebrietas, Daughter of the Cosmos",
    help: "",
    game: "Bloodborne",
    unofficial: "Ebrietas, Daughter of the Cosmos",
    tags: ["Battle"]
  },
  {
    id: 157,
    name: "Lullaby for Mergo",
    help: "",
    game: "Bloodborne",
    unofficial: "Mergo's Wet Nurse",
    tags: ["Battle"]
  },
  {
    id: 158,
    name: "The First Hunter",
    help: "",
    game: "Bloodborne",
    unofficial: "Gehrman, the First Hunter",
    tags: ["Battle"]
  },
  {
    id: 159,
    name: "Moon Presence",
    help: "",
    game: "Bloodborne",
    unofficial: "Moon Presence",
    tags: ["Battle"]
  },
  {
    id: 160,
    name: "Bloodborne",
    help: "",
    game: "Bloodborne",
    unofficial: "Bloodborne",
    tags: ["Event"]
  },
  {
    id: 161,
    name: "Ludwig, the Holy Blade",
    help: "",
    game: "Bloodborne",
    unofficial: "Ludwig, the Accursed",
    tags: ["Battle"]
  },
  {
    id: 162,
    name: "Laurence, the First Vicar",
    help: "",
    game: "Bloodborne",
    unofficial: "Laurence, the First Vicar",
    tags: ["Battle"]
  },
  {
    id: 163,
    name: "Living Failures",
    help: "",
    game: "Bloodborne",
    unofficial: "Living Failures",
    tags: ["Battle"]
  },
  {
    id: 164,
    name: "Lady Maria of the Astral Clocktower",
    help: "",
    game: "Bloodborne",
    unofficial: "Lady Maria",
    tags: ["Battle"]
  },
  {
    id: 165,
    name: "Orphan of Kos",
    help: "",
    game: "Bloodborne",
    unofficial: "Orphan of Kos",
    tags: ["Battle"]
  },

  //// Sekiro: Shadows Die Twice - all 50 music tracks
  // https://revolutionrecords.uk/products/sekiro-shadows-die-twice-original-soundtrack
  {
    id: 166,
    name: "Sekiro, the One-armed Wolf",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Sekiro, the One-armed Wolf",
    tags: ["Event"]
  },
  {
    id: 167,
    name: "Rebellion",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Rebellion",
    tags: ["Event"]
  },
  {
    id: 168,
    name: "Emma the Physician",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Emma the Physician",
    tags: ["Event"]
  },
  {
    id: 169,
    name: "Ashina Reservoir",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Ashina Reservoir",
    tags: ["Dungeon"]
  },
  {
    id: 170,
    name: "Divine Heir of the Dragon's Heritage",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Divine Heir of the Dragon's Heritage",
    tags: ["Event"]
  },
  {
    id: 171,
    name: "Knife's Edge",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Knife's Edge",
    tags: ["Battle"]
  },
  {
    id: 172,
    name: "Ashina's Crisis",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Ashina's Crisis",
    tags: ["Event"]
  },
  {
    id: 173,
    name: "Sculptor of the Dilapidated Temple",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Sculptor of the Dilapidated Temple",
    tags: ["City"]
  },
  {
    id: 174,
    name: "Ashina Outskirts",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Ashina Outskirts",
    tags: ["Dungeon"]
  },
  {
    id: 175,
    name: "A Shinobi's War",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "A Shinobi's War",
    tags: ["Battle"]
  },
  {
    id: 176,
    name: "Strength and Discipline",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Strength and Discipline",
    tags: ["Battle"]
  },
  {
    id: 177,
    name: "Serpent Valley",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Serpent Valley",
    tags: ["Dungeon"]
  },
  {
    id: 178,
    name: "Great Serpent",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Great Serpent",
    tags: ["Battle"]
  },
  {
    id: 179,
    name: "Gyoubu Oniwa",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Gyoubu Masataka Oniwa",
    tags: ["Battle"]
  },
  {
    id: 180,
    name: "Hirata Estate, Dragonspring River",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Hirata Estate, Dragonspring River",
    tags: ["Dungeon"]
  },
  {
    id: 181,
    name: "Approaching Forces",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Approaching Forces",
    tags: ["Battle"]
  },
  {
    id: 182,
    name: "Up in Flames",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Up in Flames",
    tags: ["Event"]
  },
  {
    id: 183,
    name: "The Phantom Lady Butterfly",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Lady Butterfly",
    tags: ["Battle"]
  },
  {
    id: 184,
    name: "Ashina Castle",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Ashina Castle",
    tags: ["Dungeon"]
  },
  {
    id: 185,
    name: "The Ashina Clan",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "The Ashina Clan",
    tags: ["Battle"]
  },
  {
    id: 186,
    name: "Genichiro Ashina",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Genichiro Ashina",
    tags: ["Battle"]
  },
  {
    id: 187,
    name: "Sunken Valley",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Sunken Valley",
    tags: ["Dungeon"]
  },
  {
    id: 188,
    name: "Snake Eyes",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Snake Eyes",
    tags: ["Battle"]
  },
  {
    id: 189,
    name: "Guardian Ape",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Guardian Ape",
    tags: ["Battle"]
  },
  {
    id: 190,
    name: "Senpou Temple, Mt. Kongo",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Senpou Temple, Mt. Kongo",
    tags: ["Dungeon"]
  },
  {
    id: 191,
    name: "Seekers",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Seekers",
    tags: ["Battle"]
  },
  {
    id: 192,
    name: "Altered Form",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Altered Form",
    tags: ["Battle"]
  },
  {
    id: 193,
    name: "Folding Screen Monkeys",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Folding Screen Monkeys",
    tags: ["Battle"]
  },
  {
    id: 194,
    name: "Children of Rejuvenation",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Children of Rejuvenation",
    tags: ["Event"]
  },
  {
    id: 195,
    name: "Mibu Village",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Mibu Village",
    tags: ["Dungeon"]
  },
  {
    id: 196,
    name: "Thirsting Horde",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Thirsting Horde",
    tags: ["Battle"]
  },
  {
    id: 197,
    name: "Apparitions",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Apparitions",
    tags: ["Battle"]
  },
  {
    id: 198,
    name: "Corrupted Monk",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "True Corrupted Monk",
    tags: ["Battle"]
  },
  {
    id: 199,
    name: "Incursion",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Incursion",
    tags: ["Dungeon"]
  },
  {
    id: 200,
    name: "Lone Shadow",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Lone Shadow",
    tags: ["Battle"]
  },
  {
    id: 201,
    name: "Gentle Blade",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Emma, the Gentle Blade",
    tags: ["Battle"]
  },
  {
    id: 202,
    name: "Isshin Ashina",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Isshin Ashina",
    tags: ["Battle"]
  },
  {
    id: 203,
    name: "Great Shinobi",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Great Shinobi Owl",
    tags: ["Battle"]
  },
  {
    id: 204,
    name: "Fountainhead Palace",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Fountainhead Palace",
    tags: ["Dungeon"]
  },
  {
    id: 205,
    name: "Okami Lineage",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Okami Lineage",
    tags: ["Battle"]
  },
  {
    id: 206,
    name: "Great Colored Carp",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Great Colored Carp",
    tags: ["Event"]
  },
  {
    id: 207,
    name: "Old Dragons of the Tree",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Old Dragons of the Tree",
    tags: ["Battle"]
  },
  {
    id: 208,
    name: "Divine Dragon",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Divine Dragon",
    tags: ["Battle"]
  },
  {
    id: 209,
    name: "Overrun",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Overrun",
    tags: ["Dungeon"]
  },
  {
    id: 210,
    name: "The Red Guard",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "The Red Guard",
    tags: ["Battle"]
  },
  {
    id: 211,
    name: "Demon of Hatred",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Demon of Hatred",
    tags: ["Battle"]
  },
  {
    id: 212,
    name: "Conspiracy",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Conspiracy",
    tags: ["Event"]
  },
  {
    id: 213,
    name: "The Owl",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Owl (Father)",
    tags: ["Battle"]
  },
  {
    id: 214,
    name: "Sword Saint",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "Isshin, the Sword Saint",
    tags: ["Battle"]
  },
  {
    id: 215,
    name: "End of a Vicious Struggle",
    help: "",
    game: "Sekiro: Shadows Die Twice",
    unofficial: "End of a Vicious Struggle",
    tags: ["Event"]
  },

  //// Elden Ring - base game
  // https://respawndex.com/games/elden-ring/media
  {
    id: 216,
    name: "Elden Ring",
    help: "",
    game: "Elden Ring",
    unofficial: "Elden Ring",
    tags: ["Event"]
  },
  {
    id: 217,
    name: "Opening",
    help: "",
    game: "Elden Ring",
    unofficial: "Opening",
    tags: ["Event"]
  },
  {
    id: 218,
    name: "Character Creation",
    help: "",
    game: "Elden Ring",
    unofficial: "Character Creation",
    tags: ["Event"]
  },
  {
    id: 219,
    name: "Limgrave",
    help: "",
    game: "Elden Ring",
    unofficial: "Limgrave",
    tags: ["Dungeon"]
  },
  {
    id: 220,
    name: "Caves",
    help: "",
    game: "Elden Ring",
    unofficial: "Caves",
    tags: ["Dungeon"]
  },
  {
    id: 221,
    name: "Tunnels",
    help: "",
    game: "Elden Ring",
    unofficial: "Tunnels",
    tags: ["Dungeon"]
  },
  {
    id: 222,
    name: "Stormveil Castle",
    help: "",
    game: "Elden Ring",
    unofficial: "Stormveil Castle",
    tags: ["Dungeon"]
  },
  {
    id: 223,
    name: "Roundtable Hold",
    help: "",
    game: "Elden Ring",
    unofficial: "Roundtable Hold",
    tags: ["City"]
  },
  {
    id: 224,
    name: "Liurnia of the Lakes",
    help: "",
    game: "Elden Ring",
    unofficial: "Liurnia of the Lakes",
    tags: ["Dungeon"]
  },
  {
    id: 225,
    name: "Great Underground Rivers",
    help: "",
    game: "Elden Ring",
    unofficial: "Great Underground Rivers",
    tags: ["Dungeon"]
  },
  {
    id: 226,
    name: "Eternal City",
    help: "",
    game: "Elden Ring",
    unofficial: "Eternal City",
    tags: ["Dungeon"]
  },
  {
    id: 227,
    name: "Academy of Raya Lucaria",
    help: "",
    game: "Elden Ring",
    unofficial: "Academy of Raya Lucaria",
    tags: ["Dungeon"]
  },
  {
    id: 228,
    name: "Caelid",
    help: "",
    game: "Elden Ring",
    unofficial: "Caelid",
    tags: ["Dungeon"]
  },
  {
    id: 229,
    name: "Old Castle",
    help: "",
    game: "Elden Ring",
    unofficial: "Old Castle",
    tags: ["Dungeon"]
  },
  {
    id: 230,
    name: "Altus Plateau",
    help: "",
    game: "Elden Ring",
    unofficial: "Altus Plateau",
    tags: ["Dungeon"]
  },
  {
    id: 231,
    name: "Catacombs",
    help: "",
    game: "Elden Ring",
    unofficial: "Catacombs",
    tags: ["Dungeon"]
  },
  {
    id: 232,
    name: "Leyndell, Royal Capital",
    help: "",
    game: "Elden Ring",
    unofficial: "Leyndell, Royal Capital",
    tags: ["Dungeon"]
  },
  {
    id: 233,
    name: "Subterranean Shunning-Grounds",
    help: "",
    game: "Elden Ring",
    unofficial: "Subterranean Shunning-Grounds",
    tags: ["Dungeon"]
  },
  {
    id: 234,
    name: "Mt. Gelmir",
    help: "",
    game: "Elden Ring",
    unofficial: "Mount Gelmir",
    tags: ["Dungeon"]
  },
  {
    id: 235,
    name: "Volcano Manor",
    help: "",
    game: "Elden Ring",
    unofficial: "Volcano Manor",
    tags: ["City"]
  },
  {
    id: 236,
    name: "Prison Town",
    help: "",
    game: "Elden Ring",
    unofficial: "Prison Town",
    tags: ["Dungeon"]
  },
  {
    id: 237,
    name: "Mountaintops of Giants",
    help: "",
    game: "Elden Ring",
    unofficial: "Mountaintops of the Giants",
    tags: ["Dungeon"]
  },
  {
    id: 238,
    name: "Divine Tower",
    help: "",
    game: "Elden Ring",
    unofficial: "Divine Tower",
    tags: ["Dungeon"]
  },
  {
    id: 239,
    name: "Crumbling Farum Azula",
    help: "",
    game: "Elden Ring",
    unofficial: "Crumbling Farum Azula",
    tags: ["Dungeon"]
  },
  {
    id: 240,
    name: "Consecrated Snowfield",
    help: "",
    game: "Elden Ring",
    unofficial: "Consecrated Snowfield",
    tags: ["Dungeon"]
  },
  {
    id: 241,
    name: "Miquella's Haligtree",
    help: "",
    game: "Elden Ring",
    unofficial: "Miquella's Haligtree",
    tags: ["Dungeon"]
  },
  {
    id: 242,
    name: "Elphael",
    help: "",
    game: "Elden Ring",
    unofficial: "Elphael",
    tags: ["Dungeon"]
  },
  {
    id: 243,
    name: "Formidable Foe I",
    help: "",
    game: "Elden Ring",
    unofficial: "Formidable Foe I",
    tags: ["Battle"]
  },
  {
    id: 244,
    name: "Formidable Foe II",
    help: "",
    game: "Elden Ring",
    unofficial: "Formidable Foe II",
    tags: ["Battle"]
  },
  {
    id: 245,
    name: "Invader",
    help: "",
    game: "Elden Ring",
    unofficial: "Invader",
    tags: ["Battle"]
  },
  {
    id: 246,
    name: "Old Warriors",
    help: "",
    game: "Elden Ring",
    unofficial: "Old Warriors",
    tags: ["Battle"]
  },
  {
    id: 247,
    name: "Erdtree Knights",
    help: "",
    game: "Elden Ring",
    unofficial: "Erdtree Knights",
    tags: ["Battle"]
  },
  {
    id: 248,
    name: "Fallen Knights",
    help: "",
    game: "Elden Ring",
    unofficial: "Fallen Knights",
    tags: ["Battle"]
  },
  {
    id: 249,
    name: "The Immured",
    help: "",
    game: "Elden Ring",
    unofficial: "The Immured",
    tags: ["Battle"]
  },
  {
    id: 250,
    name: "The Accursed",
    help: "",
    game: "Elden Ring",
    unofficial: "The Accursed",
    tags: ["Battle"]
  },
  {
    id: 251,
    name: "Grave Wardens",
    help: "",
    game: "Elden Ring",
    unofficial: "Grave Wardens",
    tags: ["Battle"]
  },
  {
    id: 252,
    name: "Death's Kindred",
    help: "",
    game: "Elden Ring",
    unofficial: "Death's Kindred",
    tags: ["Battle"]
  },
  {
    id: 253,
    name: "Dragon",
    help: "",
    game: "Elden Ring",
    unofficial: "Dragon",
    tags: ["Battle"]
  },
  {
    id: 254,
    name: "Fallingstar Beast",
    help: "",
    game: "Elden Ring",
    unofficial: "Fallingstar Beast",
    tags: ["Battle"]
  },
  {
    id: 255,
    name: "Red Wolf of Radagon",
    help: "",
    game: "Elden Ring",
    unofficial: "Red Wolf of Radagon",
    tags: ["Battle"]
  },
  {
    id: 256,
    name: "Erdtree Avatar",
    help: "",
    game: "Elden Ring",
    unofficial: "Erdtree Avatar",
    tags: ["Battle"]
  },
  {
    id: 257,
    name: "Godskin Apostles",
    help: "",
    game: "Elden Ring",
    unofficial: "Godskin Duo",
    tags: ["Battle"]
  },
  {
    id: 258,
    name: "Black Knives",
    help: "",
    game: "Elden Ring",
    unofficial: "Black Knife Assassin",
    tags: ["Battle"]
  },
  {
    id: 259,
    name: "Margit, the Fell Omen",
    help: "",
    game: "Elden Ring",
    unofficial: "Margit, the Fell Omen",
    tags: ["Battle"]
  },
  {
    id: 260,
    name: "Omen Illusion",
    help: "",
    game: "Elden Ring",
    unofficial: "Omen Illusion",
    tags: ["Battle"]
  },
  {
    id: 261,
    name: "Lord's Apparition",
    help: "",
    game: "Elden Ring",
    unofficial: "Godfrey, Golden Shade",
    tags: ["Battle"]
  },
  {
    id: 262,
    name: "Regal Ancestor Spirit",
    help: "",
    game: "Elden Ring",
    unofficial: "Regal Ancestor Spirit",
    tags: ["Battle"]
  },
  {
    id: 263,
    name: "Astel, Naturalborn of the Void",
    help: "",
    game: "Elden Ring",
    unofficial: "Astel, Naturalborn of the Void",
    tags: ["Battle"]
  },
  {
    id: 264,
    name: "Ancient Dragon Lansseax",
    help: "",
    game: "Elden Ring",
    unofficial: "Ancient Dragon Lansseax",
    tags: ["Battle"]
  },
  {
    id: 265,
    name: "Lichdragon Fortissax",
    help: "",
    game: "Elden Ring",
    unofficial: "Lichdragon Fortissax",
    tags: ["Battle"]
  },
  {
    id: 266,
    name: "Song of Lament",
    help: "",
    game: "Elden Ring",
    unofficial: "Harpy Song",
    tags: ["Event"]
  },
  {
    id: 267,
    name: "Morgott, the Omen King",
    help: "",
    game: "Elden Ring",
    unofficial: "Morgott, the Omen King",
    tags: ["Battle"]
  },
  {
    id: 268,
    name: "Bloody Fingers",
    help: "",
    game: "Elden Ring",
    unofficial: "Bloody Fingers",
    tags: ["Battle"]
  },
  {
    id: 269,
    name: "Mohg, Lord of Blood",
    help: "",
    game: "Elden Ring",
    unofficial: "Mohg, Lord of Blood",
    tags: ["Battle"]
  },
  {
    id: 270,
    name: "Godrick the Grafted",
    help: "",
    game: "Elden Ring",
    unofficial: "Godrick the Grafted",
    tags: ["Battle"]
  },
  {
    id: 271,
    name: "Malenia, Blade of Miquella",
    help: "",
    game: "Elden Ring",
    unofficial: "Malenia, Blade of Miquella",
    tags: ["Battle"]
  },
  {
    id: 272,
    name: "Song of Honor",
    help: "",
    game: "Elden Ring",
    unofficial: "Song of Honour",
    tags: ["Event"]
  },
  {
    id: 273,
    name: "Starscourge Radahn",
    help: "",
    game: "Elden Ring",
    unofficial: "Starscourge Radahn",
    tags: ["Battle"]
  },
  {
    id: 274,
    name: "Recusants",
    help: "",
    game: "Elden Ring",
    unofficial: "Recusants",
    tags: ["Battle"]
  },
  {
    id: 275,
    name: "God-Devouring Serpent",
    help: "",
    game: "Elden Ring",
    unofficial: "Rykard, Lord of Blasphemy",
    tags: ["Battle"]
  },
  {
    id: 276,
    name: "Rennala, Queen of the Full Moon",
    help: "",
    game: "Elden Ring",
    unofficial: "Rennala, Queen of the Full Moon",
    tags: ["Battle"]
  },
  {
    id: 277,
    name: "Fire Giant",
    help: "",
    game: "Elden Ring",
    unofficial: "Fire Giant",
    tags: ["Battle"]
  },
  {
    id: 278,
    name: "Beast Clergyman",
    help: "",
    game: "Elden Ring",
    unofficial: "Maliketh, the Black Blade",
    tags: ["Battle"]
  },
  {
    id: 279,
    name: "Dragonlord Placidusax",
    help: "",
    game: "Elden Ring",
    unofficial: "Dragonlord Placidusax",
    tags: ["Battle"]
  },
  {
    id: 280,
    name: "Godfrey, First Elden Lord",
    help: "",
    game: "Elden Ring",
    unofficial: "Hoarah Loux",
    tags: ["Battle"]
  },
  {
    id: 281,
    name: "The Final Battle",
    help: "",
    game: "Elden Ring",
    unofficial: "Radagon / Elden Beast",
    tags: ["Battle"]
  },
  {
    id: 282,
    name: "Ending",
    help: "",
    game: "Elden Ring",
    unofficial: "Ending",
    tags: ["Event"]
  },

  //// Elden Ring - Shadow of the Erdtree
  // https://musicbrainz.org/release/ecb891e0-f867-4ae3-8bb7-bf2416561e6e/disc/1
  {
    id: 283,
    name: "Gravesite Plain",
    help: "",
    game: "Elden Ring",
    unofficial: "Gravesite Plain",
    tags: ["Dungeon"]
  },
  {
    id: 284,
    name: "Gravesite Plain at Night",
    help: "",
    game: "Elden Ring",
    unofficial: "Gravesite Plain at Night",
    tags: ["Dungeon"]
  },
  {
    id: 285,
    name: "Belurat, Tower Settlement",
    help: "",
    game: "Elden Ring",
    unofficial: "Belurat, Tower Settlement",
    tags: ["Dungeon"]
  },
  {
    id: 286,
    name: "Ruined Forge",
    help: "",
    game: "Elden Ring",
    unofficial: "Ruined Forge",
    tags: ["Dungeon"]
  },
  {
    id: 287,
    name: "Gaol",
    help: "",
    game: "Elden Ring",
    unofficial: "Gaol",
    tags: ["Dungeon"]
  },
  {
    id: 288,
    name: "Catacombs of the Shadow Realm",
    help: "",
    game: "Elden Ring",
    unofficial: "Catacombs of the Shadow Realm",
    tags: ["Dungeon"]
  },
  {
    id: 289,
    name: "Castle Ensis",
    help: "",
    game: "Elden Ring",
    unofficial: "Castle Ensis",
    tags: ["Dungeon"]
  },
  {
    id: 290,
    name: "Scadu Altus",
    help: "",
    game: "Elden Ring",
    unofficial: "Scadu Altus",
    tags: ["Dungeon"]
  },
  {
    id: 291,
    name: "Scadu Altus at Night",
    help: "",
    game: "Elden Ring",
    unofficial: "Scadu Altus at Night",
    tags: ["Dungeon"]
  },
  {
    id: 292,
    name: "Shadow Keep",
    help: "",
    game: "Elden Ring",
    unofficial: "Shadow Keep",
    tags: ["Dungeon"]
  },
  {
    id: 293,
    name: "The Fringe",
    help: "",
    game: "Elden Ring",
    unofficial: "The Fringe",
    tags: ["Dungeon"]
  },
  {
    id: 294,
    name: "Stone Coffin Fissure",
    help: "",
    game: "Elden Ring",
    unofficial: "Stone Coffin Fissure",
    tags: ["Dungeon"]
  },
  {
    id: 295,
    name: "Finger Ruins",
    help: "",
    game: "Elden Ring",
    unofficial: "Finger Ruins",
    tags: ["Dungeon"]
  },
  {
    id: 296,
    name: "Abyssal Woods",
    help: "",
    game: "Elden Ring",
    unofficial: "Abyssal Woods",
    tags: ["Dungeon"]
  },
  {
    id: 297,
    name: "Midra's Manse",
    help: "",
    game: "Elden Ring",
    unofficial: "Midra's Manse",
    tags: ["Dungeon"]
  },
  {
    id: 298,
    name: "Jagged Peak",
    help: "",
    game: "Elden Ring",
    unofficial: "Jagged Peak",
    tags: ["Dungeon"]
  },
  {
    id: 299,
    name: "Ancient Ruins of Rauh",
    help: "",
    game: "Elden Ring",
    unofficial: "Ancient Ruins of Rauh",
    tags: ["Dungeon"]
  },
  {
    id: 300,
    name: "Ancient Ruins of Rauh at Night",
    help: "",
    game: "Elden Ring",
    unofficial: "Ancient Ruins of Rauh at Night",
    tags: ["Dungeon"]
  },
  {
    id: 301,
    name: "Enir-Ilim",
    help: "",
    game: "Elden Ring",
    unofficial: "Enir-Ilim",
    tags: ["Dungeon"]
  },
  {
    id: 302,
    name: "Shaman Village",
    help: "",
    game: "Elden Ring",
    unofficial: "Shamaness Village",
    tags: ["Dungeon"]
  },
  {
    id: 303,
    name: "Dangerous Captive",
    help: "",
    game: "Elden Ring",
    unofficial: "Dangerous Captive",
    tags: ["Battle"]
  },
  {
    id: 304,
    name: "Death Knight",
    help: "",
    game: "Elden Ring",
    unofficial: "Death Knight",
    tags: ["Battle"]
  },
  {
    id: 305,
    name: "Elder Inquisitor",
    help: "",
    game: "Elden Ring",
    unofficial: "Jori, Elder Inquisitor",
    tags: ["Battle"]
  },
  {
    id: 306,
    name: "Divine Beast Dancing Lion",
    help: "",
    game: "Elden Ring",
    unofficial: "Divine Beast Dancing Lion",
    tags: ["Battle"]
  },
  {
    id: 307,
    name: "The Twin Moon Knight",
    help: "",
    game: "Elden Ring",
    unofficial: "Rellana, Twin Moon Knight",
    tags: ["Battle"]
  },
  {
    id: 308,
    name: "The Scadutree Avatar",
    help: "",
    game: "Elden Ring",
    unofficial: "Scadutree Avatar",
    tags: ["Battle"]
  },
  {
    id: 309,
    name: "The Putrescent Knight",
    help: "",
    game: "Elden Ring",
    unofficial: "Putrescent Knight",
    tags: ["Battle"]
  },
  {
    id: 310,
    name: "The Saint of the Bud",
    help: "",
    game: "Elden Ring",
    unofficial: "Romina, Saint of the Bud",
    tags: ["Battle"]
  },
  {
    id: 311,
    name: "The Enchantment Breaks",
    help: "",
    game: "Elden Ring",
    unofficial: "The Enchantment Breaks",
    tags: ["Event"]
  },
  {
    id: 312,
    name: "Those United in Common Cause",
    help: "",
    game: "Elden Ring",
    unofficial: "Needle Knight Leda and Allies",
    tags: ["Battle"]
  },
  {
    id: 313,
    name: "The Lord of Frenzied Flame",
    help: "",
    game: "Elden Ring",
    unofficial: "Midra, Lord of Frenzied Flame",
    tags: ["Battle"]
  },
  {
    id: 314,
    name: "Bayle the Dread",
    help: "",
    game: "Elden Ring",
    unofficial: "Bayle the Dread",
    tags: ["Battle"]
  },
  {
    id: 315,
    name: "The Mother of Fingers",
    help: "",
    game: "Elden Ring",
    unofficial: "Metyr, Mother of Fingers",
    tags: ["Battle"]
  },
  {
    id: 316,
    name: "Messmer, the Impaler",
    help: "",
    game: "Elden Ring",
    unofficial: "Messmer the Impaler",
    tags: ["Battle"]
  },
  {
    id: 317,
    name: "The Promised Consort",
    help: "",
    game: "Elden Ring",
    unofficial: "Promised Consort Radahn",
    tags: ["Battle"]
  },
  {
    id: 318,
    name: "St. Trina",
    help: "",
    game: "Elden Ring",
    unofficial: "Saint Trina",
    tags: ["Event"]
  }
];
