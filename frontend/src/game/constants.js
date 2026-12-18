// Judge0 language IDs are resolved on the backend; the client only sends these keys.
export const LANGUAGES = [
  { key: "cpp", label: "C++17", monaco: "cpp" },
  { key: "python", label: "Python 3", monaco: "python" },
  { key: "java", label: "Java", monaco: "java" },
  { key: "c", label: "C (GCC)", monaco: "c" },
];
export const DIFFICULTIES = ["apprentice", "journeyman", "master"];
export const DIFFICULTY_LABELS = {
  apprentice: "Cadet",
  journeyman: "Navigator",
  master: "Commander",
};
export const DEFAULT_LEVELS_PER_ISLAND = 5;
