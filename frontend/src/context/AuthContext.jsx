import { createContext, useState, useMemo, useEffect, useRef } from "react";
import { getMe } from "../services/authService.js";
import { clearProgressCache } from "../game/progression.js";
import { DEMO_TOKEN, getDemoUser } from "../services/demoAdapter.js";

export const AuthContext = createContext(null);

function bootstrapSession() {
  const savedToken = localStorage.getItem("codeverse_token");
  if (savedToken) {
    // Clear legacy auto-demo sessions so live DB auth is used unless Demo was explicitly chosen
    if (savedToken === DEMO_TOKEN && localStorage.getItem("codeverse_demo_explicit") !== "1") {
      localStorage.removeItem("codeverse_token");
      localStorage.removeItem("codeverse_user");
      localStorage.removeItem("codeverse_demo_signed_out");
      return { token: null, user: null };
    }
    try {
      const savedUser = localStorage.getItem("codeverse_user");
      return { token: savedToken, user: savedUser ? JSON.parse(savedUser) : null };
    } catch {
      return { token: savedToken, user: null };
    }
  }
  return { token: null, user: null };
}

export function AuthProvider({ children }) {
  const initial = useMemo(() => bootstrapSession(), []);
  const [token, setToken] = useState(initial.token);
  const [user, setUser] = useState(initial.user);
  const [profileError, setProfileError] = useState(false);
  const profileVersion = useRef(0);

  useEffect(() => {
    let active = true;
    const version = profileVersion.current;
    if (token) {
      getMe()
        .then((fetchedUser) => {
          if (active && version === profileVersion.current && fetchedUser) {
            setUser(fetchedUser);
            localStorage.setItem("codeverse_user", JSON.stringify(fetchedUser));
          }
        })
        .catch((err) => {
          if (active && version === profileVersion.current) {
            if (err?.code === "UNAUTHORIZED" || err?.code === "INVALID_TOKEN" || err?.code === "USER_NOT_FOUND") {
              localStorage.removeItem("codeverse_token");
              localStorage.removeItem("codeverse_user");
              localStorage.removeItem("codeverse_demo_explicit");
              clearProgressCache();
              setToken(null);
              setUser(null);
              return;
            }
            setProfileError(true);
          }
        });
    }
    return () => {
      active = false;
    };
  }, [token]);

  const value = useMemo(
    () => ({
      user,
      token,
      isDemo: token === DEMO_TOKEN,
      profileError,
      setUser: (updatedUser) => {
        profileVersion.current++;
        setProfileError(false);
        setUser(updatedUser);
        if (updatedUser) {
          localStorage.setItem("codeverse_user", JSON.stringify(updatedUser));
        } else {
          localStorage.removeItem("codeverse_user");
        }
      },
      isAuthenticated: Boolean(token),
      setSession: (nextToken, nextUser) => {
        profileVersion.current++;
        setProfileError(false);
        localStorage.removeItem("codeverse_demo_signed_out");
        localStorage.removeItem("codeverse_demo_explicit");
        localStorage.setItem("codeverse_token", nextToken);
        if (nextUser) {
          localStorage.setItem("codeverse_user", JSON.stringify(nextUser));
        }
        setToken(nextToken);
        setUser(nextUser || null);
      },
      enterDemo: () => {
        profileVersion.current++;
        setProfileError(false);
        const demoUser = getDemoUser();
        localStorage.removeItem("codeverse_demo_signed_out");
        localStorage.setItem("codeverse_demo_explicit", "1");
        localStorage.setItem("codeverse_token", DEMO_TOKEN);
        localStorage.setItem("codeverse_user", JSON.stringify(demoUser));
        clearProgressCache();
        setToken(DEMO_TOKEN);
        setUser(demoUser);
      },
      logout: () => {
        profileVersion.current++;
        setProfileError(false);
        localStorage.setItem("codeverse_demo_signed_out", "1");
        localStorage.removeItem("codeverse_demo_explicit");
        localStorage.removeItem("codeverse_token");
        localStorage.removeItem("codeverse_user");
        clearProgressCache();
        setToken(null);
        setUser(null);
      },
    }),
    [user, token, profileError]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
