import { useState, useEffect } from "react";
import { PLANETS } from "../data/planets.js";
import { getIslands } from "../services/gameService.js";

let catalogue = [];
let owner = null;
let pending = null;

export function clearProgressCache() {
  catalogue = [];
  owner = null;
  pending = null;
  window.dispatchEvent(new Event("codeverse:progress-changed"));
}

export async function refreshProgress() {
  const token = localStorage.getItem("codeverse_token");
  if (!token) {
    catalogue = [];
    owner = null;
    return;
  }
  if (pending && owner === token) return pending;
  if (owner !== token) catalogue = [];
  owner = token;
  pending = getIslands()
    .then((data) => {
      if (owner === token) {
        catalogue = data;
        window.dispatchEvent(new Event("codeverse:progress-changed"));
      }
    })
    .finally(() => {
      pending = null;
    });
  return pending;
}

export function getIslandProgress(planetId) {
  const planet = owner === localStorage.getItem("codeverse_token") ? catalogue.find((i) => i.id === planetId) : null;
  const levels = planet?.levels || [];
  const completed = levels.filter((l) => l.status === "completed").map((l) => l.level);
  const unlocked = levels.filter((l) => l.status !== "locked").map((l) => l.level);
  const totalLevels = planet?.totalLevels ?? PLANETS.find((entry) => entry.id === planetId)?.totalLevels ?? 0;
  return {
    completed,
    unlocked: planet ? unlocked : [1],
    completedCount: completed.length,
    totalLevels,
    isCompleted: totalLevels > 0 && completed.length >= totalLevels,
    lastCompletedAt: planet?.lastCompletedAt,
  };
}

export function getLevelStatus(planetId, level) {
  const p = getIslandProgress(planetId);
  return p.completed.includes(level) ? "completed" : p.unlocked.includes(level) ? "unlocked" : "locked";
}

export function getOverallProgress() {
  const values = PLANETS.map((p) => getIslandProgress(p.id));
  const completedCases = values.reduce((sum, p) => sum + p.completedCount, 0);
  const totalCases = values.reduce((sum, p) => sum + p.totalLevels, 0);
  return {
    completedCases,
    totalCases,
    completedIslands: values.filter((p) => p.isCompleted).length,
    totalIslands: PLANETS.length,
    percentage: totalCases > 0 ? Math.round((100 * completedCases) / totalCases) : 0,
  };
}

export function useProgression(planetId) {
  const read = () => (planetId ? getIslandProgress(planetId) : getOverallProgress());
  const [progress, setProgress] = useState(read);

  useEffect(() => {
    const update = () => setProgress(read());
    update();
    refreshProgress().catch(() => {});
    window.addEventListener("codeverse:progress-changed", update);
    return () => window.removeEventListener("codeverse:progress-changed", update);
  }, [planetId]);

  return progress;
}
