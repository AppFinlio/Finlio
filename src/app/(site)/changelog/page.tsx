import type { Metadata } from "next";
import Image from "next/image";
import { Phone } from "@/components/mk/phone";
import { UPDATES, type Update } from "@/lib/changelog";

export const metadata: Metadata = {
  title: "Changelog — Finlio",
  description: "New features and updates on Finlio, as we build it.",
};

const spell = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export default function ChangelogPage() {
  return (
    <div className="cl">
      <header className="cl-head">
        <h1>Changelog</h1>
        <p>New features and updates on Finlio, as we build it.</p>
      </header>
      {UPDATES.map((update, i) => (
        <Entry key={update.id} update={update} first={i === 0} />
      ))}
    </div>
  );
}

function Entry({ update, first }: { update: Update; first: boolean }) {
  return (
    <article className="cl-entry" id={update.id} aria-labelledby={`${update.id}-title`}>
      <div className="cl-side">
        <h2 id={`${update.id}-title`}>
          <a href={`#${update.id}`}>{update.title}</a>
        </h2>
        <time dateTime={update.date}>{spell.format(new Date(update.date))}</time>
      </div>
      <div className="cl-body">
        <Picture update={update} eager={first} />
        <p>{update.intro}</p>
        <ol>
          {update.points.map((point) => (
            <li key={point.name}><b>{point.name}:</b> {point.text}</li>
          ))}
        </ol>
        {update.improvements ? <Notes title="Other improvements" notes={update.improvements} /> : null}
        {update.fixes ? <Notes title="Fixes" notes={update.fixes} /> : null}
      </div>
    </article>
  );
}

function Picture({ update, eager }: { update: Update; eager: boolean }) {
  const { picture } = update;
  return (
    <div className="cl-picture" style={{ background: update.color }}>
      {"screens" in picture
        ? picture.screens.map((screen) => <Phone key={screen} screen={screen} />)
        : picture.cuts.map((cut) => (
            <div className="cl-cut" key={cut.src}>
              <Image src={cut.src} alt={cut.alt} width={cut.width} height={cut.height} sizes="340px" preload={eager} />
            </div>
          ))}
    </div>
  );
}

function Notes({ title, notes }: { title: string; notes: string[] }) {
  return (
    <>
      <h3>{title}</h3>
      <ul>
        {notes.map((note) => <li key={note}>{note}</li>)}
      </ul>
    </>
  );
}
