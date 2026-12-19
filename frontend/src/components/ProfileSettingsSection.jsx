import { useState } from "react";
import { LogOut, Mail, ShieldCheck, SlidersHorizontal, User, Volume2, VolumeX } from "lucide-react";
import { useAuth } from "../hooks/useAuth.js";
import { GamePopup } from "./GamePopup.jsx";
import { getSoundVolume, isSoundMuted, setSoundMuted, setSoundVolume, soundFx } from "../utils/soundFx.js";

function formatJoinDate(value) {
  if (!value) return "Active Session";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Active Session";
  return date.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

export function ProfileSettingsSection({ player }) {
  const { logout, isDemo } = useAuth();
  const [muted, setMuted] = useState(() => isSoundMuted());
  const [volumePct, setVolumePct] = useState(() => Math.round(getSoundVolume() * 100));
  const [confirmSignOut, setConfirmSignOut] = useState(false);

  const effectiveMuted = muted || volumePct === 0;

  function toggleMute() {
    const nextMuted = !effectiveMuted;
    setMuted(nextMuted);
    setSoundMuted(nextMuted);
    if (!nextMuted) {
      if (volumePct === 0) {
        setVolumePct(80);
        setSoundVolume(0.8);
      }
      soundFx.coin();
    }
  }

  function handleVolumeChange(event) {
    const pct = Number(event.target.value);
    setVolumePct(pct);
    setSoundVolume(pct / 100);
    if (pct === 0) {
      setMuted(true);
      setSoundMuted(true);
    } else if (muted) {
      setMuted(false);
      setSoundMuted(false);
    }
  }

  function testAudio() {
    if (effectiveMuted) {
      const restored = volumePct > 0 ? volumePct : 80;
      setMuted(false);
      setSoundMuted(false);
      setVolumePct(restored);
      setSoundVolume(restored / 100);
    }
    soundFx.coin();
  }

  const emailDisplay = player?.email || (isDemo ? "astravega@demo.codeverse" : "Unavailable");

  return (
    <>
      <GamePopup
        open={confirmSignOut}
        onClose={() => setConfirmSignOut(false)}
        accent="solar"
        ariaLabel="Confirm sign out"
      >
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-crimson/15 border border-crimson/40 text-crimson flex items-center justify-center shrink-0">
              <LogOut size={20} aria-hidden="true" />
            </div>
            <div>
              <p className="telemetry-kicker text-solar-light">Account Session</p>
              <h3 className="display-title text-2xl font-bold text-starlight">Sign Out?</h3>
            </div>
          </div>

          <p className="text-sm text-mist leading-relaxed">
            You are signed in as <strong className="text-starlight">{player?.username}</strong>.{" "}
            {isDemo
              ? "Your local demo progress remains saved on this browser."
              : "Your progress and gear stay synced to your account."}
          </p>

          <div className="flex flex-wrap justify-end gap-2.5 pt-2">
            <button
              type="button"
              className="btn-airlock py-2 px-4 text-xs"
              onClick={() => setConfirmSignOut(false)}
            >
              Cancel
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg bg-crimson/20 border border-crimson/60 text-starlight hover:bg-crimson/35 hover:border-crimson px-4 py-2 font-heading text-xs font-semibold transition-all"
              onClick={() => {
                setConfirmSignOut(false);
                logout();
              }}
            >
              <LogOut size={14} aria-hidden="true" />
              <span>Confirm Sign Out</span>
            </button>
          </div>
        </div>
      </GamePopup>

      <div className="grid lg:grid-cols-2 gap-6 items-stretch">
        {/* Settings Panel */}
        <section className="hud-panel p-6 flex flex-col justify-between space-y-5" aria-labelledby="profile-settings-title">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="telemetry-kicker text-ion">
                  <SlidersHorizontal size={14} aria-hidden="true" /> Preferences
                </p>
                <h2 id="profile-settings-title" className="display-title text-2xl sm:text-3xl font-bold text-starlight mt-0.5">
                  Settings
                </h2>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full border font-mono text-[11px] uppercase tracking-wider ${
                  effectiveMuted
                    ? "bg-void/70 border-starlight/15 text-mist"
                    : "bg-emerald/15 border-emerald/40 text-emerald"
                }`}
              >
                {effectiveMuted ? "Muted" : `Audio ${volumePct}%`}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-void/70 border border-starlight/10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-lg bg-ion/15 border border-ion/35 text-ion flex items-center justify-center shrink-0">
                    {effectiveMuted ? <VolumeX size={17} aria-hidden="true" /> : <Volume2 size={17} aria-hidden="true" />}
                  </span>
                  <div>
                    <p className="font-heading text-sm font-semibold text-starlight">Game Sound Effects</p>
                    <p className="text-xs text-mist">UI clicks, test pass chimes, coins & reward fanfare</p>
                  </div>
                </div>

                <button
                  type="button"
                  data-mute-toggle="true"
                  onClick={toggleMute}
                  className={effectiveMuted ? "btn-airlock py-1.5 px-3.5 text-xs" : "btn-solar py-1.5 px-3.5 text-xs"}
                  aria-pressed={!effectiveMuted}
                >
                  {effectiveMuted ? <VolumeX size={14} aria-hidden="true" /> : <Volume2 size={14} aria-hidden="true" />}
                  <span>{effectiveMuted ? "Unmute Audio" : "Mute Audio"}</span>
                </button>
              </div>

              <div className="space-y-2 pt-2 border-t border-starlight/10">
                <div className="flex items-center justify-between font-mono text-xs">
                  <label htmlFor="sound-volume-bar" className="text-mist uppercase tracking-wider text-[10px]">
                    Master Sound Level
                  </label>
                  <span className="text-starlight">{effectiveMuted ? "0%" : `${volumePct}%`}</span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    id="sound-volume-bar"
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={effectiveMuted ? 0 : volumePct}
                    onChange={handleVolumeChange}
                    className="w-full accent-solar cursor-pointer"
                    aria-label="Master sound level"
                  />
                  <button
                    type="button"
                    data-mute-toggle="true"
                    onClick={testAudio}
                    className="btn-airlock py-1 px-3 text-[11px] shrink-0"
                  >
                    Test
                  </button>
                </div>
              </div>
            </div>
          </div>

          <p className="font-mono text-[11px] text-mist">
            Audio settings are saved automatically on this browser.
          </p>
        </section>

        {/* Account Panel */}
        <section className="hud-panel p-6 flex flex-col justify-between space-y-5" aria-labelledby="profile-account-title">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="telemetry-kicker text-solar-light">
                  <ShieldCheck size={14} aria-hidden="true" /> Session
                </p>
                <h2 id="profile-account-title" className="display-title text-2xl sm:text-3xl font-bold text-starlight mt-0.5">
                  Account
                </h2>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-ion/15 border border-ion/35 font-mono text-[10px] uppercase tracking-wider text-ion">
                {isDemo ? "Demo Explorer" : "Verified"}
              </span>
            </div>

            <dl className="grid sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-lg bg-void/70 border border-starlight/10">
                <dt className="font-mono text-[10px] uppercase tracking-widest text-mist flex items-center gap-1.5">
                  <User size={11} aria-hidden="true" /> Username
                </dt>
                <dd className="font-heading text-sm font-semibold text-starlight mt-1 truncate">
                  {player?.username || "Explorer"}
                </dd>
              </div>
              <div className="p-3.5 rounded-lg bg-void/70 border border-starlight/10">
                <dt className="font-mono text-[10px] uppercase tracking-widest text-mist flex items-center gap-1.5">
                  <Mail size={11} aria-hidden="true" /> Email
                </dt>
                <dd className="font-mono text-xs text-starlight mt-1.5 truncate" title={emailDisplay}>
                  {emailDisplay}
                </dd>
              </div>
              <div className="p-3.5 rounded-lg bg-void/70 border border-starlight/10">
                <dt className="font-mono text-[10px] uppercase tracking-widest text-mist">Account Mode</dt>
                <dd className="font-mono text-xs text-ion mt-1">
                  {isDemo ? "Offline Demo Mode" : "MongoDB Atlas Sync"}
                </dd>
              </div>
              <div className="p-3.5 rounded-lg bg-void/70 border border-starlight/10">
                <dt className="font-mono text-[10px] uppercase tracking-widest text-mist">Joined</dt>
                <dd className="font-mono text-xs text-starlight mt-1">
                  {formatJoinDate(player?.createdAt)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="pt-2 border-t border-starlight/10 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[11px] text-mist">
              {isDemo ? "Switch to an account anytime by signing out." : "Sign out safely from this device."}
            </span>
            <button
              type="button"
              onClick={() => setConfirmSignOut(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-crimson/15 border border-crimson/45 text-starlight hover:bg-crimson/30 hover:border-crimson px-4 py-2 font-heading text-xs font-semibold transition-all"
            >
              <LogOut size={14} aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </section>
      </div>
    </>
  );
}
