import { LANGUAGES } from "../game/constants.js";

export default function LanguageSelector({ value, onChange, availableKeys }) {
  const options = availableKeys?.length
    ? LANGUAGES.filter((l) => availableKeys.includes(l.key))
    : LANGUAGES;

  return (
    <label className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-mist">
      <span>Runtime</span>
      <select
        className="hud-field w-auto py-1.5 px-3 text-xs font-mono"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((l) => (
          <option key={l.key} value={l.key} className="bg-cosmos text-starlight">
            {l.label}
          </option>
        ))}
      </select>
    </label>
  );
}
