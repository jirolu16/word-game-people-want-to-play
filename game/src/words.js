// The word list: 120 words in 6 themes, 20 each, with one short clue per word.
// Every word is 4 to 8 letters, common English, no proper names, no duplicates.
// The clue is the only hint the player gets, so each clue names the thing plainly.
export const CATEGORIES = ['ANIMALS', 'FOOD', 'SKY & SPACE', 'AROUND THE HOUSE', 'NATURE', 'PLAY & MUSIC'];

export const WORDS = [
  // ANIMALS
  { word: 'TIGER', clue: 'A striped big cat', theme: 'ANIMALS' },
  { word: 'PANDA', clue: 'A black-and-white bamboo eater', theme: 'ANIMALS' },
  { word: 'EAGLE', clue: 'A sharp-eyed bird of prey', theme: 'ANIMALS' },
  { word: 'WHALE', clue: 'The biggest animal in the sea', theme: 'ANIMALS' },
  { word: 'SHARK', clue: 'A sea hunter with rows of teeth', theme: 'ANIMALS' },
  { word: 'ZEBRA', clue: 'A horse in black-and-white stripes', theme: 'ANIMALS' },
  { word: 'MONKEY', clue: 'A tree-swinging, banana-loving animal', theme: 'ANIMALS' },
  { word: 'RABBIT', clue: 'A long-eared hopper that loves carrots', theme: 'ANIMALS' },
  { word: 'TURTLE', clue: 'A slow walker with a shell on its back', theme: 'ANIMALS' },
  { word: 'FALCON', clue: 'The fastest bird in a dive', theme: 'ANIMALS' },
  { word: 'OTTER', clue: 'A playful river swimmer', theme: 'ANIMALS' },
  { word: 'BEAVER', clue: 'A dam-building rodent with flat teeth', theme: 'ANIMALS' },
  { word: 'COYOTE', clue: 'A wild desert dog that howls', theme: 'ANIMALS' },
  { word: 'DONKEY', clue: 'A stubborn farm animal that brays', theme: 'ANIMALS' },
  { word: 'GECKO', clue: 'A small lizard that climbs walls', theme: 'ANIMALS' },
  { word: 'JAGUAR', clue: 'A spotted big cat of the jungle', theme: 'ANIMALS' },
  { word: 'KOALA', clue: 'A sleepy eucalyptus-climbing marsupial', theme: 'ANIMALS' },
  { word: 'LLAMA', clue: 'A woolly Andean pack animal', theme: 'ANIMALS' },
  { word: 'MOUSE', clue: 'A tiny squeaking rodent', theme: 'ANIMALS' },
  { word: 'SNAKE', clue: 'A legless reptile that slithers', theme: 'ANIMALS' },
  // FOOD
  { word: 'PIZZA', clue: 'Cheesy flatbread with toppings', theme: 'FOOD' },
  { word: 'APPLE', clue: 'A red or green orchard fruit', theme: 'FOOD' },
  { word: 'BREAD', clue: 'Baked dough, sliced for sandwiches', theme: 'FOOD' },
  { word: 'CHEESE', clue: 'Aged milk, grated on pasta', theme: 'FOOD' },
  { word: 'HONEY', clue: 'Sweet gold made by bees', theme: 'FOOD' },
  { word: 'MANGO', clue: 'A sweet golden tropical fruit', theme: 'FOOD' },
  { word: 'PASTA', clue: 'Noodles served with sauce', theme: 'FOOD' },
  { word: 'SALAD', clue: 'A bowl of raw greens', theme: 'FOOD' },
  { word: 'GRAPE', clue: 'A small fruit that grows in bunches', theme: 'FOOD' },
  { word: 'LEMON', clue: 'A sour yellow citrus fruit', theme: 'FOOD' },
  { word: 'MELON', clue: 'A big juicy summer fruit', theme: 'FOOD' },
  { word: 'ONION', clue: 'A bulb that makes eyes water', theme: 'FOOD' },
  { word: 'PEACH', clue: 'A soft fuzzy stone fruit', theme: 'FOOD' },
  { word: 'POTATO', clue: 'A starchy tuber, fried as chips', theme: 'FOOD' },
  { word: 'CARROT', clue: 'An orange root rabbits love', theme: 'FOOD' },
  { word: 'BUTTER', clue: 'Creamy spread for toast', theme: 'FOOD' },
  { word: 'COOKIE', clue: 'A small sweet baked treat', theme: 'FOOD' },
  { word: 'BANANA', clue: 'A yellow fruit monkeys love', theme: 'FOOD' },
  { word: 'ORANGE', clue: 'A round citrus fruit and a colour', theme: 'FOOD' },
  { word: 'SOUP', clue: 'A hot bowl of broth', theme: 'FOOD' },
  // SKY & SPACE
  { word: 'MOON', clue: 'Earth’s night-time companion', theme: 'SKY & SPACE' },
  { word: 'STAR', clue: 'A distant sun that twinkles', theme: 'SKY & SPACE' },
  { word: 'COMET', clue: 'An icy traveller with a glowing tail', theme: 'SKY & SPACE' },
  { word: 'PLANET', clue: 'A world that orbits a star', theme: 'SKY & SPACE' },
  { word: 'ROCKET', clue: 'A machine that blasts into space', theme: 'SKY & SPACE' },
  { word: 'GALAXY', clue: 'A giant swirl of billions of stars', theme: 'SKY & SPACE' },
  { word: 'COSMOS', clue: 'Another name for the universe', theme: 'SKY & SPACE' },
  { word: 'METEOR', clue: 'A shooting star burning in the sky', theme: 'SKY & SPACE' },
  { word: 'SATURN', clue: 'The ringed planet', theme: 'SKY & SPACE' },
  { word: 'VENUS', clue: 'The hottest planet, morning star', theme: 'SKY & SPACE' },
  { word: 'JUPITER', clue: 'The biggest planet in our solar system', theme: 'SKY & SPACE' },
  { word: 'NEBULA', clue: 'A glowing cloud where stars are born', theme: 'SKY & SPACE' },
  { word: 'ECLIPSE', clue: 'When the Moon hides the Sun', theme: 'SKY & SPACE' },
  { word: 'AURORA', clue: 'Dancing lights over the poles', theme: 'SKY & SPACE' },
  { word: 'CLOUD', clue: 'A floating puff of water vapour', theme: 'SKY & SPACE' },
  { word: 'STORM', clue: 'Wild weather with thunder and rain', theme: 'SKY & SPACE' },
  { word: 'RAINBOW', clue: 'A colourful arc after the rain', theme: 'SKY & SPACE' },
  { word: 'THUNDER', clue: 'The loud boom after lightning', theme: 'SKY & SPACE' },
  { word: 'SUNSET', clue: 'The evening sky turning gold and red', theme: 'SKY & SPACE' },
  { word: 'MARS', clue: 'The red planet', theme: 'SKY & SPACE' },
  // AROUND THE HOUSE
  { word: 'CHAIR', clue: 'You sit on it at the table', theme: 'AROUND THE HOUSE' },
  { word: 'TABLE', clue: 'A flat top on four legs', theme: 'AROUND THE HOUSE' },
  { word: 'LAMP', clue: 'It lights a room at night', theme: 'AROUND THE HOUSE' },
  { word: 'SOFA', clue: 'A soft seat for the living room', theme: 'AROUND THE HOUSE' },
  { word: 'CLOCK', clue: 'It ticks and tells the time', theme: 'AROUND THE HOUSE' },
  { word: 'MIRROR', clue: 'It shows your reflection', theme: 'AROUND THE HOUSE' },
  { word: 'PILLOW', clue: 'A soft head-rest for sleeping', theme: 'AROUND THE HOUSE' },
  { word: 'BLANKET', clue: 'A warm cover for cold nights', theme: 'AROUND THE HOUSE' },
  { word: 'KETTLE', clue: 'It boils water for tea', theme: 'AROUND THE HOUSE' },
  { word: 'WINDOW', clue: 'Glass you look through to outside', theme: 'AROUND THE HOUSE' },
  { word: 'CURTAIN', clue: 'Cloth that covers a window', theme: 'AROUND THE HOUSE' },
  { word: 'CARPET', clue: 'A soft rug on the floor', theme: 'AROUND THE HOUSE' },
  { word: 'CANDLE', clue: 'Wax and a flame for light', theme: 'AROUND THE HOUSE' },
  { word: 'SHELF', clue: 'A board on the wall for books', theme: 'AROUND THE HOUSE' },
  { word: 'LADDER', clue: 'Rungs you climb to reach high', theme: 'AROUND THE HOUSE' },
  { word: 'TOASTER', clue: 'It browns your bread', theme: 'AROUND THE HOUSE' },
  { word: 'FRIDGE', clue: 'It keeps food cold', theme: 'AROUND THE HOUSE' },
  { word: 'BASKET', clue: 'A woven container for laundry', theme: 'AROUND THE HOUSE' },
  { word: 'SPOON', clue: 'You stir soup with it', theme: 'AROUND THE HOUSE' },
  { word: 'DOOR', clue: 'You open it to walk through', theme: 'AROUND THE HOUSE' },
  // NATURE
  { word: 'RIVER', clue: 'Flowing water on its way to the sea', theme: 'NATURE' },
  { word: 'OCEAN', clue: 'The vast salty water covering Earth', theme: 'NATURE' },
  { word: 'FOREST', clue: 'A dense land of many trees', theme: 'NATURE' },
  { word: 'DESERT', clue: 'A dry land of sand and little rain', theme: 'NATURE' },
  { word: 'ISLAND', clue: 'Land surrounded by water', theme: 'NATURE' },
  { word: 'VALLEY', clue: 'Low land between hills', theme: 'NATURE' },
  { word: 'MEADOW', clue: 'A grassy field full of flowers', theme: 'NATURE' },
  { word: 'VOLCANO', clue: 'A mountain that erupts lava', theme: 'NATURE' },
  { word: 'GLACIER', clue: 'A slow river of ice', theme: 'NATURE' },
  { word: 'JUNGLE', clue: 'A wild hot forest full of life', theme: 'NATURE' },
  { word: 'CLIFF', clue: 'A steep rock face over the sea', theme: 'NATURE' },
  { word: 'CORAL', clue: 'A reef built by tiny sea animals', theme: 'NATURE' },
  { word: 'BAMBOO', clue: 'A fast-growing hollow grass', theme: 'NATURE' },
  { word: 'CACTUS', clue: 'A spiky plant that stores water', theme: 'NATURE' },
  { word: 'PETAL', clue: 'One soft leaf of a flower', theme: 'NATURE' },
  { word: 'STONE', clue: 'A small piece of rock', theme: 'NATURE' },
  { word: 'MOUNTAIN', clue: 'A huge peak rising to the clouds', theme: 'NATURE' },
  { word: 'SPRING', clue: 'The season when flowers return', theme: 'NATURE' },
  { word: 'AUTUMN', clue: 'The season of falling leaves', theme: 'NATURE' },
  { word: 'LEAF', clue: 'A green page on a tree', theme: 'NATURE' },
  // PLAY & MUSIC
  { word: 'DANCE', clue: 'Move your body to the music', theme: 'PLAY & MUSIC' },
  { word: 'SING', clue: 'Make music with your voice', theme: 'PLAY & MUSIC' },
  { word: 'SWIM', clue: 'Move through water with arms and legs', theme: 'PLAY & MUSIC' },
  { word: 'SKATE', clue: 'Glide on wheels or on ice', theme: 'PLAY & MUSIC' },
  { word: 'CLIMB', clue: 'Go up a wall, tree or mountain', theme: 'PLAY & MUSIC' },
  { word: 'PUZZLE', clue: 'A game of pieces that fit together', theme: 'PLAY & MUSIC' },
  { word: 'GUITAR', clue: 'A six-string instrument you strum', theme: 'PLAY & MUSIC' },
  { word: 'VIOLIN', clue: 'Played with a bow under the chin', theme: 'PLAY & MUSIC' },
  { word: 'CHESS', clue: 'A board game of kings and queens', theme: 'PLAY & MUSIC' },
  { word: 'SOCCER', clue: 'A game kicked with a round ball', theme: 'PLAY & MUSIC' },
  { word: 'TENNIS', clue: 'Rackets and a ball over a net', theme: 'PLAY & MUSIC' },
  { word: 'MAGIC', clue: 'Tricks that seem impossible', theme: 'PLAY & MUSIC' },
  { word: 'STORY', clue: 'A tale you tell or read', theme: 'PLAY & MUSIC' },
  { word: 'PAINT', clue: 'Colours brushed onto canvas', theme: 'PLAY & MUSIC' },
  { word: 'RIDDLE', clue: 'A tricky question with a clever answer', theme: 'PLAY & MUSIC' },
  { word: 'CIRCUS', clue: 'Clowns, acrobats and a big top', theme: 'PLAY & MUSIC' },
  { word: 'DRUM', clue: 'You beat it to keep the rhythm', theme: 'PLAY & MUSIC' },
  { word: 'JUMP', clue: 'Leap off the ground', theme: 'PLAY & MUSIC' },
  { word: 'DRAW', clue: 'Make a picture with a pencil', theme: 'PLAY & MUSIC' },
  { word: 'FLUTE', clue: 'A wind instrument you blow across', theme: 'PLAY & MUSIC' },
];

/** The size of the list, so the game and the how-to-play screen agree. */
export const WORD_COUNT = WORDS.length;

/** A seeded shuffle of the word list, so a fixed seed always deals the same 10 rounds. */
export function shuffledWords(seed) {
  const list = WORDS.slice();
  let s = seed >>> 0;
  const next = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(next() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

/** True for the letters that drift: A E I O U fall slowly, the rest plunge. */
export function isVowel(letter) {
  return 'AEIOU'.includes(letter);
}
