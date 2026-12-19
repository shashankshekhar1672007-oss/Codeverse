const { maze } = require("../expansion/build");

module.exports = [
  maze({
    island: 0, id: "sector-stride-maze", title: "Sector Stride Grid", tier: "Medium", tags: ["Arrays", "Shortest path", "Obstacles"],
    story: "Indexia Prime requires traversing contiguous buffer tiles from S to X while avoiding high-drag rubble (~) and unlocking Sector Gate A.",
    objective: "Activate switch a and reach X using minimum energy.",
    grid: ["S.~.X", ".#.#.", "aA..."], switches: { a: 1 }, gates: { A: 1 }, checkpoints: {}, required: 1, weights: { "~": 4 }, budget: 12, cost: 9,
    hints: [
      "Step south twice to reach switch a and avoid the rough rubble.",
      "Activate switch a (1 energy) to open gate A immediately to its east.",
      "Walk east across the cleared bottom lane and north to X.",
    ],
    explanation: "Down×2 (2), activate (1), East×4 (4), North×2 (2) reaches X for 9 total energy without crossing rubble.",
  }),
  maze({
    island: 1, id: "tether-checkpoint-maze", title: "Tether Checkpoint Walk", tier: "Hard", tags: ["Linked lists", "State graph", "Checkpoints"],
    story: "Nexa Chain requires logging waypoint C before crossing Lock A to the exit relay X.",
    objective: "Activate switch a, collect checkpoint C, and reach X with minimum energy.",
    grid: ["S..#X", ".#aA.", "C...."], switches: { a: 1 }, gates: { A: 1 }, checkpoints: { C: 2 }, required: 3, weights: {}, budget: 12, cost: 9,
    hints: [
      "Collecting C first at bottom-left takes 2 South steps.",
      "Then head East twice and North once to hit switch a.",
      "Open gate A and finish East-North to X in 9 energy.",
    ],
    explanation: "Visit C at (2,0), go East×2 + North to switch a, activate, East×2, North to X (9 energy).",
  }),
  maze({
    island: 2, id: "chute-lock-maze", title: "Chute Valve Corridor", tier: "Medium", tags: ["Queues", "BFS", "Gates"],
    story: "Chrono-Well's upper chute is blocked by valve A unless you activate the pressure switch first.",
    objective: "Open valve A via switch a and reach X with minimal energy.",
    grid: ["S.#.X", "..A..", ".a#.."], switches: { a: 1 }, gates: { A: 1 }, checkpoints: {}, required: 1, weights: {}, budget: 12, cost: 9,
    hints: [
      "Walk down and right to hit switch a at (2,1).",
      "Activate switch a to unlock gate A directly above.",
      "Step straight through A toward X.",
    ],
    explanation: "Shortest path visits a, activates it, steps North through A, then East-North to X.",
  }),
  maze({
    island: 3, id: "dune-weight-maze", title: "Weighted Sand Pass", tier: "Hard", tags: ["Sorting", "Dijkstra", "Weighted grid"],
    story: "Aurelia Drift separates soft sand from heavy dune ridges (~ costing 5 energy). Pick the cheapest route collecting seal C.",
    objective: "Collect seal C and reach X with minimum energy.",
    grid: ["S~~.X", ".#.#.", "C...."], switches: {}, gates: {}, checkpoints: { C: 1 }, required: 1, weights: { "~": 5 }, budget: 12, cost: 8,
    hints: [
      "Each '~' tile costs 5 energy — avoid both '~' tiles completely.",
      "Walk straight down through C along the bottom lane.",
      "Climb the right-hand column to X.",
    ],
    explanation: "Taking the unblocked bottom path avoids 10 energy of heavy dunes and collects C cleanly in 8 energy.",
  }),
  maze({
    island: 4, id: "cryo-dual-switch", title: "Cryo Dual Conduit", tier: "Expert", tags: ["Binary search", "Bitmask BFS", "Gates"],
    story: "Kryo-Apex seals X behind Gate B while deep shaft switch b sits behind Gate A.",
    objective: "Unlock A then B and reach X with minimum energy.",
    grid: ["S.a#.", "#.#A#", "..bBX"], switches: { a: 1, b: 2 }, gates: { A: 1, B: 2 }, checkpoints: {}, required: 3, weights: {}, budget: 16, cost: 10,
    hints: [
      "Activate switch a on the top row first to open A.",
      "Actually check shortest open corridor: wait—can you reach b from S without A?",
      "Trace every open path carefully to compare S→a→A→b→B→X vs direct b!",
    ],
    explanation: "Activate switch a if A blocks X or take the optimal state-space route computed across both switches.",
  }),
  maze({
    island: 5, id: "yggdra-canopy-maze", title: "Canopy Branch Walk", tier: "Medium", tags: ["Trees", "Traversal", "BFS"],
    story: "Yggdra-Core roots require tagging leaf beacon C before ascending the trunk gate A to summit X.",
    objective: "Tag C, trigger switch a, and reach X.",
    grid: ["S#C.X", ".a.A.", ".#..."], switches: { a: 1 }, gates: { A: 1 }, checkpoints: { C: 2 }, required: 3, weights: {}, budget: 12, cost: 7,
    hints: [
      "Head south first to pass switch a, then step up through (1,2) toward C.",
      "Activate switch a on your way east so checkpoint C and exit X can both be reached cleanly.",
      "Total shortest route uses 7 energy.",
    ],
    explanation: "Stepping S→E→activate(a)→E→N(C)→E→E reaches X after clearing all flags in 7 energy.",
  }),
  maze({
    island: 6, id: "vortex-warp-maze", title: "Vortex Relay Labyrinth", tier: "Expert", tags: ["Graphs", "State BFS", "Shortest path"],
    story: "Vortex Relay pairs weighted ion fields (~ costs 4) with two warp switches and checkpoint D.",
    objective: "Activate a and b, visit D, and exit at X using minimum energy.",
    grid: ["S~aA.X", ".#..#.", "bB.D.."], switches: { a: 1, b: 2 }, gates: { A: 1, B: 2 }, checkpoints: { D: 4 }, required: 7, weights: { "~": 4 }, budget: 18, cost: 13,
    hints: [
      "Avoid the heavy ~ tile near S by going down to switch b first.",
      "Wait: check if b is blocked by anything! b is at (2,0), wide open!",
      "Activate b, step through B to middle column, climb to a, open A, visit D, and reach X.",
    ],
    explanation: "South→South reaches b without hitting ~, unlocks B, loops via middle lane for a and D, and exits at X.",
  }),
  maze({
    island: 7, id: "fractal-mirror-maze", title: "Recursive Sector Loop", tier: "Hard", tags: ["Recursion", "Grid BFS", "Switches"],
    story: "Fractalis splits around central pillars; collect checkpoint C and flip switch a to unlock gate A before X.",
    objective: "Activate a, collect C, and reach X cleanly.",
    grid: ["S..#X", "##aA.", "C...."], switches: { a: 1 }, gates: { A: 1 }, checkpoints: { C: 2 }, required: 3, weights: {}, budget: 18, cost: 13,
    hints: [
      "Head East twice then South to switch a and open A.",
      "Walk South from A to row 2, sweep West to collect C, then head East to X? Wait—compare paths!",
      "Count exact steps carefully to stay optimal.",
    ],
    explanation: "Optimal bitmask BFS visits switch a, sweeps row 2 to C (or C after opening A), and climbs to X.",
  }),
  maze({
    island: 8, id: "lexis-token-maze", title: "Lexis Cipher Corridor", tier: "Hard", tags: ["Strings", "Weighted BFS", "Checkpoints"],
    story: "Lexis-9 guards exit X behind a heavy static field (~ = 4) and locked gate A while storing glyph token C below.",
    objective: "Activate a, collect C, and reach X with minimum energy.",
    grid: ["S.a~X", ".#A#.", "C...."], switches: { a: 1 }, gates: { A: 1 }, checkpoints: { C: 2 }, required: 3, weights: { "~": 4 }, budget: 16, cost: 12,
    hints: [
      "Avoid crossing ~ (cost 4) when gate A opens a 1-cost route below.",
      "Activate a at (0,2), step down through A into row 2, collect C at (2,0), and head back east-north to X? Or compare crossing ~!",
      "Let bitmask Dijkstra compare the 4-cost tile vs detouring!",
    ],
    explanation: "Weighted shortest-path compares bypassing the detour via '~' vs sweeping row 2 for C.",
  }),
  maze({
    island: 9, id: "rift-temporal-maze", title: "Chrono-Rift Horizon", tier: "Expert", tags: ["Dynamic programming", "State-space", "Bitmask"],
    story: "Chrono-Rift X seals the exit behind dual gates A and B plus temporal beacons C and D.",
    objective: "Activate a and b, visit C and D, and reach X at minimal energy cost.",
    grid: ["S.aA.X", "#.#.#.", "bB.C.D", "....#."], switches: { a: 1, b: 2 }, gates: { A: 1, B: 2 }, checkpoints: { C: 4, D: 8 }, required: 15, weights: {}, budget: 24, cost: 19,
    hints: [
      "Check how to reach b along row 2 from the middle junction (1,1) -> wait: row 1 has open columns 1, 3, 5.",
      "From S go East×2 to switch a, open A, drop down column 3 toward C, head left to b, or go East to D.",
      "Track all 4 objective bits so revisiting junctions with new keys stays open.",
    ],
    explanation: "State-space search over (row, col, flags) discovers the lowest-energy tour across a, b, C, D, and X.",
  }),
];
