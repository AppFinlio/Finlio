import { Dashboard } from "./dashboard";

/** The picture under the hero's words: the whole month on the Finlio dashboard. */
export function Surface() {
  return (
    <section className="mk-surface-wrap" aria-label="The Finlio dashboard">
      <div className="mk-surface"><Dashboard /></div>
    </section>
  );
}
