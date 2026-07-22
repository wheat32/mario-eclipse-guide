import { Guide } from '../models';

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  GUIDES
 * ─────────────────────────────────────────────────────────────────────────
 *  Each guide's `id` must match a Collectible.guideId (wired up in stages.ts
 *  via GUIDE_LINKS). Add screenshots to  src/public/images/guides/  and
 *  reference them by the path relative to /images, e.g. 'guides/my-shot.png'.
 *
 *  These two are sample guides demonstrating the feature. Add more as needed.
 * ─────────────────────────────────────────────────────────────────────────
 */
export const GUIDES: Guide[] = [
  {
    id: 'delfino-turbo-track',
    title: 'The Turbo Track',
    summary: 'Grab the Turbo Nozzle and blast through the gates before time runs out.',
    stageId: 'delfino-plaza',
    difficulty: 'Easy',
    sections: [
      {
        heading: 'Reaching the Turbo Track',
        body: [
          'The Turbo Track is a secret course in Delfino Plaza. Take the Turbo Nozzle box near the boathouse and use it to smash through the wooden door that leads into the course.',
        ],
        tips: ['Hold the spray trigger to charge before releasing for maximum burst speed.'],
      },
      {
        heading: 'The Run',
        body: [
          'Inside, keep the Turbo Nozzle boosting and steer through each gate without stopping. Momentum is everything — braking loses you the run.',
          'Clear the final stretch to claim the Shine Sprite.',
        ],
        // image: 'guides/delfino-turbo-track.png',
        // imageCaption: 'The line of gates you need to blast through.',
      },
    ],
  },
  {
    id: 'pianta-red-coin-chucksters',
    title: 'Red Coin Chucksters',
    summary: 'Get chuckstered by the Piantas to reach the eight red coins around the village.',
    stageId: 'pianta-village',
    difficulty: 'Tricky',
    sections: [
      {
        heading: 'How Chucksters work',
        body: [
          'Talk to the blue Piantas standing around Pianta Village and they will "chuckster" Mario through the air toward the next platform.',
          'Aim your camera in the direction you want to be thrown before you talk to each Pianta so you can see where you will land.',
        ],
      },
      {
        heading: 'Collecting the Red Coins',
        body: [
          'Each throw carries you to another red coin perched on a tree stump or ledge. Collect all eight to make the Shine appear.',
          'If you miss a landing, the Piantas reset — take it one throw at a time.',
        ],
        tips: ['Line up directly behind a Pianta so the throw goes exactly where you are facing.'],
      },
    ],
  },
  {
    id: 'return-to-airstrip',
    title: 'How to Return to the Delfino Airstrip',
    summary: 'Catch the boat from Delfino Plaza to revisit the Airstrip for its second Shine.',
    stageId: 'delfino-airstrip',
    difficulty: 'Easy',
    sections: [
      {
        heading: 'You cannot walk back',
        body: [
          'After the opening fight with the Proto Piranha, the Airstrip is sealed off — you cannot reach it on foot from Delfino Plaza.',
          'It reopens once you have access to Corona Mountain (in Eclipse the mountain is open early), after which a boat service to the Airstrip becomes available.',
        ],
      },
      {
        heading: 'Take the boat',
        body: [
          'In Delfino Plaza, go to the dancing Pianta near the Ricco Harbor entrance (the water on the east side of the Plaza).',
          'Pay him 10 coins and he will ferry you by boat back to the Delfino Airstrip.',
        ],
        tips: ['Bring at least 10 coins — grab some around the Plaza first if you are short.'],
      },
      {
        heading: 'Red Coins of the Airstrip',
        body: [
          'Once there, ground-pound the red switch plate and grab the Turbo Nozzle, then collect all eight red coins on and around the airstrip before the timer runs out to earn the Shine.',
        ],
      },
    ],
  },

  // ── Base-game "hardest Shine" guides ──────────────────────────────────────
  {
    id: 'lily-pad-ride',
    title: 'The Lily Pad Ride',
    summary: "Widely voted the hardest Shine in the game — ride a melting lily pad down a poison river for eight red coins.",
    stageId: 'delfino-plaza',
    difficulty: 'Expert',
    sections: [
      {
        heading: 'Getting in',
        body: [
          'Ride Yoshi to the small island on the east side of Delfino Plaza (near the Noki Bay lighthouse) and use Yoshi to dissolve the goop covering a warp pipe. Enter the pipe to reach the secret course.',
        ],
        tips: ['You need Yoshi to open the pipe, so hatch one in the Plaza first.'],
      },
      {
        heading: 'Riding the pad',
        body: [
          'You stand on a lily pad drifting on purple poison water. Spray water with FLUDD in the OPPOSITE direction you want to move — spray backward to go forward.',
          'The pad slowly dissolves in the poison and sinks the whole time, so never stop. Keep light, steady bursts rather than long sprays, which spin the pad out of control.',
          'Collect all eight red coins along the winding river before the pad sinks or you touch the poison.',
        ],
        tips: [
          'Tap the spray in short pulses to steer; hold it only to build speed on straightaways.',
          'Line the pad up with each red coin before you reach it — turning mid-coin usually means missing it.',
          'If you fall in, you restart the ride, so prioritize finishing over grabbing a stray coin cleanly.',
        ],
      },
    ],
  },
  {
    id: 'watermelon-festival',
    title: 'The Watermelon Festival',
    summary: 'Roll the giant watermelon the length of the beach to the juice stand without it popping.',
    stageId: 'gelato-beach',
    difficulty: 'Expert',
    sections: [
      {
        heading: 'The goal',
        body: [
          'Push the largest watermelon from the far end of Gelato Beach all the way to the juice stand by the Surf Cabana. If it pops, is thrown, or rolls into the sea, it disappears and you must fetch a new one from the start.',
        ],
      },
      {
        heading: 'How to move it safely',
        body: [
          'Walk into the watermelon to nudge it — do NOT pick it up or spray it. Push gently and keep it rolling straight.',
          'The Cataquacks on the beach will launch the melon if they hit it, so lure or wait them out and keep the melon away from them.',
          'Guide it around the sand pits and up the gentle ramp to the stand.',
        ],
        tips: [
          'Approach from directly behind the melon so your pushes go straight.',
          'Slow and steady wins — small taps beat one long shove that rolls it into the water.',
        ],
      },
    ],
  },
  {
    id: 'yoshis-fruit-adventure',
    title: "Yoshi's Fruit Adventure",
    summary: 'Hatch Yoshi with the right fruit, then ride across the harbor boats without touching water.',
    stageId: 'ricco-harbor',
    difficulty: 'Tricky',
    sections: [
      {
        heading: 'Hatch Yoshi',
        body: [
          "The Yoshi Egg on the rooftop shows a fruit in its thought bubble. Bring that exact fruit to the egg to hatch Yoshi. The fruit is picked from the fruit machine / stalls around the harbor.",
        ],
        tips: ['If the bubble shows a durian, roll it carefully — it is heavy and easy to drop off ledges.'],
      },
      {
        heading: 'The ride',
        body: [
          "Ride Yoshi across the moored boats and floating crates toward the Shine. Yoshi DISSOLVES the instant he touches water, so never fall in.",
          "Yoshi's juice meter drains as you spray goop and over time — eat fruit along the way to keep it topped up so Yoshi does not vanish.",
        ],
        tips: [
          'Plan your boat-to-boat hops before jumping; the gaps over water are the whole challenge.',
          'Spray goop blocking the path, but conserve juice for the final stretch.',
        ],
      },
    ],
  },
  {
    id: 'pianta-village-100-coins',
    title: 'Pianta Village — 100-Coin Shine',
    summary: 'The trickiest 100-coin Shine: the only stage with a bottomless pit.',
    stageId: 'pianta-village',
    difficulty: 'Tricky',
    sections: [
      {
        heading: 'Why it is hard',
        body: [
          'You must collect 100 coins in a single run. Pianta Village is the only course with a bottomless pit around its edge, so one fall ends the attempt and you start the coin count over.',
        ],
      },
      {
        heading: 'Where the coins are',
        body: [
          'Gather coins around the village paths, the hot spring, and the central tree. Red coins are worth two each — grab any you can.',
          'Ground-pound flowers and spray goop for extra coins, and defeat the Chain Chomplets for coin drops.',
        ],
        tips: [
          'Pick an episode with plenty of coins and few hazards (an early episode works well).',
          'Stay toward the middle of the village and respect the edges — the pit is unforgiving.',
        ],
      },
    ],
  },
  {
    id: 'pachinko-game',
    title: 'The Pachinko Game',
    summary: 'A floaty pachinko board where Mario is the ball — collect eight red coins among the pegs.',
    stageId: 'delfino-plaza',
    difficulty: 'Expert',
    sections: [
      {
        heading: 'Getting in',
        body: [
          'Enter the warp pipe hidden behind the waterfall on the big central island of Delfino Plaza (Rocket Nozzle or a boat gets you up there).',
        ],
      },
      {
        heading: 'Working the board',
        body: [
          'Mario drops through a giant pachinko machine full of pegs and bumpers. Use FLUDD to hover and slow your fall so you can line up with each of the eight red coins.',
          'Spray sideways to nudge yourself left or right between pegs. If you drop out the bottom, you leave the course and must re-enter.',
        ],
        tips: [
          'Hover early and often — a controlled slow fall is the key to catching coins.',
          'The lowest coins are the hardest; approach them with almost no downward speed.',
        ],
      },
    ],
  },

  // ── Eclipse guides (from the Official Player's Guide) ─────────────────────
  {
    id: 'erto-secret-of-the-shed',
    title: 'Secret of the Shed',
    summary: 'A hidden secret course tucked inside a shed on the climb up Erto Rock.',
    stageId: 'erto-rock',
    difficulty: 'Expert',
    sections: [
      {
        heading: 'Finding it',
        body: [
          'Take the same route you use to reach the Pianta at the top of Erto Rock (the ramp on the left, following the train tracks up to the mid level).',
          'On the way you will pass a small blue shed with a door next to a red coin. Open the door to drop into the secret area.',
        ],
        image: 'guides/erto-shed-map.png',
        imageCaption: 'The secret course layout — from START, work through A, B and C to the Shine.',
      },
      {
        heading: 'World Is Spinning',
        body: ['Simple jumps clear the first spinning gaps — jump near the edge of each platform for maximum distance.'],
      },
      {
        heading: 'Avoidable Stus',
        body: [
          'Dodge the Stus and stand on the far lip of the box platform.',
          'Back flip + dive onto the top green platform with good timing, then repeat the same jump for the wooden plank.',
        ],
      },
      {
        heading: 'Wallkicks Still Work',
        body: [
          'Before you step onto the spinning block, put the camera overhead so you can line up the walls.',
          'Side-flip into wall jumps and keep moving forward to reach the Shine Sprite.',
        ],
      },
    ],
  },
  {
    id: 'erto-climbing-peak',
    title: 'Climbing to Erto Peak',
    summary: 'A required progression Shine — three different ways up depending on your gear.',
    stageId: 'erto-rock',
    difficulty: 'Tricky',
    sections: [
      {
        heading: 'Before you start',
        body: [
          'This Shine is required to progress the level, so unlock Yoshi or the Rocket Nozzle back in Delfino Plaza first. (If you have Il Piantissimo unlocked, a tricky no-item jump also works.)',
        ],
        image: 'guides/erto-peak-map.png',
        imageCaption: 'The climb: reach point C (the peak) from point A, or grab the Rocket Nozzle near point B.',
      },
      {
        heading: 'Yoshi route — "Dinosaur Land Classic"',
        body: [
          'Get on Yoshi at the train station and take him up to point C. Spin jump toward the peak, flutter, and dismount Yoshi at the very top of the flutter, then hover-burst to cover the rest of the distance.',
        ],
      },
      {
        heading: 'Rocket route — "Practically Made for Rockets"',
        body: ['Grab the Rocket Nozzle in the nook behind the ramp, fly up to point C, and blast straight to the peak.'],
      },
      {
        heading: 'No-item route — "Piantissimo\'s Absurd Jumps"',
        body: [
          'Jump your way up to point C. Face the peak and spin jump at the rock, wall jump off it, then perform a spinning double jump (do a spin jump in mid-air). Angle it toward the peak and, with clean execution, you will land on top.',
        ],
      },
    ],
  },
  {
    id: 'erto-eruption',
    title: 'The Erto-uption',
    summary: 'A 6-minute timed mission — rescue all ten Piantas from the erupting volcano.',
    stageId: 'erto-rock',
    difficulty: 'Expert',
    sections: [
      {
        heading: 'The goal',
        body: [
          'The volcano erupts and coats Erto Rock in lava goop. You have 6:00 on the clock to spray-clean and rescue all ten stranded islanders. Work from the bottom up so you never lose track of who is left.',
        ],
      },
      {
        heading: 'The route',
        body: [
          'Start with the 2 down in the market, then head up to the train area for 2 more.',
          'Dart up the ramp to the mid level, saving a Noki along the way. Up top, clean off a Pianta who already escaped the goop and pass through town for another.',
          'Continue left up the lava-covered ramp to the top of town and walk the line to free the last 3, then return to the Pianta who asked for your aid to claim the Shine.',
        ],
        image: 'guides/erto-eruption-map.png',
        imageCaption: 'The rescue route, numbered 1–10 from the market up to the top of town.',
        tips: ['Refill FLUDD at water sources between rescues and keep moving — the timer is tight.'],
      },
    ],
  },
];
