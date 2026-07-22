import { Collectible, Stage } from '../models';

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  COLLECTIBLE DATA
 * ─────────────────────────────────────────────────────────────────────────
 *  Two groups:
 *   • "Classic — Super Mario Sunshine": the base-game collectibles that Eclipse
 *     keeps (120 Shines + 240 Blue Coins). Verified against Super Mario Wiki /
 *     Mario Party Legacy.
 *   • "Eclipse — New Areas": the mod's brand-new areas. Shine lists are
 *     transcribed from the Super Mario Eclipse Official Player's Guide.
 *
 *  Totals: 253 Shines / 420 Blue Coins / 673 items.
 *    • Classic: 120 Shines + 240 Blue Coins (all Blue Coins have location hints
 *      sourced from Super Mario Wiki; Corona's 10 use the Fire Shrine hints).
 *    • Eclipse: 133 new Shines — 8 Isle Delfino transit-hub Shines, 79 across
 *      the 13 new areas, and 46 across Peach's Castle's warp-painting bonus
 *      levels — plus 180 new Blue Coins with hints (from the Player's Guide).
 *
 *  Rules: every `id` is stable + unique (localStorage key).
 * ─────────────────────────────────────────────────────────────────────────
 */

const CLASSIC = 'Classic — Super Mario Sunshine';
const ECLIPSE = 'Eclipse — New Areas';

/** Generate `count` numbered Blue Coins for an area. */
function blueCoins(areaId: string, count: number, hints: Record<number, string> = {}): Collectible[]
{
  const coins: Collectible[] = [];
  for (let n = 1; n <= count; n++)
  {
    coins.push({
      id: `${areaId}-bc-${n}`,
      type: 'blue-coin',
      name: `Blue Coin #${n}`,
      hint: hints[n],
    });
  }
  return coins;
}

/** Turn a list of shine names into Collectibles with `${areaId}-shine-N` ids. */
function shines(areaId: string, names: string[]): Collectible[]
{
  return names.map((name, i) => ({
    id: `${areaId}-shine-${i + 1}`,
    type: 'shine' as const,
    name,
  }));
}

/**
 * Numbered Blue Coins carrying a location/how-to hint each (from the Player's
 * Guide Blue Coin Hunt). The array length is the area's Blue Coin count.
 */
function blueCoinList(areaId: string, hints: string[]): Collectible[]
{
  return hints.map((hint, i) => ({
    id: `${areaId}-bc-${i + 1}`,
    type: 'blue-coin' as const,
    name: `Blue Coin #${i + 1}`,
    hint,
  }));
}

/**
 * Peach's Castle warp-painting bonus levels: [name, shineCount, floor].
 * Generates one checklist item per Shine (numbered when a level has several).
 */
function bonusLevelShines(areaId: string, levels: Array<[string, number, string]>): Collectible[]
{
  const out: Collectible[] = [];
  let n = 1;
  for (const [level, count, floor] of levels)
  {
    for (let k = 1; k <= count; k++)
    {
      out.push({
        id: `${areaId}-shine-${n}`,
        type: 'shine',
        name: count === 1 ? level : `${level} #${k}`,
        hint: `Peach's Castle (${floor}) — enter this level's warp painting.`,
      });
      n++;
    }
  }
  return out;
}

/** The 16 "found" Shines in Delfino Plaza (the 24 Blue-Coin exchanges are separate). */
function delfinoFoundShines(): Collectible[]
{
  const found: Array<[string, string]> = [
    ['Outline in the Sand', 'Spray the sand to reveal and complete a Shine outline. Note: does not appear until you have entered Bianco Hills and earned a Shine there (some other Plaza Shines unlock the same way).'],
    ['Crate Minigame #1', 'Smash ten wooden crates within 30 seconds.'],
    ['Crate Minigame #2', 'Destroy ten stacked crates in 30 seconds.'],
    ['Chuckster', 'Stand between the Pianta and the broken window and pay a coin to be tossed through.'],
    ['Golden Bird', 'Spray the circling golden bird on the nearby island.'],
    ['Turbo Dash Smash', 'Turbo Nozzle through the double doors at the west bell tower.'],
    ['Lighthouse Smash', 'Rocket up the lighthouse, stand on the flame symbol and ground pound.'],
    ['West Bell Tower', 'Rocket up, spray the bell, then through the manhole to the Shine.'],
    ['East Bell Tower', 'Rocket up and clean the bell, then blast up twice to reach it.'],
    ['Shine Gate', 'Rocket to the large gate and clean the spinning Shine.'],
    ['Super Slide', 'Secret level via the green warp pipe on a far island.'],
    ['Pachinko Game', 'Enter the pachinko level and collect its eight red coins.'],
    ['Lily Pad Ride', 'Ride a lily pad downstream on Yoshi, grabbing eight red coins.'],
    ['Turbo Track', 'Dash with the Turbo Nozzle across the platforms to the end.'],
    ['Red Coin Field', 'Rocket to the palm-tree pipe and collect eight red coins in the grass.'],
    ['100-Coin Shine (Delfino Plaza)', 'Collect 100 coins around the plaza without dying or entering a level.'],
  ];
  return found.map(([name, hint], i) => ({
    id: `delfino-plaza-shine-${i + 1}`,
    type: 'shine' as const,
    name,
    hint,
  }));
}

/** The 24 Shines exchanged for 10 Blue Coins each at the Delfino Plaza boathouse. */
function exchangeShines(): Collectible[]
{
  const list: Collectible[] = [];
  for (let n = 1; n <= 24; n++)
  {
    list.push({
      id: `delfino-plaza-exchange-${n}`,
      type: 'shine',
      name: `Blue Coin Exchange Shine #${n}`,
      hint: 'Trade 10 Blue Coins at the Delfino Plaza boathouse.',
    });
  }
  return list;
}

export const STAGES: Stage[] = [
  // ─────────────────────────────────  CLASSIC  ─────────────────────────────
  {
    id: 'delfino-airstrip',
    name: 'Delfino Airstrip',
    icon: 'airplane-fill',
    group: CLASSIC,
    collectibles: [
      {
        id: 'delfino-airstrip-shine-1',
        type: 'shine',
        name: 'Delfino Airstrip Dilemma',
        hint: 'Defeat the Proto Piranha by spraying water into its mouth three times.',
      },
      {
        id: 'delfino-airstrip-shine-2',
        type: 'shine',
        name: 'Red Coins of the Airstrip',
        hint: 'Rocket-blast through the eight red coins within two minutes.',
      },
      ...blueCoins('delfino-airstrip', 1, { 1: 'Frozen in a block of ice at the Delfino Airstrip — spray it to melt the ice.' }),
    ],
  },
  {
    id: 'delfino-plaza',
    name: 'Delfino Plaza',
    icon: 'geo-alt-fill',
    group: CLASSIC,
    collectibles: [
      ...delfinoFoundShines(),
      ...exchangeShines(),
      ...blueCoinList('delfino-plaza', [
        'Spray the red M graffiti near the Cannon to Pinna Park',
        'Spray the red M graffiti behind a box near the Boathouse',
        'Spray the red M graffiti in front of the Shine Gate',
        'Turbo Nozzle into the wooden gate at a northeastern pillar',
        'In the sewers',
        'In the sewers',
        'In the sewers',
        'Spray a blue bird to obtain it',
        'Spray another blue bird to obtain it',
        "Put three banana bunches into a Pianta's basket",
        "Put three pineapples into a Pianta's basket",
        "Put three coconuts into a Pianta's basket",
        "Put three durians into a Pianta's basket",
        'In the southeastern belltower, accessed from a hole behind the tower',
        'Spray one of the paired red X graffiti (Grand Pianta Statue / southwestern belltower)',
        'Spray the other paired red X graffiti (Grand Pianta Statue / southwestern belltower)',
        'Spray a blue Pianta with flaming mushrooms on his back',
        'Spray the Orange Juice Generator near the Cannon to Pinna Park with juice',
        'Spray the Orange Juice Generator on the police station tower with juice',
      ]),
    ],
  },
  {
    id: 'bianco-hills',
    name: 'Bianco Hills',
    icon: 'flower1',
    group: CLASSIC,
    collectibles: [
      ...shines('bianco-hills', [
        'Road to the Big Windmill',
        'Down with Petey Piranha!',
        'The Hillside Cave Secret',
        'Red Coins of Windmill Village',
        'Petey Piranha Strikes Back',
        'The Secret of the Dirty Lake',
        'Shadow Mario on the Loose',
        'The Red Coins of the Lake',
        'Red Coins of the Hillside Cave',
        'Red Coins of the Dirty Lake',
        '100-Coin Shine',
      ]),
      ...blueCoinList('bianco-hills', [
        'Underwater in the river — from the start, head over the hill down to the river, then follow it all the way to the right side and dive in',
        'Clean the graffiti on the wall next to the river',
        "Clean the graffiti on the Pianta lady's house",
        "Inside a tower above the Pianta lady's house",
        'On a house balcony by the river, revealed after spraying water (left alcove in Ep. 1/3/4/5, right alcove in Ep. 2/6/7/8)',
        'Clean the graffiti above a wall by the waterwheel',
        'On a platform with a sail, south of the waterwheel',
        'Clean the red X graffiti in a pit by the waterwheel (paired — the coin appears next to it)',
        'Clean the matching red X graffiti on the wall on the other side of the waterwheel (appears by the first X)',
        'Spray a mini-windmill with FLUDD',
        'Underwater to the right side of the Big Windmill',
        'Spray the graffiti on the path up the windmill',
        'Spray a platform near the top of the windmill',
        'Clean off the tourist Pianta in the village (his spot changes each episode)',
        'Defeat the Pokey at the top of the windmill',
        'Floating high in town — a bright-red female chuckster wearing glasses throws you up to it (Ep. 6-8)',
        'On the grate below the bridge (Ep. 4-8)',
        'Defeat a Pokey on a platform by the wall of the lake (Ep. 4-8)',
        'On a high ledge in town — reachable only with the Rocket Nozzle, or by hovering from a Pianta house (Ep. 3-8)',
        'Spray a Pianta on a ledge in the village (Ep. 5-8)',
        'On a cliff by where Petey Piranha flies around (Ep. 5-8)',
        'Spray the platform where Petey Piranha sleeps in Episode 5; cross the gap using the clouds (Ep. 6-8)',
        'On the highest small windmill outside the town (Ep. 3-8)',
        'Underwater in the lake (Ep. 7-8)',
        'Spray the red O graffiti on a Pianta house in the village (paired — the coin appears next to it; Ep. 7-8)',
        'Spray the matching red O graffiti on a village building (appears by the first O; Ep. 7-8)',
        'Spray a blue bird high above the village (Ep. 6-8)',
        'Spray one of the trees in the Big Windmill area (Ep. 3-8)',
        'Eat a blue butterfly with Yoshi (Ep. 8 only)',
        'Eat the bees inside a beehive with Yoshi (Ep. 8 only)',
      ]),
    ],
  },
  {
    id: 'ricco-harbor',
    name: 'Ricco Harbor',
    icon: 'water',
    group: CLASSIC,
    collectibles: [
      ...shines('ricco-harbor', [
        'Gooper Blooper Breaks Out',
        'Blooper Surfing Safari',
        'The Caged Shine Sprite',
        'The Secret of Ricco Tower',
        'Gooper Blooper Returns',
        'Red Coins on the Water',
        'Shadow Mario Revisited',
        "Yoshi's Fruit Adventure",
        'Red Coins in Ricco Tower',
        'Blooper-Surfing Sequel',
        '100-Coin Shine',
      ]),
      ...blueCoinList('ricco-harbor', [
        'Spray the graffiti on the ship floor under the goop right in front of the start (Ep. 1 only)',
        'Spray the graffiti on the ground near the base of Ricco Tower (Ep. 1 only)',
        "Spray the graffiti on the left side of the ship's hull",
        'Fully raise the yellow submarine by spraying the fan above it until it surfaces (Ep. 1 only)',
        "Floating above the water at the harbor's edge — reach it with a Blooper Racer jump, or the Turbo/Rocket Nozzle",
        'Floating just above the water on the way to the secret surfing course (Ep. 2 only)',
        'Spray the graffiti on the rooftop of a warehouse behind the start',
        'Spray the graffiti on the wall of that warehouse',
        'Defeat the Klamber clinging to the wall of the ship in front of the start (Ep. 3-8)',
        'Defeat the Klamber on the cage ceiling inside that front ship (Ep. 3-8)',
        'On a narrow platform next to Ricco Tower',
        'Floating above the fountain in the town area',
        'Eat the blue butterflies in the town center with Yoshi (Ep. 8 only)',
        'Spray the graffiti on the front of a green house in the town area',
        'On the dead-end platform of the catwalk above the town area',
        'On the dead-end platform of the catwalk to the right of the starting ship',
        'Defeat the Klamber on the wall near Ricco Tower (eat it with Yoshi, or spray it and slide in; Ep. 3-8)',
        'Spray the graffiti on the rooftop of a house in the town area',
        'Hidden inside a crate to the left of Ricco Tower',
        'Hidden underwater, beneath a red platform above the water',
        'Spray the red X graffiti on Ricco Tower (one of a paired set — clean both matching X marks)',
        'Spray the matching red X graffiti on a town house (the pair to the Ricco Tower X)',
        'Spray the hidden blue marking on the wall next to Ricco Tower',
        'Defeat the single Blooper inside the large yellow cage (Ep. 4-8)',
        'On a wall off the edge of the low part of the catwalk',
        'Floating high above the top of Ricco Tower — reach it with the Rocket Nozzle (Ep. 3-8)',
        'Spray the graffiti on a wall ledge on the far side of the blue platforms (used in Ep. 8)',
        'Spray the graffiti on a blue platform floating high above the water',
        'Spray Yoshi Juice between the two fish baskets in the town center (Ep. 6-8)',
        'On top of the moving crane to the right of the ship',
      ]),
    ],
  },
  {
    id: 'gelato-beach',
    name: 'Gelato Beach',
    icon: 'sun',
    group: CLASSIC,
    collectibles: [
      ...shines('gelato-beach', [
        'Dune Bud Sand Castle Secret',
        'Mirror Madness! Tilt, Slam, Bam!',
        'Wiggler Ahoy! Full Steam Ahead!',
        'The Sand Bird is Born',
        "Il Piantissimo's Sand Sprint",
        'Red Coins in the Coral Reef',
        "It's Shadow Mario! After Him!",
        'The Watermelon Festival',
        'Red Coins in the Sand Castle',
        'Sandy Shine Sprite',
        '100-Coin Shine',
      ]),
      ...blueCoinList('gelato-beach', [
        'Spray the hidden brown marking on the beach near the Sand Cabana (all episodes except 3)',
        'Spray the hidden brown marking on the beach, about halfway between the Sand Cabana and the peninsula (all except Ep. 3)',
        'Spray the hidden brown marking on the beach near the Surf Cabana (all except Ep. 3)',
        'Spray the hidden brown marking out on the peninsula (Ep. 2, 4-8)',
        'Spray and then jump on the single red Cataquack on the beach (Ep. 1, 2, 4)',
        'Spray the red triangle graffiti (one of a matching pair on opposite walls of the beach)',
        'Spray the matching red triangle graffiti on the opposite side of the beach',
        'On the center of the ceiling inside the Sand Cabana',
        'On the pathway of the water-powered swing, on the island off the shore',
        'On the big palm tree that supports the swing on the island',
        'Underwater, far off the shore of the island (all except Ep. 5)',
        'Underwater, between the island and the coral reef (all except Ep. 5)',
        'Follow the school of fish near Blue Coin #12 (all except Ep. 5)',
        'Follow the school of fish near the coral reef (all except Ep. 5)',
        'Underneath the pier behind the Surf Cabana',
        'Spray the graffiti on the small cliff next to the Sand Cabana',
        'Between two walls up the hill on the Surf Cabana side — drop onto it from the tightrope area',
        'On a cloud in the Sand Bird area (Ep. 4)',
        'On a higher cloud in the Sand Bird area (Ep. 4)',
        'On an even higher cloud in the Sand Bird area (Ep. 4)',
        'On a cloud near the top of the Sand Bird area (Ep. 4)',
        'Under a Dune Bud covered by an Orange Juice Generator next to the Sand Cabana — spray the goop with Yoshi, then spray the Dune Bud (Ep. 6, Yoshi)',
        'Spray the blue bird perched on a tightrope in the cliff area above the beach',
        'Spray the other blue bird on a tightrope in the cliff area',
        'Floating high above a hut next to the Shine Tower — Rocket Nozzle required',
        'On top of a pole connected to a tightrope on the Sand Cabana side of the cliff area',
        'Floating above the highest tightrope on the Surf Cabana side',
        'Drop any fruit into the juicer on the roof of the Surf Cabana',
        'Spray the beehive under the hut next to the Shine Tower with Yoshi and eat all the bees (Ep. 6, Yoshi)',
        'Defeat the single blue Cataquack sleeping on the tree next to the Shine Tower (Ep. 5-8)',
      ]),
    ],
  },
  {
    id: 'pinna-park',
    name: 'Pinna Park',
    icon: 'stars',
    group: CLASSIC,
    collectibles: [
      ...shines('pinna-park', [
        'Mecha-Bowser Appears!',
        "The Beach Cannon's Secret",
        'Red Coins of the Pirate Ships',
        'The Wilted Sunflowers',
        'The Runaway Ferris Wheel',
        "The Yoshi-Go-Round's Secret",
        'Shadow Mario in the Park',
        'Roller Coaster Balloons',
        'Red Coins in the Cannon',
        'Red Coins in the Yoshi-Go-Round',
        '100-Coin Shine',
      ]),
      ...blueCoinList('pinna-park', [
        'Spray the hidden blue marking on the beach',
        'Spray the second hidden blue marking on the beach',
        'Eat the blue butterfly near the Sunflower Kids with Yoshi',
        'Eat the second blue butterfly near the Sunflower Kids with Yoshi',
        'Hidden inside the green clam on the Clam Cups ride — spray the clam to open it',
        'Spray the red M graffiti on the orange wall next to the Pirate Ships',
        'Hidden inside the cage under the staircase up to the Pirate Ships',
        'Spray the red X graffiti on the Pianta-shaped tree (one of a paired set — clean both matching X marks)',
        'Spray the matching red X graffiti on the white wall next to the Pirate Ships',
        'Spray the blue bird perched near the path to the Roller Coaster',
        'Spray the red O graffiti on a platform at the Ferris Wheel (one of a paired set — clean both matching O marks)',
        'Spray the matching red O graffiti on the other Ferris Wheel platform',
        'Spray the blue bird flying near the Yoshi-Go-Round',
        'Spray the graffiti on a small sand platform next to the pool, outside the park',
        'Defeat the Dango under the wooden bridge to the Roller Coaster',
        'Spray the graffiti high on the side wall of the section behind the Ferris Wheel',
        'Hidden inside a green metal-screen cage above the Pirate Ships',
        'Spray the red triangle graffiti on a wall next to the Pirate Ships (one of a paired set — the other is up the Ferris Wheel path)',
        'Spray the matching red triangle graffiti on a dead-end wall on the path up the Ferris Wheel',
        'On top of a green steel arch above the Pirate Ships',
        'Floating high above where the first Pirate Ship swings — from the top of the metal-screen platform, jump on the ship during its 360° turn',
        'On a wooden platform above the green cage from Blue Coin #17 — reach it right after the jump for #20',
        'On a grassy platform behind the Roller Coaster entrance',
        'Destroy an overturned basket on the beach with a Bullet Bill (1 of 6)',
        'Destroy an overturned basket on the beach with a Bullet Bill (2 of 6)',
        'Destroy an overturned basket on the beach with a Bullet Bill (3 of 6)',
        'Destroy an overturned basket on the beach with a Bullet Bill (4 of 6)',
        'Destroy an overturned basket on the beach with a Bullet Bill (5 of 6)',
        'Destroy an overturned basket on the beach with a Bullet Bill (6 of 6)',
        'Eat a blue butterfly under the palm tree on the sand platform by the pool with Yoshi',
      ]),
    ],
  },
  {
    id: 'sirena-beach',
    name: 'Sirena Beach',
    icon: 'moon-stars',
    group: CLASSIC,
    collectibles: [
      ...shines('sirena-beach', [
        'The Manta Storm',
        "The Hotel Lobby's Secret",
        'Mysterious Hotel Delfino',
        'The Secret of Casino Delfino',
        'King Boo Down Below',
        'Scrubbing Sirena Beach',
        'Shadow Mario Checks In',
        'Red Coins in the Hotel',
        "Red Coins in Boo's Big Mouth",
        'Red Coin Winnings in the Casino',
        '100-Coin Shine',
      ]),
      ...blueCoinList('sirena-beach', [
        'Spray the second torch in front of the hotel (Ep. 2-8)',
        'On top of a platform behind the hotel (Ep. 2-8)',
        'Spray the flower bed behind the hotel (Ep. 2-8)',
        'Spray the graffiti on a wall in front of a staircase by the hotel (Ep. 7-8)',
        'Spray the small fish fresco between the two pools (Ep. 2-8)',
        'Off the shore of the beach, behind a wall (all episodes)',
        'Reward for saving a Noki trapped in electric goop (Ep. 1, 6)',
        'Reward for saving a second Noki from electric goop (Ep. 1, 6)',
        'Reward for saving a Noki from electric goop (Ep. 6)',
        'Reward for saving another Noki from electric goop (Ep. 6)',
        'Underneath the hut in front of the hotel (Ep. 2-8)',
        'Spray the graffiti above the casino door, seen from the inside (Ep. 5)',
        'Spray the torch on the right side of the casino (Ep. 4-5)',
        'Ground-pound the slot machines on the left side, facing the slots (Ep. 4-5)',
        'Spray the graffiti on the third floor (Ep. 7-8)',
        'Spray the red X graffiti — one of a paired set split across the third and second floors (Ep. 7-8)',
        'Spray the matching red X graffiti on the other of those two floors (Ep. 7-8)',
        'Spray the red triangle graffiti — one of a paired set split across the first and second floors (Ep. 7-8)',
        'Spray the matching red triangle graffiti on the other of those two floors (Ep. 7-8)',
        'Inside a crate in a corner room of the second floor (Ep. 4-5, 7-8)',
        'In the second room on the second floor (Ep. 3-5, 7-8)',
        'In the first room on the second floor (Ep. 3-5, 7-8)',
        'Spray a board in the first room of the third floor (Ep. 3-5, 7-8)',
        'In the second room of the third floor (Ep. 3-5, 7-8)',
        'At a dead end of the attic maze (Ep. 3-5, 7-8)',
        'Spray the graffiti in a large room of the attic maze (Ep. 7-8)',
        'Defeat the single Boo in the attic maze (Ep. 4-5, 7-8)',
        'Spray the ceiling light on the third floor of the hotel (Ep. 3-5, 7-8)',
        'Spray a bookcase in the third room of the third floor (Ep. 3-5, 7-8)',
        'Spray a lamp on the third floor (Ep. 2-8)',
      ]),
    ],
  },
  {
    id: 'noki-bay',
    name: 'Noki Bay',
    icon: 'droplet',
    group: CLASSIC,
    collectibles: [
      ...shines('noki-bay', [
        'Uncork the Waterfall',
        'The Boss of Tricky Ruins',
        'Red Coins in a Bottle',
        "Eely-Mouth's Dentist",
        "Il Piantissimo's Surf Swim",
        "The Shell's Secret",
        'Hold It, Shadow Mario!',
        'The Red Coin Fish',
        'A Golden Bird',
        'Red Coins on the Half Shell',
        '100-Coin Shine',
      ]),
      ...blueCoinList('noki-bay', [
        'Floating above the water near the starting platform (in Ep. 1, also near where the drifting boat starts)',
        'Floating above the water to the right of #1 — steer the boat with FLUDD to reach it, even in poison water',
        'Underwater at the bottom of the waterfall, at the end of a line of yellow coins, guarded by a Cheep-Cheep',
        'From the Gold Bird area, face the eight wall paintings and spray them to reveal two coins (this is one)',
        'The second coin revealed by spraying those eight wall paintings',
        'From the #4/#5 spot, drop to the larger alcove on the right and spray its wall painting',
        'From #6, drop down and to the left (facing away from the wall) to an alcove; spray the right wall painting',
        'From #7, drop to the ledge below and spray the wall painting to open a hidden area',
        'From #8, drop to the alcove with the blank wall painting on its side, spray it, then wall-jump up',
        'Across from the Gold Bird cliff — use the Rocket Nozzle to reach a hole in the cliff',
        'In another cliff hole to the right of #10 — Rocket Nozzle + spin jump (or climb the shell in Ep. 6)',
        'Spray the graffiti on the wall to the right of #11 (Ep. 2-8)',
        'Above the platform that launches you to the Gold Bird cliff — spray the wall paintings (Rocket or Hover Nozzle)',
        'Drop down the Gold Bird cliff to its highest ledge and spray the wall painting',
        'In an alcove in the first wall-maze you climb to reach Gooper Blooper (Ep. 2-8)',
        'In an alcove in the second wall-maze toward the Gooper Blooper fight (Ep. 2-8)',
        'In the Episode 2 Shine room, spray the large urns (Ep. 2-8)',
        'The second urn-revealed coin in that same room (Ep. 2-8)',
        'On a ledge to the right of the first pulley wheel — hang on and spray the wall painting at the left end',
        'Continue to the alcove at the end of that ledge and wall-jump repeatedly to the coin at the top',
        'At the top of a line of coins above the Rocket Nozzle box',
        'In a small alcove above the Rocket Nozzle box (you get knocked into the water after grabbing it)',
        'Behind the second pulley wheel, follow the ledge to its end and spray the wall painting to open a hole',
        'In the alcove below the top of the waterfall cliff, by the Turbo Nozzle box',
        'Spray the red O graffiti at the bottom of the waterfall cliff (one of a paired set; Ep. 6 only)',
        "Spray the matching red O graffiti near the Raccoon's hut (Ep. 6 only)",
        'On a pillar in the special area below the waterfall (Ep. 4, 8)',
        'On a second pillar in that area below the waterfall (Ep. 4, 8)',
        'On a third pillar in that area below the waterfall (Ep. 4, 8)',
        'On a fourth pillar in that area below the waterfall (Ep. 4, 8)',
      ]),
    ],
  },
  {
    id: 'pianta-village',
    name: 'Pianta Village',
    icon: 'tree',
    group: CLASSIC,
    collectibles: [
      ...shines('pianta-village', [
        'Chain Chomplets Unchained',
        "Il Piantissimo's Crazy Climb",
        'The Goopy Inferno',
        "Chain Chomp's Bath",
        'Secret of the Village Underside',
        'Piantas in Need',
        'Shadow Mario Runs Wild',
        'Fluff Festival Coin Hunt',
        'Red Coin Chucksters',
        'Soak the Sun',
        '100-Coin Shine',
      ]),
      ...blueCoinList('pianta-village', [
        'Spray the red M graffiti on the wall behind the starting point',
        "Spray the red M graffiti in the center of the village's underside",
        'Spray the red M graffiti on a structure wall near the village center',
        'Spray the red M graffiti on a wall near the hot spring',
        'On a tree leaf on the left side of the village entrance',
        'Hidden in tall grass on the left side of the village',
        'At the end of a stream flowing outward from the village center',
        'Under a small bridge over the central stream',
        'Spray the red triangle graffiti on the gate next to the hot spring (one of a paired set — clean both matching triangles)',
        "Spray the matching red triangle graffiti on a wall on the right side of the village",
        'On top of a tree next to the hot spring',
        "Spray water into a hollow on the central tree's side",
        'Spray the moon while standing on the golden mushroom (night episodes)',
        'Ground pound the nose of the Pianta statue near the hot spring (night episodes)',
        'Spray a sign near the village entrance (day episodes)',
        'Spray red M graffiti where FLUDD is found under the golden mushroom (Episode 3)',
        'Spray red M graffiti under goop near the golden mushroom (Episode 3)',
        "Spray the flaming Pianta on the village's right side (Episode 3)",
        'Spray and eat bees from a beehive by the entrance bridge with Yoshi (Episode 5)',
        'Spray and eat bees from a beehive behind the hot spring tree with Yoshi (Episode 5)',
        'Eat all blue butterflies on the mushroom near the fruit tree with Yoshi (Episode 5)',
        'Clean an adult Pianta and talk to them — 1 of 8 (Episode 6)',
        'Clean an adult Pianta and talk to them — 2 of 8 (Episode 6)',
        'Clean an adult Pianta and talk to them — 3 of 8 (Episode 6)',
        'Clean an adult Pianta and talk to them — 4 of 8 (Episode 6)',
        'Clean an adult Pianta and talk to them — 5 of 8 (Episode 6)',
        'Clean an adult Pianta and talk to them — 6 of 8 (Episode 6)',
        'Clean an adult Pianta and talk to them — 7 of 8 (Episode 6)',
        'Clean an adult Pianta and talk to them — 8 of 8 (Episode 6)',
        'Spray a blue bird flying near the large central tree (Episode 8)',
      ]),
    ],
  },
  {
    id: 'corona-mountain',
    name: 'Corona Mountain',
    icon: 'triangle-fill',
    group: CLASSIC,
    collectibles: [
      ...shines('corona-mountain', ['Father and Son Shine!']),
      // In Eclipse these 10 are collected in the new Fire Shrine before Delfino Plaza floods.
      ...blueCoinList('corona-mountain', [
        'Fire Shrine: atop the pillar',
        'Fire Shrine: atop the archway',
        'Fire Shrine: atop the archway',
        'Fire Shrine: atop the archway',
        'Fire Shrine: atop the archway',
        'Fire Shrine: atop the pillar',
        'Fire Shrine: atop the archway',
        'Fire Shrine: on the cloud',
        'Fire Shrine: on the cloud',
        'Fire Shrine: between two archways',
      ]),
    ],
  },

  // ─────────────────────────────────  ECLIPSE  ─────────────────────────────
  {
    id: 'isle-delfino-connections',
    name: 'Isle Delfino (Connections)',
    icon: 'signpost-split-fill',
    group: ECLIPSE,
    collectibles: [
      { id: 'idc-shine-1', type: 'shine', name: 'Delfino Daycare', hint: 'Delfino Express: talk to the child passenger through her whole long conversation.' },
      { id: 'idc-shine-2', type: 'shine', name: 'Stop Shine', hint: 'Ricco Station: spray the graffiti sign facing the train, then hover-burst to the roof.' },
      { id: 'idc-shine-3', type: 'shine', name: 'Bygone Relic', hint: 'Giovane Creek: enter the cave behind the lower waterfall; the Shine sits atop the ancient temple.' },
      { id: 'idc-shine-4', type: 'shine', name: 'Flames of Life', hint: 'Bollente Crypt: extinguish all 9 wall torches (spray the ceiling above each).' },
      { id: 'idc-shine-5', type: 'shine', name: 'Blooming Buds', hint: 'Arido Trail: spray all 8 pink flower buds (no time limit).' },
      { id: 'idc-shine-6', type: 'shine', name: 'Smashing the Sponge', hint: 'Marea Reef: ground pound the busted mushroom-shaped sponge among the central yellow sponges.' },
      { id: 'idc-shine-7', type: 'shine', name: 'Shining Pearls of the Cove', hint: 'Arcobaleno Cove: ground pound the large pearl inside the underwater clam.' },
      { id: 'idc-shine-8', type: 'shine', name: 'Lamps Off!', hint: 'Sonnolento Grove: put out the lit central lamp with FLUDD.' },
    ],
  },
  {
    id: 'erto-rock',
    name: 'Erto Rock',
    icon: 'fire',
    group: ECLIPSE,
    collectibles: [
      ...shines('erto-rock', [
        'Trading Tribulations',
        'Secret of the Shed',
        'Red Coins in the Downtown',
        'Between a Rock and a Hard Place',
        'Climbing to Erto Peak',
        'The Erto-uption',
        "Shadow Mario's Goopy Hike",
        'Playing Tag at the Peaks',
        'Secret Red Coin Switch',
        'Gold Bird',
      ]),
      ...blueCoinList('erto-rock', [
        'Hidden graffiti on the wall',
        'Climb up the tree',
        'Red M graffiti on the wall',
        'Extinguish the flaming Pianta',
        'On top of the awning',
        'Red triangle (△) graffiti — clean it and race to its matching pair',
        'Red triangle (△) graffiti — clean it and race to its matching pair',
        'Blue butterflies',
        'Blue bird',
        'Blue bird',
        'Red M graffiti on the wall of the ramp',
        'Defeat the Pokey',
        'Smash the stone',
        'Spray the flower patch',
        'Atop the station canopy',
        'Red M graffiti on the building',
        'Clean the gooped Pianta',
        'Deliver a pepper to the Pianta',
        'Red M graffiti on the building',
        'Climb up the tree',
      ]),
    ],
  },
  {
    id: 'warship-island',
    name: 'Warship Island',
    icon: 'anchor',
    group: ECLIPSE,
    collectibles: [
      ...shines('warship-island', [
        'Minefield Mayhem',
        'Cannonball Delivery',
        'Atop the Warship',
        'Red Coins of the Tower Islands',
        '(Sub) Marine Biology Secret',
        'Amphibious Aquarium Assault',
        'Shadow Mario on the Docks',
        'Locked in the Keys',
        'Secret Red Coin Switch',
        'Secret Shine Graffiti',
      ]),
      ...blueCoinList('warship-island', [
        'Under the docks',
        'Red O graffiti — clean it and race to its matching pair',
        'Red O graffiti — clean it and race to its matching pair',
        'By floating logs',
        'On top of the base',
        'Ground pound the wide nail',
        'Beehive',
        'Around the rocks below the ship',
        'Jump above the plank',
        'Atop the sails',
        'On a stone in the sea',
        'Under the rocky ramp',
        'Smash the stone',
        'Jump off the spire',
        'Swim with the fish',
        'Red M graffiti on the wall',
        'Break open a box',
        'Underwater',
        'Break open a box',
        'Spray the mop bucket',
      ]),
    ],
  },
  {
    id: 'hotel-lacrima',
    name: 'Hotel Lacrima',
    icon: 'building',
    group: ECLIPSE,
    collectibles: [
      ...shines('hotel-lacrima', [
        'Oh!! Mama-fia!',
        'Super Suite Sabotage',
        'Booty Scooting Safari',
        'Ball Toss Extravaganza',
        'Secret of the Air Vent',
        'Sculpting the Watermelons',
        'Shadow Mario Gone Rampant!',
        'Pizza Time!',
        'Secret Red Coin Switch',
        'Booty Scooting Safari Record Time',
      ]),
      ...blueCoinList('hotel-lacrima', [
        'In the water',
        'Ground pound the top of the cabana',
        'Above the hotel entrance',
        'Spray the lamp',
        'Under the scaffolding',
        'Red M graffiti on the wall',
        'Spray the flower patch',
        'Off the side of the ship',
        'Spray the ice block',
        'Behind the piano',
        'Hidden shine graffiti',
        'Spray the "Mario Kart" arcade machine',
        'Spray the stove burner',
        'Deliver a pepper to the Pianta',
        'Red X graffiti — clean it and race to its matching pair',
        'Red X graffiti — clean it and race to its matching pair',
        'On the chandelier',
        'Spray the potted tree',
        'Break open a box',
        'Below the grate',
      ]),
    ],
  },
  {
    id: 'pianta-pit',
    name: 'Pianta Pit',
    icon: 'tree-fill',
    group: ECLIPSE,
    collectibles: [
      ...shines('pianta-pit', [
        'Top of the Grand Tree',
        'Mystery Monster in the Pit',
        'Chuck, Chuck, Away!',
        'Cheep-Cheep Invasion',
        'Campfire Cleanup',
        'Demolition at the Shrooms',
      ]),
      ...blueCoinList('pianta-pit', [
        'By the Pianta Village exit',
        'In the bushes',
        'Above a blue mushroom',
        'Red M graffiti on the tree',
        'In the water',
        'Swimming with some fish',
        'Red M graffiti on the wall',
        'Above a rope at the top',
        'Behind the giant stone',
        'Red M graffiti in the cave',
        'By some glowing mushrooms',
        'Between two tents',
        'Red M graffiti on the wall',
        'In the hut',
        'In the hut',
        'In the hut',
        'Red M graffiti on the tree',
        'Red M graffiti on a tree off the bridge',
        'Red triangle (△) graffiti — clean it and race to its matching pair',
        'Red triangle (△) graffiti — clean it and race to its matching pair',
      ]),
    ],
  },
  {
    id: 'lighthouse-island',
    name: 'Lighthouse Island',
    icon: 'brightness-high',
    group: ECLIPSE,
    collectibles: [
      ...shines('lighthouse-island', [
        'A Stormy Rampage',
        'Shining Atop the Beacon',
        'Red Coins Shining in the Sun',
        'Secret of the Basement',
        'Lighthouse Minigolf',
        "Il Piantissimo's Deserted Dash",
        'Shadow Mario at the Lighthouse',
        'Coastal Blooper Circuit',
        'Gold Bird',
        'Secret Red Coin Switch',
      ]),
      ...blueCoinList('lighthouse-island', [
        'Break the box',
        'Under the bar',
        'Red M graffiti on the platform',
        'In the leaves',
        'Hidden graffiti in the sand',
        'Defeat the Pokey',
        'Hidden graffiti in the sand',
        'Blue bird',
        'Spray the yellow sponge and pink star',
        'Spray the red lantern',
        'Red M graffiti on the lighthouse',
        'Red M graffiti on the house',
        'High above the house',
        'High above the rock arch',
        'On the rock arch',
        'Inside the rock arch',
        'Underwater',
        'Underwater',
        'Swimming with blue fish',
        'Swimming with blue fish',
      ]),
    ],
  },
  {
    id: 'daisy-cruiser',
    name: 'Daisy Cruiser',
    icon: 'life-preserver',
    group: ECLIPSE,
    collectibles: [
      ...shines('daisy-cruiser', [
        'A Job for a Plumber',
        'Umbrella Parkour',
        'Kick and Run!',
        'Planes and Trains',
        'Secret Red Coin Switch',
      ]),
      ...blueCoinList('daisy-cruiser', [
        'High above the swimming pool',
        'Under the stairs',
        'On the life boat',
        'Red M graffiti under the stairs',
        'On top of the antenna',
        'Blue bird',
        'Red X graffiti — clean it and race to its matching pair',
        'Red X graffiti — clean it and race to its matching pair',
        'Red M graffiti on the containers',
        'On some piping',
      ]),
    ],
  },
  {
    id: 'marios-dream',
    name: "Mario's Dream",
    icon: 'cloud-moon',
    group: ECLIPSE,
    collectibles: [
      ...shines('marios-dream', [
        'Balloon Bursting Banzai',
        'Rolling Rainbow Rings',
        'Ethereal Elevator Escapade',
        'Moon Master Mario',
      ]),
      ...blueCoinList('marios-dream', [
        'On the broken pillar',
        'Red M graffiti on the wall',
        'On the broken pillar',
        'On the distant pink structure',
        'Red M graffiti on the broken pillar',
        'On the island',
        'Red X graffiti — clean it and race to its matching pair',
        'Red X graffiti — clean it and race to its matching pair',
        'On the distant pink structure',
        'Red M graffiti on the broken pillar',
      ]),
    ],
  },
  {
    id: 'spettro-casino',
    name: 'Spettro Casino',
    icon: 'suit-spade-fill',
    group: ECLIPSE,
    collectibles: [
      ...shines('spettro-casino', [
        'House of Cards',
        'Checkmate!',
        'Jenga Jubilee',
        'Secret of the Haunted Rook',
      ]),
      ...blueCoinList('spettro-casino', [
        'In the glass of water',
        'Inside the Sleepy Boo',
        'Atop the house of cards',
        'Atop the distant stack of chips',
        'Inside the Sleepy Boo',
        'Red M graffiti on a card',
        'Atop the green stack of chips',
        'Atop the black stack of chips',
        'Inside the Sleepy Boo',
        'Red M graffiti in the Jenga tower',
      ]),
    ],
  },
  {
    id: 'vaporwave',
    name: 'Vaporwave',
    icon: 'grid-3x3',
    group: ECLIPSE,
    collectibles: [
      ...shines('vaporwave', [
        'Nozzle Nonsense',
        'Puzzle of the Peculiar Platforms',
        'Geometric Jungle-gym',
        'Memphis Mania',
      ]),
      ...blueCoinList('vaporwave', [
        'On the ledge',
        'On top of the tree',
        'Red M graffiti on the wall',
        'Stomp the Cataquack',
        'On a block off to the side',
        'Red M graffiti on the floor',
        'In the gap between platforms',
        'Red M graffiti high on the wall',
        'Atop the Shine Sprite cage',
        'Over the gap',
      ]),
    ],
  },
  {
    id: 'lancia-fredda-peaks',
    name: 'Lancia Fredda Peaks',
    icon: 'snow',
    group: ECLIPSE,
    collectibles: [
      ...shines('lancia-fredda-peaks', [
        'Besting the Blowhards',
        'The Long Cold Climb',
        'Red Coins on the Glaciers',
        'Secret of the Ice Cave',
      ]),
      ...blueCoinList('lancia-fredda-peaks', [
        'Red M graffiti on the wall',
        'In a crack on the rock',
        'Red M graffiti behind an ice wall',
        'In a hole on the wall',
        'In a hole on the wall',
        'Red X graffiti — clean it and race to its matching pair',
        'Red X graffiti — clean it and race to its matching pair',
        'On a jagged ice piece',
        'At the tip of an icicle',
        'On a jagged ice piece',
      ]),
    ],
  },
  {
    id: 'red-lily-city',
    name: 'Red Lily City',
    icon: 'buildings',
    group: ECLIPSE,
    collectibles: [
      ...shines('red-lily-city', [
        "La Nokissia's Alleyway Acrobatics",
        'Red Coins in the Red Lilies',
        'Gone With the Wind',
        'Secret of the Elevator',
      ]),
      ...blueCoinList('red-lily-city', [
        'Red M graffiti on the wall',
        'Red triangle (△) graffiti — clean it and race to its matching pair',
        'Red triangle (△) graffiti — clean it and race to its matching pair',
        'Blue bird',
        'Red M graffiti on the rooftop',
        'Blue butterflies',
        'In the storage room',
        'In a box',
        'In the water room',
        'High above the bubble generator',
      ]),
    ],
  },
  {
    id: 'peach-beach',
    name: 'Peach Beach',
    icon: 'umbrella',
    group: ECLIPSE,
    collectibles: [
      ...shines('peach-beach', [
        'Cargo Cleanup',
        'Speedy Trials',
        'The Turbo Powered Race',
        'Secret of the Shipment Crate',
      ]),
      ...blueCoinList('peach-beach', [
        'In the box',
        'Red triangle (△) graffiti — clean it and race to its matching pair',
        'Red triangle (△) graffiti — clean it and race to its matching pair',
        'Hidden shine graffiti',
        'Red M graffiti on the pink rock',
        'Spray the isolated go kart',
        'Red X graffiti — clean it and race to its matching pair',
        'Red X graffiti — clean it and race to its matching pair',
        'Atop the Grand Pianta statue',
        'Blue butterflies',
      ]),
    ],
  },
  {
    id: 'yoshi-village',
    name: 'Yoshi Village',
    icon: 'egg',
    group: ECLIPSE,
    collectibles: [
      ...shines('yoshi-village', [
        'Fiery Fight with Fire Petey!',
        'Muncha-Buncha Klambers!',
        'Red Coins of the Yoshis',
        'Secret of the Clogged Chimney',
      ]),
      ...blueCoinList('yoshi-village', [
        'Clean the dirty Yoshi (varied locations)',
        'Under the dock',
        'Red M graffiti on the wall',
        'Above the volleyball court',
        'Above the parasol',
        'In the box',
        'On top of the cliff',
        'Red M graffiti on the cliff',
        'Red M graffiti on the floor',
        'On top of the flagpole',
      ]),
    ],
  },
  {
    id: 'peach-castle',
    name: "Peach's Castle (Bonus Levels)",
    icon: 'bank',
    group: ECLIPSE,
    collectibles: [
      ...bonusLevelShines('peach-castle', [
        ['Waterpark', 1, 'Floor 1'],
        ['Battle Fort', 1, 'Floor 1'],
        ['E3 Dolpic Town', 1, 'Floor 1'],
        ['New Plaza', 1, 'Floor 1'],
        ['Secret Aquarium', 1, 'Floor 1'],
        ['Starshine Beach', 5, 'Floor 1'],
        ['Beta Shell Secret', 2, 'Floor 1'],
        ['Old Lighthouse Island', 1, 'Floor 1'],
        ['Sunshine Isles', 1, 'Floor 1'],
        ['Beta Bianco Hills', 1, 'Floor 1'],
        ['Beta Ricco Harbor', 1, 'Floor 1'],
        ['Super Galaxy', 2, 'Floor 1'],
        ['N. Sanity Jungle', 1, 'Floor 1'],
        ['Super Monkey Ball', 1, 'Basement'],
        ['Easter Egg Island', 3, 'Basement'],
        ['E3 Bianco Hills', 1, 'Basement'],
        ['Spaceworld Dolpic Town', 1, 'Basement'],
        ['Windfall Island', 1, 'Basement'],
        ['Beta Yoshi Village', 1, 'Floor 2'],
        ['Spaceworld Bianco Hills', 1, 'Floor 2'],
        ['False Block Nexus', 2, 'Floor 2'],
        ['Beta Vaporwave', 2, 'Floor 2'],
        ['Beta Memphis', 2, 'Floor 2'],
        ['Lancia Fredda Peaks v1', 4, 'Floor 2'],
        ['Beta Delfino Square', 1, 'Floor 2'],
        ['Isle Medusa', 1, 'Floor 2'],
        ['Click Clock Wood', 1, 'Floor 2'],
        ['Floating Island Floatilla', 2, 'Floor 2'],
        ['Lily Pad Obstacle Course', 2, 'Floor 2'],
      ]),
      {
        id: 'peach-castle-secret-star',
        type: 'shine',
        name: "The Castle's Secret Star",
        hint: 'Walk into the mirror like a door, then exit into the mysterious room on the other side.',
      },
    ],
  },
];

/**
 * Wire specific collectibles to their guide pages (see guides.ts). Keeping this
 * as a separate map means the shine lists above stay clean.
 */
const GUIDE_LINKS: Record<string, string> = {
  'delfino-plaza-shine-14': 'delfino-turbo-track', // The Turbo Track
  'pianta-village-shine-9': 'pianta-red-coin-chucksters', // Red Coin Chucksters
  'delfino-airstrip-shine-2': 'return-to-airstrip', // Red Coins of the Airstrip
  // Base-game "hardest Shine" guides
  'delfino-plaza-shine-13': 'lily-pad-ride', // The Lily Pad Ride
  'delfino-plaza-shine-12': 'pachinko-game', // The Pachinko Game
  'gelato-beach-shine-8': 'watermelon-festival', // The Watermelon Festival
  'ricco-harbor-shine-8': 'yoshis-fruit-adventure', // Yoshi's Fruit Adventure
  'pianta-village-shine-11': 'pianta-village-100-coins', // 100-Coin Shine
  // Eclipse guides
  'erto-rock-shine-2': 'erto-secret-of-the-shed', // Secret of the Shed
  'erto-rock-shine-5': 'erto-climbing-peak', // Climbing to Erto Peak
  'erto-rock-shine-6': 'erto-eruption', // The Erto-uption
};

for (const stage of STAGES)
{
  for (const collectible of stage.collectibles)
  {
    const guideId = GUIDE_LINKS[collectible.id];
    if (guideId)
    {
      collectible.guideId = guideId;
    }
  }
}
