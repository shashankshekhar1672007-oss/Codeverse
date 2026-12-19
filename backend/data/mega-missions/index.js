const SLUGS = [
  "array-archipelago",
  "stringwood-forest",
  "linked-isles",
  "stack-queue-depths",
  "sorting-sands",
  "searching-peaks",
  "recursion-realm",
  "tree-of-secrets",
  "graphbound-kingdom",
  "dynamic-programming-dimension",
];

const banks = SLUGS.map((slug) => require("./" + slug));

module.exports = { SLUGS, banks };
