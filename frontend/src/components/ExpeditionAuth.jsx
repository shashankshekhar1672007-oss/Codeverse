import { AlertCircle, ArrowLeft, Orbit } from "lucide-react";
import { Link } from "react-router-dom";

export function ExpeditionAuth({ variant, title, introduction, error, children, alternate }) {
  const isNew = variant === "register";

  return (
    <div className="min-h-[calc(100svh-4rem)] pt-16 grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <figure className="relative min-h-[260px] lg:min-h-full overflow-hidden border-b lg:border-b-0 lg:border-r border-starlight/10">
        <img
          src="/assets/scenes/orbital-airlock.jpg"
          alt="Orbital observation bay overlooking a ringed planet"
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(0deg, rgba(5,7,13,0.92) 0%, rgba(5,7,13,0.45) 45%, rgba(5,7,13,0.25) 100%)",
          }}
        />
        <figcaption className="relative h-full flex flex-col justify-end p-6 sm:p-10 space-y-2">
          <span className="telemetry-kicker text-solar-light">
            <Orbit size={15} aria-hidden="true" />
            {isNew ? "New Explorer" : "Welcome Back"}
          </span>
          <strong className="display-title text-3xl sm:text-5xl font-bold text-starlight">
            {isNew ? "Start Your Journey" : "Resume Your Progress"}
          </strong>
          <span className="font-mono text-xs text-mist">
            {isNew ? "10 WORLDS · 87 CODING MISSIONS" : "CODEVERSE · UNIVERSE OF CODING"}
          </span>
        </figcaption>
      </figure>

      <section className="flex items-center justify-center p-6 sm:p-10">
        <div className="hud-panel hud-reticles w-full max-w-md p-6 sm:p-8 space-y-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-mist hover:text-starlight no-underline"
          >
            <ArrowLeft size={14} aria-hidden="true" /> Back to Home
          </Link>

          <header className="space-y-2 border-b border-starlight/10 pb-4">
            <p className="telemetry-kicker text-ion">
              {isNew ? "Account Setup" : "Account Login"}
            </p>
            <h1 className="display-title text-3xl sm:text-4xl font-bold text-starlight">{title}</h1>
            <p className="text-sm text-mist">{introduction}</p>
          </header>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3 rounded-md bg-crimson/15 border border-crimson/40 text-sm text-starlight"
            >
              <AlertCircle size={17} className="text-crimson shrink-0 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {children}

          <p className="text-center font-mono text-xs text-mist pt-2 border-t border-starlight/10">
            {alternate}
          </p>
        </div>
      </section>
    </div>
  );
}
