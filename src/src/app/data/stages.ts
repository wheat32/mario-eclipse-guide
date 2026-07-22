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
        'From the start, slide down the hill and jump into the creek, then swim to the gate at the far end of the stream to reach the coin',
        'Clean the red M graffiti off the back wall of the large two-towered building in the village',
        'Follow the dried-up waterway along the white wall from the creek, then clean the red M graffiti on the wall near the water wheel',
        'At the balcony house by the creek: flip onto the adjoining building, hover to the balcony, and spray the left doorway to reveal the coin',
        'Mid-air by the windmill-roofed building in the SW corner of the village — hover to it, or spray the sails to flip the walkway over and walk across',
        'In the two-towered building: get onto the roof, then wall-jump and hover to the right tower — the coin sits in the middle of the right spire (facing from the creekside)',
        'Clean the red M graffiti on top of the white wall next to the water wheel',
        'From the top of that wall, spray the red X graffiti on the wall below, then drop to the far side to grab the coin (wall-kick back up)',
        'Spray the matching red X graffiti from the top of the wall, then drop to the left to grab the coin',
        'From the wall, spray the first mini-windmill on the east side (right behind the round tower) until the coin appears on its platform',
        'At the bottom of the lake near the platforms and wires to the eastern rock ledges — beside a pole with a wire attached (not the windmill one, #26); dive to grab it',
        'On the rocky spire south of the lake windmill — spray the top of the spire to reveal the coin, then hover over from the windmill island walkway',
        'Clean the red M graffiti near the top of the Big Windmill (hover across the gaps and past the spiky vines on the way up)',
        'Hop across the palm trees from the wall; at the easternmost tree by the rope bridge, hover-spray the center of the treetop to reveal the coin (Ep. 3+)',
        'On a small cliff in the village — climb the tallest building and hover over from its nearest tower (Ep. 3+)',
        'Ride the moving ledges up the big lake windmill; near the top, jump and hover to the coin on the rightmost mini-windmill in front of it (Ep. 3+)',
        'On top of the Big Windmill (where Petey was): ride the sail platforms up and defeat the Pokey there — dodge its fall, then jump on it (Ep. 3+)',
        'Defeat another Pokey on the rock steps along the cliff by the stream in the SE part of the area (Ep. 4+)',
        'Clean the mud-covered tourist Pianta (brown hat and sunglasses); his spot changes by episode (Ep. 3: by the village wall; Ep. 6: the high Petey ledge; Ep. 7: path up the windmill; Ep. 8: the enclosed wall section) — cleaning him elsewhere afterward gives a 1-Up (Ep. 4+)',
        'Under the screen bridge connecting the lake shore to the windmill isle — jump up from the rope beneath the bridge (Ep. 4+)',
        'On the round tower at the south end of the wall: clean the sludge-covered Pianta on top (Ep. 5+)',
        'In the ledge area above the village where you fought Petey, rocket onto the cluster of five platforms — the coin is in the middle (Ep. 5+)',
        'Spray the blue bird on the high village rope (the Episode 4 shine rope) — keep spraying as it circles you — until it turns into a coin (Ep. 6+)',
        'Climb onto the left spire of the largest village building; look toward the Episode 5 Petey area, cross the wire, then jump and hover to the mid-air coin (Ep. 6+)',
        'Inflate the white clouds with water and cross to where Petey slept in Episode 5 (up the green ledges above the village); spray the top of the pillar (Ep. 6+)',
        'At the bottom of the lake: facing the big windmill from the bridge, swim to the left side of the rocky isle and find the coin along the isle wall near a windmill post (Ep. 7+)',
        'Paired red O graffiti: spray the O on the back of the two-towered house, then dive-and-waterslide to the coin in front of the house with the central gateway (Ep. 7+)',
        'Spray the second red O graffiti on the house with the gateway (red nozzle box on top), then waterslide to the back of the two-towered house for the coin (Ep. 7+)',
        'Hatch Yoshi with fruit from the palm trees, ride to the village, and have Yoshi eat the blue butterflies to reveal the coin (Ep. 8)',
        'Spray the beehive on a palm tree by the sign until it falls; get away from the swarm, then have Yoshi eat all the bees to reveal the coin (Ep. 8)',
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
        'Clean the red M graffiti on the side of the building near the start (the one with doors labeled 1, 2 and 3 on the front)',
        'Clean the red M graffiti on the overgrown wall above that starting-point building — reach the roof with a wall-kick + Hover Nozzle, or use the Rocket Nozzle',
        "Clean the red M graffiti hidden under the sludge in the red-and-black ship's hold — go up the ramp from the start and use the flip-grate to reach the sludge",
        'Clean the red M graffiti on the side of the red-and-black ship, over by the port side with the tower and tall metal girders',
        'Clean the red M graffiti on the dock closest to the ship — wash away the sludge near the vertical scaffolding first',
        'Ground-pound open the crate in that same dock area (where #5 is)',
        'Spray the wall in that same dock area (hidden behind the tower) until a Sun shape appears',
        'Underwater beneath the orange arrow platform in the middle of the harbor — swim down, or use the crane and mesh platforms',
        'Atop the fountain in the upper part of town — jump and hover onto the center, then backflip up',
        'Clean the red M graffiti from the house with the green awning in the upper part of town',
        'Jump onto the green-roofed house in the upper town; clean the red M graffiti on the brick wall atop the lower green roof',
        'On a metal catwalk around the entrance tower — hover over from the green terrace edge by the upper manhole balcony, or rocket up later',
        'Continuously spray the propeller above the yellow submarine to raise it out of the water — reach the propeller via the high walkways or crane grates to the orange arrow platform, then hover across',
        'On the second lattice level above the harbor — ascend via the red-framed vertical grates',
        "One level higher on the third lattice level — go up the grate, hop to the metal walkway, and grab it behind the yellow coins at the end (don't get blown off)",
        "On top of the crane near the two large ships — drop down from #14's spot, or hover from the yellow-framed grate platforms",
        'In the air above the water — grab the green Blooper (best handling) from the three across the floating logs and jump to it, or rocket later (Ep. 2)',
        'Suspended above the water in the final stretch to the tunnel with the Blooper race — follow the coin trail from the start and jump to it with the Blooper, or rocket later (Ep. 2)',
        'Destroy the yellow spider crawling on the vertical flip-gate screen of the red-and-black ship — knock it off by hitting it from the opposite side of the divider (Ep. 3+)',
        'Destroy the other yellow spider on the horizontal grate inside the cargo hold — ground-pound it from above (not every hit knocks it down) (Ep. 3+)',
        'Spray the red X graffiti on the entrance tower; the coin pops out on the second level of town — race to it (ground-pound the manhole and waterslide through the tunnel, then leap out) (Ep. 3+)',
        'Rocket off the top of the entrance tower for the highest coin — release the rocket at the peak of a normal jump (Ep. 3+)',
        'Rocket up out of the water at the outer edge of the support pillar by the blue-and-white striped Dolphin ship — charge in the water and hop out just before it fires (or take the long way from the catwalk above) (Ep. 3+)',
        'Bring the Rocket Nozzle to the pillar network in the far harbor; clean the red M graffiti atop one of the higher pillars, rocket-hopping from pillar to pillar (Ep. 3+)',
        'Rocket to the palm-tree cliffs in the far harbor — the red M graffiti is on the second cliff (or get tossed up by the Pianta near the yellow submarine) (Ep. 3+)',
        'Defeat the Blooper in the golden cage above the harbor (the Episode 3 Shine spot) — rocket up from the green arrow platform and hit the flip-grate to get inside (Ep. 4+)',
        'Spray the basket of fish in the fish market at the far end of town (grab the Turbo Nozzle from the gray box here for #28) (Ep. 6+)',
        "Turbo Nozzle counterpart to #21's X: spray the red X graffiti, then turbo and rocket to the tower to reach the coin before it disappears — spray from far, switch nozzles, and leap across the wall at the end of town (Ep. 7+)",
        'Hatch Yoshi (he wants a Durian — stomp the raised switch atop the fruit silos to drop one, then kick it to him), then have Yoshi eat all the blue butterflies near the fish market (Ep. 8)',
        'Have Yoshi eat the yellow spider on the wall near the tower — jump off the crates for height, or wait for it to crawl lower (Ep. 8)',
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
        'Spray and stun the single red Cataquack in the center of the beach (all the others are blue), then jump on it while it is overturned',
        'Underwater near the palm-tree island — on the left side when facing the island from the beach',
        'Underwater on the far side of the palm-tree island, past the swing, toward the reef and Surf Cabana side',
        'Spray the swing near the palm-tree island with FLUDD to launch it up and reveal the coin',
        'In the canopy of the long slanted palm tree on the small island — walk up the trunk and jump into the fronds',
        "Swim with the school of red fish guarding a coin — line your shadow up with the coin's shadow and hold to swim fast after it (watch for decoy swarms)",
        'Swim with the school of blue fish, usually much farther out from the beach than the red fish',
        'Hidden under the ceiling inside the Sand Cabana (the one with the surf boards out front), surrounded by yellow coins',
        'Underwater under the Surf Cabana terrace (the two palm-umbrella side) — it is the second coin from the left on the bar side; jump in and follow the "?" marks',
        'Hover up the hillside in the south — behind a rocky crag at the end of the amphitheater path, on the side with the tallest poles and wires',
        "Paired red triangle graffiti: spray this one and the coin pops out at the matching triangle across the beach — waterslide over to grab it before it's gone",
        'Spray the second red triangle graffiti on the rock wall near the bridge to the Surf Cabana, then waterslide down the beach to its coin',
        'Clean the red M graffiti in the little alcove on the north side, near the Surf Cabana and the Rocket Nozzle box',
        'Up in the hills at the amphitheater: spray one of the two blue birds (on the wire or in flight) until it becomes a coin — it drops where you last hit it',
        'Spray the second blue bird in the amphitheater until it becomes a coin; it drops below its last position (Hover Nozzle helps)',
        'Atop the highest wire in the south: bounce wire to wire from the amphitheater toward the Surf Cabana, tightrope under the coins, and hop up (or return later with the Rocket Nozzle)',
        'Atop one of the wire posts to the north — from the amphitheater, face the ocean and head left',
        'Water the sand to reveal a Shine shape in the south beach, near the two people sitting looking at the ocean (between the catamaran canoe and the Surf Cabana)',
        'Water the sand in the middle of the beach, right behind the catamaran boat while facing the three-palm island in the distance',
        'Water the sand in the north beach, close to where the surf boards lean against the Sand Cabana',
        'Water the sand on the small peninsula (where the sand castle was in Ep. 1) to pop out the coin (Ep. 2)',
        'Sand Bird sublevel: reach it via the trampoline down the hillside from the amphitheater; on the bird, go to the left wing and jump to the cloud carrying the coin (Ep. 4)',
        'Riding the Sand Bird: a cloud with the coin passes just under the bird by its neck/tail — hop the cloud and flip back on (Ep. 4)',
        'Riding the Sand Bird: a coin cloud appears when the bird first turns on its side — grab it, then hover back onto the tail side (Ep. 4)',
        'Riding the Sand Bird: the last coin cloud appears near the right wingtip — stand center-right and flip up, or let the wingtip raise you (Ep. 4)',
        'High above the pergola-style hut roof near the tower — grab the Rocket Nozzle (ledge on the Sand Cabana side) and fire straight up from the middle of the roof (or spin off the wire for height) (Ep. 5)',
        'Hop on the blue Cataquack sleeping in a tree on the second level by the tower; if it falls, follow it down and jump on it until the coin pops out (Ep. 5)',
        "Carry a fruit from the Sand Cabana counter across to the blender on top of the Surf Cabana and drop it into the blades (don't fall in the water) (Ep. 6)",
        'As Yoshi, melt the orange zigzag goop on the beach in front of the Sand Cabana to reveal a sprout, then keep watering it to raise the footprint with the coin at its center (Ep. 6)',
        'As Yoshi, knock down the beehive hanging from the pergola roof by the tower (second level), then get distance and eat all the bees — the last one drops the coin (Ep. 6)',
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
        'Water the sand between the palm tree and the overturned basket at the far end of the beach (toward the red cannon) to reveal a blue Shine shape and its coin',
        'Water the sand on the other side of that palm tree, between the tree and the red cannon, to reveal a second blue Shine shape and its coin',
        'Clean the red M graffiti on the reddish wall near the entrance to the ship swings (turn right after entering the park from the beach)',
        'Hidden in the scaffolding by the walkway up to the swinging ships — swim under it, jump out, and wall-jump off the inner sides to reach it',
        'Paired red X graffiti: spray the X on the left side of the water basin under the ship swings, then run across to the "Deku Tree" for the coin',
        'Spray the matching red X graffiti on the "Deku Tree," then cross back to where the first X was (hover over the green ramp) for the coin',
        'On top of the girder that suspends the pirate ship nearest the entrance — ride the ship, gain height at its peak, and hover onto the girder',
        'Spray the blue bird flying between the park entrance and the blue-and-green striped awning (it perches on the awning) until it becomes a coin',
        'At the merry-go-round by the blue-green awning, jump to the center and spray open the green clam to grab the coin before it shuts',
        'By the Ferris wheel over the wall from the round pool: spray the small Dangos off the walking stack one by one, then jump on the big one for the coin',
        'Paired red triangle graffiti: spray the triangle on the back wall of the Ferris wheel walkway; the coin pops out at the second triangle — drop to the grassy platform below to get it',
        'Spray the matching red triangle graffiti on the small green ledge by the bottom of the ramp up to the Ferris wheel, then flip-jump up and run to the coin',
        'Inside the green cage by the pirate ships: hover to the green walkway, flip-jump to the higher grate, brachiate to the flip-screen, and jump to flip inside — the coin is in the cage',
        'High above that green cage: from inside, flip out and climb on top, then jump off the underside of the fast-flipping pirate ship and hover to the platform above the cage, right under the coin',
        "Floating above the pirate ship swing: climb the ramp to the wood platform and hover to it (trigger hover a half-second after hopping off), or leap off an overturned ship's underside toward it",
        'On the backside of the half-pavilion/half-mountain spire with the palm tree (between the pirate ships and the round pool) — hover across and drop to the lower ledge',
        'Spray the blue bird perched on the purple gazebo behind the ship swings (best reached from the Ferris wheel ramp) until it becomes a coin — note where it drops',
        'Clean the red M graffiti above the brick stack on the wall behind the Ferris wheel (the cascading-water/grate-platform area); spray it in bursts from the bottom floor',
        'On the small hidden beach below the back of the Ferris wheel (toward the round pool): clean the red M graffiti on the rock wall by the palm tree and pink coaster pole',
        'Paired red O graffiti atop the Ferris wheel: flip/wall-jump onto a gondola and ride up, spray the O on the left wall, then follow the yellow path around to the coin on the mirrored platform',
        'Spray the counterpart red O graffiti on the orange/brown roof on the right side of the Ferris wheel (hover above it), then run to the other side for the second coin',
        'Beach basket #1 (leftmost, back to the water) by the raised flower bed near the amusement-park gate — lure a purple (homing) Bullet Bill into the overturned basket to blow it open (Ep. 2)',
        "Beach basket #2 on the lawn by the tiled path to the entrance, in a bed of orange flowers — stand on it so the cannon's Bullet Bills blow it open (or lure a purple one) (Ep. 2)",
        'Beach basket #3 to the right of the entrance gate, along the retaining wall (follow the arrow sign) — break it with a purple homing Bullet Bill (Ep. 2)',
        'Beach basket #4 along the rock wall on the right side of the entrance — break it with a purple homing Bullet Bill (Ep. 2)',
        'Beach basket #5 in the middle of the beach (a palm tree blocks the black Bills) — wait beside it and lure a purple homing Bullet Bill to break it (Ep. 2)',
        'Beach basket #6 near the big sunflower — the cannon has a clear shot, so a black Bullet Bill hits it eventually (or lure a purple one) (Ep. 2)',
        'With Yoshi (hatch him using the fruit he wants from the beach sand), eat the lone blue butterfly in the sunflower meadow by the rock wall and big sunflower (Ep. 5)',
        'With Yoshi, eat the second blue butterfly among the sunflowers at the back of the beach, usually left of the large sunflower near a basket (Ep. 5)',
        'With Yoshi, eat the blue butterfly inside the amusement park — on the small palm-tree "oasis" beach left of the main attractions, among a swarm of yellow butterflies (Ep. 6)',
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
        'In the water at the edge of the cliffs north of the start — spot it from the surf where the beach drops off near the rock wall, then dive for it',
        'Clean the sludge off the Noki stuck in it, then talk to him for the coin',
        'Clean the sludge off the second stuck Noki, then talk to her for the coin',
        'Spray the sign/tablet by the lounge chairs at the dividing wall between the beach and the terrace (Ep. 2)',
        'Spray the round flower bed toward the back-right of the hotel (near three barrels, on the cobblestone walkways) to make the coin appear (Ep. 2)',
        'At the front of the hotel, put out the second lit torch from the left (of the eight) to reveal the coin (Ep. 2)',
        'Inside the small cabana hut on the right side of the hotel — look up under its thatched roof (Ep. 2)',
        "Jump onto the roof of the right hut in front of the hotel, then hover to the hotel's second level — the coin is on the backside of the surrounding ledge (Ep. 2)",
        'Inside the haunted hotel, spray the ghosts by the central pillar to form pink platforms; on the third floor, spray the lamp on the sideboard by the glass-panel room (Ep. 2)',
        "During the pineapple hunt: from the men's room left of the stairwell, jump the water-stained stall, spray the painting and jump through once the Boo appears, then spray the lone bookcase for a passage — inside, spray the left of the two bookcases on the right (Ep. 3)",
        'In that third-floor bookcase room, spray the defaced Dolpic poster to tear it open, then jump through to the secret room for the coin (Ep. 3)',
        'Grab a pineapple from the crate room (ground-pound the lighter floor panel in the Dolpic-poster room), bring Yoshi to eat the Big Boo guarding the locked room, then take the coin (Ep. 3)',
        'In the 4th-floor maze (jump on the bed through the open third-floor door): follow the open passages — away from the sleeping Boo, right at the end of the long hall, immediate left at the crossing, then left at the next sleeping Boo to the dead-end coin (Ep. 3)',
        'In the maze, ground-pound the odd-colored tile into a locked room with one pineapple, then have Yoshi spew juice at the blank painting until a Shine shape and the coin appear (Ep. 3)',
        'From that same painting room, ground-pound the glass table in the middle to drop into the room below, right next to the coin (Ep. 3)',
        'On the third floor, spray the big skylight above the totem pole; the coin falls onto the middle pillar — jump and float over to it (Ep. 3)',
        "In the 4th-floor maze, a new Boo roams the outer hallway — spray it if it's see-through, then leap at it to destroy it for the coin (Ep. 4)",
        'In the crate room (used for the Yoshi pineapple), ground-pound the crate second from the right, in front of the opening the sleeping Boo guarded (Ep. 4)',
        'In the reopened Casino (talk to the Pianta doorman left of the stairs), ground-pound the slot machines left of the entrance — the second from the right gives the coin (Ep. 4)',
        'In the Casino, spray out the flame in the fountain to the right of the entrance to reveal the coin (Ep. 4)',
        'Enter the Casino and turn around: clean the red M graffiti above the entrance door and the coin drops right into your lap (Ep. 5)',
        'Clean the sludge off a newly goop-covered Noki by the lounge chairs and talk to him (Ep. 6)',
        'Clean the sludge off the second new Noki next to him by the lounge chairs and talk to her (if you rescued the hotel-side Nokis earlier, these give a 1-Up instead) (Ep. 6)',
        'Clean the red M graffiti above the stairs on the right side of the hotel (Ep. 7)',
        'Paired red triangle graffiti: spray the triangle by the fruit stand in the lobby; the coin pops out at the matching triangle upstairs (flip off the central totem to reach the second floor) (Ep. 7)',
        'Spray the matching red triangle graffiti on the second-floor wall, then drop to the bottom floor for the easier of the pair (Ep. 7)',
        'Paired red X graffiti: spray the X on the second floor, then dash up to the third floor before the coin vanishes (the camera flips as you climb — compensate) (Ep. 7)',
        'Spray the counterpart red X graffiti on the third floor, then dash down to the second floor (again, the camera flips) (Ep. 7)',
        'Clean the red M graffiti on the third floor (Ep. 7)',
        'In the 4th-floor maze: past the cleaning Pianta, turn right, then left at the wall, follow the corridor by the skylight and zig-zag into the small square room to clean the red M graffiti there (Ep. 7)',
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
        'Hovering above the water in the bay right behind the boat — hover to the boat, then spray to push it over and jump for the coin',
        'Also hovering above the water, near the coast — spray to move the boat to the shore and jump to it',
        "Dive from near the Tanuki's boathouse and follow the trail of coins down (only the water surface hurts in Ep. 1) — grab the coin, then collect gold coins on the way up to refill air",
        'Cliffside red M graffiti: from the mountain-top palm-tree/golden-bird area, drop and hover to the low green ledge, follow it around the corner toward the boathouse, then hover to the platform and clean the red M graffiti',
        'At the seven-panel rock structure atop the vertical shaft (reach the top via the hidden shaft): hover to the ledge and spray the bottom-left panel to reveal the coin',
        'Same seven-panel structure: spray the upper-right panel (use aim view) to open the top-right alcove and its coin',
        'Below the panel structure: drop to the widest bottom platform, then hover to the rock wall above the lower brick opening and slide down into it for the coin',
        'From the low green ledge (#4 area): spot the coin in a bricked-up window across the way — hover over and grab the sill or land on the ledge below, then climb up',
        'Spray the panel above the central shaft and let it fully extend, then wall-jump to the opening on the right side and run through the passage to the coin (or rocket up from the green platform)',
        'From the leftmost palm-tree/bird cliff, rocket up (or drop from the summit and slide down) to the platform, then spray the wall to open two alcoves — the left one holds the coin',
        'Drop to the next opening in the rock wall below #10 and spray the wall panels to the left of it to reveal the coin at the top',
        'Reachable from the mountain top or the extended shaft platforms: spray the wall to open two more alcoves — the top one reveals the coin',
        'Hover to the alcove with two panels (to the right) and spray them to make them recede — the right one reveals its hidden coin (near #8)',
        'At the Rocket Nozzle ledge (up the vase-elevator/water-wheel climb, then right past the trampoline Noki): with the Rocket Nozzle, stand on the shadow of the gold coins overhead, charge, jump, and fire straight up to the coin at the top of the trail',
        'The second coin here is in the opening right above the Rocket Nozzle crate — just back/flip-jump up to the ledge',
        'Up at the top-of-waterfall area (vase elevator → platforms → trampoline platform): hover back to the wall alcove under the cliff outcropping for the coin (the ice block behind it hides a 1-Up, not a coin)',
        'High opening toward the center of the bay, via the purple conch shell on the tower: from the green plateau below the mountain top, flip-jump/hover up the shells to the top conch, then leap off and hover into the cliff opening',
        'From the top water-wheel (spray the vase to ride the elevator up): from the thin ledge, spray the inner right wall to open secret alcoves, then hover to the tall corner alcove — the coin is at its bottom',
        'Below #18, in the other secret area that opened up — drop and hover in, then jump up to grab the coin',
        'Back at the thin water-wheel ledge: spray the long-ledge wall panels to recede them, hover to catch the thin ledge, work all the way left into the opening, then wall-jump up the covered shaft to the coin behind the windows up top',
        'Spray the wall panel above the old Noki and jump into the structure it forms, then wall-jump and hover to the coin in the middle before the maze recedes (Ep. 2)',
        'From the green platform partway up the mountain, spray the wall panel to reveal a hidden wall maze — the coin is in the second window of the top row; wall-jump to the ledge below, then hover up to it (Ep. 2)',
        'Defeat the giant squid at the top (as in the Episode 2 Shine), enter the tomb below, and spray the vase on the right wall to make the coin appear (Ep. 2)',
        'Spray the second vase in that Noki tomb (the Episode 2 Shine room) (Ep. 2)',
        'Underwater area (Ep. 4 & 8): atop the tall pillar on the left of the temple front with the many windows — grab gold coins to refill air',
        'Underwater area (Ep. 4 & 8): on top of a medium-height pillar',
        'Underwater area (Ep. 4 & 8): atop one of the pillars right under the ceiling near the outside wall',
        'Underwater area (Ep. 4 & 8): atop a middle-level pillar to the right of the many-window temple front',
        'Paired red O graffiti by the boathouse: spray it from atop the boathouse, jump-dive off for distance, then hover-swim across to the coin (Ep. 6)',
        'Spray the counterpart red O graffiti from the rocks or a seashell on the spire, then jump-dive toward the boathouse and hover-swim across (Ep. 6)',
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
        'Clean the red M graffiti on the wall directly behind the level start',
        'On the thatched catwalks under the village (jump off the bridge and hover, or ground-pound the grass grate): follow the walkway toward the swings and clean the red M graffiti on the ceiling by the enclosure',
        'Just past the bridge, clean the red M graffiti on the green building to your right',
        'From the bridge, head to the far-left corner of the village and clean the red M graffiti on the wall by an arch next to the path',
        'Spin-jump onto the yellow mushroom atop the highest platform in town, then spray the moon — the coin appears on top of the mushroom',
        'Climb the mushroom-studded tree left of the bridge; at the top, climb onto the left palm frond and grab the coin on the wooden platform to your right',
        'In the thick grass of the second grass patch, past the mushroom tree left of the bridge (between the palm tree and the swing)',
        'At the far side of the village (circular bath and raised-hand Pianta statue): ground-pound the nose of the Pianta statue to make the coin appear',
        'Climb the giant palm tree left of the Pianta statue — the coin is in the center of the treetop',
        'At the central pool, spray into the opening in the tree that feeds the fountain, moving the spray until you hit the spot that reveals the coin',
        "Follow the pool's stream to where it drops off the edge — the coin is in the water at the end",
        'Follow the stream back up toward the pool — the coin is under the small bridge',
        'Paired red triangle graffiti: cool the Chain Chomplets, then spray the triangle on the platform by the flame pit — the coin appears near the swing at the rear of the village (by the Pianta statue); belly-slide to it',
        'Spray the counterpart red triangle graffiti on the stone pedestal near the Chain Chomplet path (by the big Pianta statue and palm) — clean the molten muck first, then waterslide back to the coin',
        'Spray the sign to your right immediately after crossing the bridge from the start (Ep. 2)',
        "Ep. 3 (no FLUDD at start): from the bridge, follow the safe outer edge of the village to the mayor's platform (via the catwalk grate, or splash a path across the sludge), retrieve FLUDD, and clean the red M graffiti there",
        'Spray away the sludge to find the giant red M graffiti hidden between the two mushrooms near the bridge, to the left of the start (Ep. 3)',
        'Find the flaming Pianta on the right side of the village and chase it while spraying to extinguish all its flames (Ep. 3)',
        'With Yoshi (hatch him with the fruit he wants from the fruit tree at the back-left): knock down the beehive across the bridge to your right and eat all the bees (Ep. 5)',
        'With Yoshi, spin-jump onto the fruit tree and over to the nearby mushroom, then eat the swarm of blue butterflies on top of it (Ep. 5)',
        'With Yoshi, spray down the beehive hanging under the tilted palm tree (spotted from between the circular bath and the Pianta statue), run to flat ground, and eat all the bees (Ep. 5)',
        'Pianta rescue (Ep. 6, timed): free the Pianta closest to the fence and palm on the right side of the village, then talk to her for the coin',
        'Pianta rescue: free the Pianta from the puddle between the two nearby mushrooms, then talk to them (Ep. 6)',
        'Pianta rescue: at the big mess where the path splits, clean the Pianta on the right and talk to her (Ep. 6)',
        'Pianta rescue: clean the other Pianta in that same split-path spot and talk to him (Ep. 6)',
        'Pianta rescue: free the blue Pianta in the puddle between the two structures framing the path to the central Sunshine-painting tree, then talk to him (Ep. 6)',
        'Pianta rescue: free the Pianta at the crossroads between the two wooden structures and talk to her (Ep. 6)',
        'Pianta rescue: clean the Pianta in the puddle right near the archway on the path and talk to them (Ep. 6)',
        "Pianta rescue: free the Pianta at the edge of the village near the pit leading to the catwalks (8 rescue coins are spread among 10 Piantas, so redo the challenge if you're short) (Ep. 6)",
        'At the large Sunshine-painting tree with the mushroom platforms: climb via the palm tree and mushroom platforms to the Rocket Nozzle platform, then spray the blue bird circling the tree until it becomes a coin (Ep. 8)',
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
