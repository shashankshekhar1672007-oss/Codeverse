const limits = { cpu: 4, wall: 15, memory: 262144 };

function program(language, body) {
  if (language === "cpp") {
    return (
      "#include <bits/stdc++.h>\n#include <list>\nusing namespace std;\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n" +
      body +
      "\n}\n"
    );
  }
  if (language === "java") {
    return `import java.io.*;
import java.util.*;
public class Main {
    static final InputStream in = new BufferedInputStream(System.in);
    static final byte[] buffer = new byte[65536];
    static int size, pos;
    static int read() throws IOException {
        if (size < 0) return -1;
        if (pos == size) {
            size = in.read(buffer);
            pos = 0;
            if (size < 0) return -1;
        }
        return buffer[pos++];
    }
    static String token() throws IOException {
        int c;
        do { c = read(); } while (c >= 0 && c <= 32);
        if (c < 0) return null;
        StringBuilder word = new StringBuilder();
        do { word.append((char)c); c = read(); } while (c > 32);
        return word.toString();
    }
    static long num() throws IOException {
        int c;
        do { c = read(); } while (c >= 0 && c <= 32);
        boolean neg = c == '-';
        if (neg) c = read();
        long value = 0;
        while (c > 32) { value = value * 10 + c - '0'; c = read(); }
        return neg ? -value : value;
    }
    static int integer() throws IOException { return (int)num(); }
    public static void main(String[] args) throws Exception {
` +
      body +
      "\n    }\n}\n";
  }
  return "import sys\n\n" + body + "\n";
}

function getIslandMeta(slug) {
  if (slug === "array-archipelago") {
    return {
      slug: "array-archipelago",
      name: "Array Archipelago",
      topic: "Arrays",
      order: 1,
      totalLevels: 24,
      description: "Master contiguous memory, sliding windows, prefix patterns, and array invariants across 24 levels.",
      image: "/assets/islands/array-archipelago.webp",
      mapPosition: { x: 21, y: 36 },
      completionReward: { coins: 150, xp: 300, artifact: "The Chronometer of Indirection" },
    };
  }
  const { island } = require("../" + slug);
  return { ...island, totalLevels: 24 };
}

function build(slug, specs, startLevel = 9) {
  const island = getIslandMeta(slug);
  const expectedCount = 24 - startLevel + 1;
  if (specs.length !== expectedCount) {
    throw new Error(`${slug}: expected ${expectedCount} mega specs, got ${specs.length}`);
  }
  const missions = specs.map((spec, index) => {
    const level = startLevel + index;
    const stage = level <= 16 ? "Detective" : "Mastermind";
    const difficulty = level <= 16 ? "journeyman" : "master";
    const starterBodies = [
      "    // Read problem input from standard input and print the answer.\n    return 0;",
      "        // Use integer(), num(), or token() helpers to read stdin and print the result.",
      "# Read stdin cleanly via sys.stdin.buffer.read().split() and print the result.",
    ];
    const refBodies = [
      spec.cpp,
      spec.java,
      "tokens = iter(sys.stdin.buffer.read().split())\nI = lambda: int(next(tokens))\n" + spec.py,
    ];
    const sampleTestCases = spec.samples.map(([input, expectedOutput, explanation]) => ({
      input,
      expectedOutput,
      explanation,
    }));
    const hiddenTestCases = spec.hidden.map(([input, expectedOutput]) => ({
      input,
      expectedOutput,
    }));

    return {
      level,
      slug: `${island.slug}-${level}`,
      stage,
      difficulty,
      title: spec.title,
      introduction: spec.intro,
      description: spec.statement,
      inputFormat: spec.input,
      outputFormat: spec.output,
      constraints: spec.constraints,
      hints: spec.hints,
      editorial: {
        explanation: spec.editorial,
        timeComplexity: spec.time,
        spaceComplexity: spec.space,
      },
      sampleTestCases,
      hiddenTestCases,
      starterCode: {
        cpp: program("cpp", starterBodies[0]),
        java: program("java", starterBodies[1]),
        python: program("python", starterBodies[2]),
      },
      referenceSolutions: {
        cpp: program("cpp", refBodies[0]),
        java: program("java", refBodies[1]),
        python: program("python", refBodies[2]),
      },
      xpReward: 40 + level * 15,
      coinReward: 15 + level * 7,
      storyClue: `${island.slug}-L${level}: Verified waypoint unlocked at ${spec.treasure}.`,
      hiddenObject: {
        name: spec.treasure,
        asset: "/assets/decorations/wax-seal.webp",
        position: { x: 14 + (level % 6) * 14, y: 34 + (level % 3) * 12 },
      },
      validator: spec.validator || "exact",
      executionLimits: limits,
    };
  });

  return { island, missions };
}

module.exports = { build, program };
