const TEXT_REPLACEMENTS = [
  [/\bThe Harbour Ledger\b/gi, "The Orbital Ledger"],
  [/\bThe Forged Cargo Marks\b/gi, "The Corrupted Cargo IDs"],
  [/\bThe Most Repeated Seal\b/gi, "The Repeating Signal Code"],
  [/\bThe Surveyor's Missing Totals\b/gi, "The Scanner Range Totals"],
  [/\bThe Quiet Patrol Stretch\b/gi, "The Low-Cost Patrol Span"],
  [/\bThe Profitable Smuggler Trail\b/gi, "The High-Yield Warp Route"],
  [/\bThe Mirrorbark Signature\b/gi, "The Symmetric Signal Check"],
  [/\bThe Ledger of Fallen Glyphs\b/gi, "The Dropped Signal Glyphs"],
  [/\bThe Headkeeper's Route\b/gi, "The Relay Chain Order"],
  [/\blighthouse keeper\b/gi, "beacon engineer"],
  [/\bharbour master\b/gi, "docking officer"],
  [/\bharbour\b/gi, "starport"],
  [/\bharbor\b/gi, "starport"],
  [/\bsmuggler's\b/gi, "rogue pilot's"],
  [/\bsmugglers\b/gi, "rogue pilots"],
  [/\bsmuggler\b/gi, "rogue pilot"],
  [/\bwax seals\b/gi, "data tags"],
  [/\bwax seal\b/gi, "data tag"],
  [/\bcounterfeit crates\b/gi, "corrupted pods"],
  [/\bcounterfeit crate\b/gi, "corrupted pod"],
  [/\bcrates\b/gi, "cargo pods"],
  [/\bcrate\b/gi, "cargo pod"],
  [/\bundergrowth\b/gi, "subspace static"],
  [/\bcoastal route\b/gi, "orbital route"],
  [/\bdeparting ship\b/gi, "departing shuttle"],
  [/\bsupplier code\b/gi, "beacon code"],
  [/\bwreck\b/gi, "derelict hull"],
  [/\bmirrorbark\b/gi, "cipher relay"],
  [/\bheadkeeper's\b/gi, "relay chief's"],
  [/\bheadkeeper\b/gi, "relay chief"],
  [/\brope bridges\b/gi, "tether links"],
  [/\bbridges\b/gi, "relay links"],
  [/\bbridge\b/gi, "relay link"],
  [/\bislands\b/gi, "planets"],
  [/\bisland\b/gi, "planet"],
  [/\bdetective\b/gi, "navigator"],
  [/\bkingdom\b/gi, "star sector"],
  [/\bstrongbox\b/gi, "data vault"],
  [/\btreasure\b/gi, "credits"],
  [/\btribute\b/gi, "credit transfer"],
];

function matchCase(source, target) {
  if (!source) return target;
  if (source === source.toUpperCase()) return target.toUpperCase();
  if (source[0] === source[0].toUpperCase()) return target[0].toUpperCase() + target.slice(1);
  return target;
}

export function cleanGameCopy(text) {
  if (typeof text !== "string" || !text) return text;
  let result = text;
  for (const [pattern, replacement] of TEXT_REPLACEMENTS) {
    result = result.replace(pattern, (matched) => matchCase(matched, replacement));
  }
  return result;
}

export function presentMission(mission) {
  if (!mission) return mission;
  return {
    ...mission,
    title: cleanGameCopy(mission.title),
    introduction: cleanGameCopy(mission.introduction),
  };
}
