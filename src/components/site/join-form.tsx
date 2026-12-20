"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { AREAS, HIRING_EMAIL, type Area } from "@/lib/team";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** A web address, with or without the https:// in front. */
const ADDRESS = /^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i;
const MOST_LETTERS = 1000;

const EMPTY = { name: "", email: "", link: "", message: "" };
type Field = keyof typeof EMPTY | "area";
type Wrong = Partial<Record<Field, string>>;
const ORDER: Field[] = ["name", "email", "area", "link", "message"];

function check(answers: typeof EMPTY, areas: Area[]): Wrong {
  const wrong: Wrong = {};
  if (!answers.name.trim()) wrong.name = "Enter your name";
  if (!EMAIL.test(answers.email.trim())) wrong.email = "Enter a valid email, like you@example.com";
  if (areas.length === 0) wrong.area = "Pick at least one";
  if (answers.link.trim() && !ADDRESS.test(answers.link.trim())) wrong.link = "Enter a web address, like yoursite.com";
  if (!answers.message.trim()) wrong.message = "Tell us a little, even one line";
  return wrong;
}

/** The "Join our team" form. Where it goes is set in lib/team.ts. */
export function JoinForm() {
  const [answers, setAnswers] = useState(EMPTY);
  const [areas, setAreas] = useState<Area[]>([]);
  const [wrong, setWrong] = useState<Wrong>({});
  const [done, setDone] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const fix = (field: Field) => setWrong((now) => ({ ...now, [field]: undefined }));

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next = check(answers, areas);
    setWrong(next);
    const first = ORDER.find((field) => next[field]);
    if (first) {
      form.current?.querySelector<HTMLElement>(first === "area" ? "#join-area button" : `#join-${first}`)?.focus();
      return;
    }
    if (HIRING_EMAIL) {
      const subject = `Joining Finlio: ${answers.name.trim()}`;
      const body = [
        answers.message.trim(),
        `Would like to work on: ${areas.join(", ")}`,
        answers.link.trim() && `Work: ${answers.link.trim()}`,
        `${answers.name.trim()}\n${answers.email.trim()}`,
      ];
      window.location.href = `mailto:${HIRING_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.filter(Boolean).join("\n\n"))}`;
    }
    setDone(true);
  };

  if (done) {
    return (
      <div className="jn-form jn-done" role="status">
        <h2>{HIRING_EMAIL ? "One more tap" : `Thanks, ${answers.name.trim().split(/\s+/)[0]}`}</h2>
        <p>
          {HIRING_EMAIL
            ? "Your email app has your application, ready to go. Press send there and it’s on its way to us."
            : "We’re not taking applications yet, so nothing you typed was sent or saved. Please come back soon."}
        </p>
        <Link href="/" className="auth-btn is-dark">Back to Finlio</Link>
        <button type="button" className="auth-text" onClick={() => setDone(false)}>Go back to the form</button>
      </div>
    );
  }

  const input = (field: keyof typeof EMPTY) => ({
    id: `join-${field}`,
    value: answers[field],
    "aria-invalid": Boolean(wrong[field]),
    "aria-describedby": wrong[field] ? `join-${field}-error` : undefined,
    onChange: (event: { target: { value: string } }) => {
      setAnswers((now) => ({ ...now, [field]: event.target.value }));
      fix(field);
    },
  });

  return (
    // The fields have no `name`, so a form sent before the page is ready can't put them in the address.
    <form ref={form} className="jn-form" onSubmit={submit} noValidate>
      <div className="jn-pair">
        <Row field="name" label="Name" wrong={wrong}>
          <input {...input("name")} type="text" autoComplete="name" maxLength={100} placeholder="Your name" />
        </Row>
        <Row field="email" label="Email" wrong={wrong}>
          <input {...input("email")} type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} placeholder="you@example.com" />
        </Row>
      </div>

      <div className="auth-field" id="join-area" role="group" aria-labelledby="join-area-label" aria-describedby={wrong.area ? "join-area-error" : undefined}>
        <span className="jn-label" id="join-area-label">What would you like to work on?</span>
        <div className="jn-areas">
          {AREAS.map((area) => {
            const on = areas.includes(area);
            return (
              <button
                key={area}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setAreas((now) => (on ? now.filter((a) => a !== area) : [...now, area]));
                  fix("area");
                }}
              >
                {area}
              </button>
            );
          })}
        </div>
        {wrong.area ? <p id="join-area-error" className="auth-error">{wrong.area}</p> : null}
      </div>

      <Row field="link" label="Your work" note="Optional" wrong={wrong}>
        <input {...input("link")} type="url" inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} placeholder="Portfolio, GitHub or LinkedIn" />
      </Row>

      <Row field="message" label="What would you make better in Finlio?" wrong={wrong}>
        <textarea {...input("message")} rows={5} maxLength={MOST_LETTERS} placeholder="One thing you’d change first, and why" />
      </Row>

      <button type="submit" className="auth-btn is-dark">Send application</button>
    </form>
  );
}

function Row({ field, label, note, wrong, children }: { field: Field; label: string; note?: string; wrong: Wrong; children: ReactNode }) {
  return (
    <div className="auth-field">
      <label htmlFor={`join-${field}`}>{label}{note ? <span>{note}</span> : null}</label>
      {children}
      {wrong[field] ? <p id={`join-${field}-error`} className="auth-error">{wrong[field]}</p> : null}
    </div>
  );
}
