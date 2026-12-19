import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, SkipForward } from "lucide-react";

const TRACKS = {
  Arrays: {
    label: "Sliding Window Scan",
    steps: [
      { cells: [2, 1, 5, 1, 3], active: [0], note: "Start window at index 0 (sum = 2)." },
      { cells: [2, 1, 5, 1, 3], active: [0, 1], note: "Expand right to index 1 (sum = 3)." },
      { cells: [2, 1, 5, 1, 3], active: [0, 1, 2], note: "Expand right to index 2 (sum = 8)." },
      { cells: [2, 1, 5, 1, 3], active: [1, 2, 3], note: "Slide window right (sum = 7)." },
      { cells: [2, 1, 5, 1, 3], active: [2, 3, 4], note: "Peak window [5, 1, 3] found (sum = 9)." },
    ],
  },
  Strings: {
    label: "Two-Pointer Palindrome Check",
    steps: [
      { cells: ["R", "A", "C", "E", "C", "A", "R"], active: [0, 6], note: "Compare outer edges: R == R." },
      { cells: ["R", "A", "C", "E", "C", "A", "R"], active: [1, 5], note: "Move inward: A == A." },
      { cells: ["R", "A", "C", "E", "C", "A", "R"], active: [2, 4], note: "Move inward: C == C." },
      { cells: ["R", "A", "C", "E", "C", "A", "R"], active: [3], note: "Pointers meet at center E — valid palindrome." },
    ],
  },
  "Linked Lists": {
    label: "Pointer Chain Traversal",
    steps: [
      { cells: ["H→3", "3→7", "7→9", "9→null"], active: [0], note: "Start at head pointer." },
      { cells: ["H→3", "3→7", "7→9", "9→null"], active: [1], note: "Advance node = node.next (3)." },
      { cells: ["H→3", "3→7", "7→9", "9→null"], active: [2], note: "Advance node = node.next (7)." },
      { cells: ["H→3", "3→7", "7→9", "9→null"], active: [3], note: "Reach tail (9 → null), stop loop." },
    ],
  },
  "Stacks & Queues": {
    label: "LIFO Stack Operations",
    steps: [
      { cells: ["12"], active: [0], note: "push(12) onto top of stack." },
      { cells: ["12", "24"], active: [1], note: "push(24) onto top of stack." },
      { cells: ["12", "24", "36"], active: [2], note: "push(36) — last in, sits on top." },
      { cells: ["12", "24"], active: [1], note: "pop() removes 36 first (LIFO)." },
    ],
  },
  Sorting: {
    label: "In-Place Order Pass",
    steps: [
      { cells: [9, 3, 7, 1, 5], active: [0, 1], note: "Compare 9 > 3 → swap." },
      { cells: [3, 9, 7, 1, 5], active: [1, 2], note: "Compare 9 > 7 → swap." },
      { cells: [3, 7, 1, 9, 5], active: [3, 4], note: "Partition pivot settles 9 into position." },
      { cells: [1, 3, 5, 7, 9], active: [0, 1, 2, 3, 4], note: "All elements ordered cleanly." },
    ],
  },
  Searching: {
    label: "Binary Search Halving",
    steps: [
      { cells: [4, 8, 15, 16, 23, 42], active: [2], note: "Check mid = 15 (< target 23) → search right half." },
      { cells: [4, 8, 15, 16, 23, 42], active: [4], note: "Check mid = 23 == target → found in O(log n)." },
    ],
  },
  Recursion: {
    label: "Call Stack Unwind",
    steps: [
      { cells: ["f(3)"], active: [0], note: "Enter f(3), recurse deeper." },
      { cells: ["f(3)", "f(2)"], active: [1], note: "Enter f(2), push frame." },
      { cells: ["f(3)", "f(2)", "f(1)"], active: [2], note: "Hit base case f(1) = 1!" },
      { cells: ["f(3)", "f(2)"], active: [1], note: "Unwind f(2) = 2 * 1 = 2." },
      { cells: ["f(3)=6"], active: [0], note: "Return final result 6." },
    ],
  },
  "Trees & BST": {
    label: "BST Search Path",
    steps: [
      { cells: ["Root: 20", "L: 10", "R: 30", "R.L: 25"], active: [0], note: "Start at root (20), seek 25 → go right." },
      { cells: ["Root: 20", "L: 10", "R: 30", "R.L: 25"], active: [2], note: "At 30, 25 < 30 → go left." },
      { cells: ["Root: 20", "L: 10", "R: 30", "R.L: 25"], active: [3], note: "Target 25 located in 3 hops." },
    ],
  },
  Graphs: {
    label: "BFS Wave Expansion",
    steps: [
      { cells: ["S (d=0)", "A", "B", "C", "T"], active: [0], note: "Enqueue source node S at distance 0." },
      { cells: ["S (d=0)", "A (d=1)", "B (d=1)", "C", "T"], active: [1, 2], note: "Discover neighbors A and B at distance 1." },
      { cells: ["S (d=0)", "A (d=1)", "B (d=1)", "C (d=2)", "T (d=2)"], active: [3, 4], note: "Reach target T in shortest 2 hops!" },
    ],
  },
  "Dynamic Programming": {
    label: "Bottom-Up DP Table",
    steps: [
      { cells: ["dp[0]=0", "dp[1]=?", "dp[2]=?", "dp[3]=?"], active: [0], note: "Seed base state dp[0] = 0." },
      { cells: ["dp[0]=0", "dp[1]=1", "dp[2]=?", "dp[3]=?"], active: [1], note: "Compute dp[1] = 1 from dp[0]." },
      { cells: ["dp[0]=0", "dp[1]=1", "dp[2]=2", "dp[3]=?"], active: [2], note: "Compute dp[2] = dp[0] + dp[1] + 1." },
      { cells: ["dp[0]=0", "dp[1]=1", "dp[2]=2", "dp[3]=3"], active: [3], note: "Optimal subproblems reuse cached states." },
    ],
  },
};

