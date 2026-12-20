"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { DASHBOARD_URL } from "@/lib/links";
import { FinlioMark } from "./logo";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_PASSWORD = 8;
const MAX_PASSWORD = 72;

const COPY = {
  login: {
    title: "Welcome back",
    subtitle: "Log in to see where your money goes.",
    action: "Log in",
    lead: "New to Finlio?",
    other: { label: "Join for free", href: "/signup" },
  },
  signup: {
    title: "Create your account",
    subtitle: "Free to start. No card needed.",
    action: "Join for free",
    lead: "Already have an account?",
    other: { label: "Log in", href: "/login" },
  },
} as const;

/** The email typed so far, so going between "Log in" and "Join" keeps it. Only ever set in the browser. */
let typedEmail = "";

/**
 * Logging in and joining. There are no web accounts yet: nothing typed here is sent or stored, and the last
 * step says so. Connect the real sign-in where `setDone` is called.
 */
export function Auth({ mode }: { mode: keyof typeof COPY }) {
  const copy = COPY[mode];
  const signup = mode === "signup";
  const [email, setEmail] = useState(typedEmail);
  const [password, setPassword] = useState("");
  const [shown, setShown] = useState(false);
  const [wrong, setWrong] = useState({ email: false, password: false });
  const [done, setDone] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next = { email: !EMAIL.test(email.trim()), password: signup ? password.length < MIN_PASSWORD : !password };
    setWrong(next);
    const field = next.email ? emailRef.current : next.password ? passwordRef.current : null;
    if (field) {
      field.focus();
      return;
    }
    finish();
  };

  const finish = () => {
    setPassword("");
    setDone(true);
  };

  return (
    <div className="auth">
      <Link href="/" className="auth-home" aria-label="Finlio home">
        <FinlioMark size={42} />
        Finlio
      </Link>
      <div className="auth-form">
        {done ? (
          <div role="status">
            <h1>Almost ready for you</h1>
            <p className="auth-sub">
              Finlio accounts aren’t open on the web yet. Nothing you typed was sent or saved.
            </p>
            {DASHBOARD_URL ? (
              <>
                <p className="auth-sub">You can try the dashboard now, without one.</p>
                <Link href={DASHBOARD_URL} className="auth-btn is-dark">Try the dashboard</Link>
              </>
            ) : (
              <Link href="/" className="auth-btn is-dark">Back to Finlio</Link>
            )}
            <button type="button" className="auth-text" onClick={() => setDone(false)}>Go back to the form</button>
          </div>
        ) : (
          <>
            <h1>{copy.title}</h1>
            <p className="auth-sub">{copy.subtitle}</p>

            <button type="button" className="auth-btn" onClick={finish}>
              <GoogleLogo />
              Continue with Google
            </button>
            <p className="auth-or"><span>or</span></p>

            {/* The fields have no `name`, so a form sent before the page is ready can't put them in the address. */}
            <form onSubmit={submit} noValidate>
              <div className="auth-field">
                <label htmlFor="auth-email">Email</label>
                <input
                  ref={emailRef}
                  id="auth-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="you@example.com"
                  value={email}
                  aria-invalid={wrong.email}
                  aria-describedby={wrong.email ? "auth-email-error" : undefined}
                  onChange={(event) => {
                    typedEmail = event.target.value;
                    setEmail(event.target.value);
                    setWrong((now) => ({ ...now, email: false }));
                  }}
                />
                {wrong.email ? <p id="auth-email-error" className="auth-error">Enter a valid email, like you@example.com</p> : null}
              </div>

              <div className="auth-field">
                <label htmlFor="auth-password">Password</label>
                <div className="auth-password">
                  <input
                    ref={passwordRef}
                    id="auth-password"
                    type={shown ? "text" : "password"}
                    autoComplete={signup ? "new-password" : "current-password"}
                    autoCapitalize="none"
                    spellCheck={false}
                    maxLength={MAX_PASSWORD}
                    placeholder={signup ? `At least ${MIN_PASSWORD} characters` : "Your password"}
                    value={password}
                    aria-invalid={wrong.password}
                    aria-describedby={wrong.password ? "auth-password-error" : undefined}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      setWrong((now) => ({ ...now, password: false }));
                    }}
                  />
                  <button
                    type="button"
                    aria-label={shown ? "Hide password" : "Show password"}
                    // Keeps the cursor in the field.
                    onPointerDown={(event) => event.preventDefault()}
                    onClick={() => setShown((now) => !now)}
                  >
                    <EyeIcon off={shown} />
                  </button>
                </div>
                {wrong.password ? (
                  <p id="auth-password-error" className="auth-error">
                    {signup ? `Use at least ${MIN_PASSWORD} characters` : "Enter your password"}
                  </p>
                ) : null}
              </div>

              <button type="submit" className="auth-btn is-dark">{copy.action}</button>
            </form>

            <p className="auth-switch">
              {copy.lead} <Link href={copy.other.href}>{copy.other.label}</Link>
            </p>
            {signup ? (
              <p className="auth-legal">
                By joining, you agree to the <Link href="/terms">Terms</Link>. See how your data is kept in <Link href="/privacy">Privacy</Link>.
              </p>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}

function EyeIcon({ off }: { off: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
      {off ? <path d="M4 4l16 16" /> : null}
    </svg>
  );
}

/** Google's four-colour "G", the same paths as the app's button. */
function GoogleLogo() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}
