export function getActivePlanet(planets, readProgress) {
  let latest = null;
  let completedAt = 0;
  for (const planet of planets) {
    const timestamp = Date.parse(readProgress(planet.id).lastCompletedAt);
    if (timestamp > completedAt) {
      latest = planet;
      completedAt = timestamp;
    }
  }
  return latest ?? planets[0];
}