export function AlgorithmVisualizer({ topic = "Arrays" }) {
  const track = TRACKS[topic] ?? TRACKS.Arrays;
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [topic]);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setInterval(() => {
      setStepIdx((prev) => {
        if (prev + 1 >= track.steps.length) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1150);
    return () => clearInterval(timer);
  }, [playing, track.steps.length]);

  const current = track.steps[stepIdx] ?? track.steps[0];

  return (
    <div className="p-4 rounded-lg bg-void/70 border border-starlight/10 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-ion">Interactive Visualizer</p>
          <p className="font-heading text-sm font-semibold text-starlight">{track.label}</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (stepIdx >= track.steps.length - 1) setStepIdx(0);
              setPlaying((p) => !p);
            }}
            className="btn-airlock py-1 px-2.5 text-xs"
            aria-label={playing ? "Pause animation" : "Play animation"}
          >
            {playing ? <Pause size={13} /> : <Play size={13} />}
            <span>{playing ? "Pause" : "Play"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => (s + 1) % track.steps.length);
            }}
            className="btn-airlock py-1 px-2 text-xs"
            aria-label="Next step"
          >
            <SkipForward size={13} />
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
            className="btn-airlock py-1 px-2 text-xs"
            aria-label="Reset visualizer"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 py-2">
        {current.cells.map((val, idx) => {
          const active = current.active.includes(idx);
          return (
            <div
              key={`${idx}-${val}`}
              className={`px-3 py-2 rounded-md border font-mono text-xs font-semibold transition-all duration-300 ${
                active
                  ? "bg-solar/20 border-solar text-solar-light scale-105 shadow-[0_0_16px_-4px_rgba(245,158,11,0.5)]"
                  : "bg-hull/60 border-starlight/15 text-starlight/80"
              }`}
            >
              {val}
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-2 font-mono text-xs border-t border-starlight/10 pt-2">
        <span className="text-mist">{current.note}</span>
        <span className="text-ion shrink-0">
          {stepIdx + 1}/{track.steps.length}
        </span>
      </div>
    </div>
  );
}
