import Image from "next/image";
import { Reveal } from "@/components/site/reveal";

/** Cut-outs of the app's own cards, captured with the full screens in ./phone. */
const CARDS = [
  {
    file: "days", width: 1059, height: 1203, wide: true,
    title: "See which days cost you",
    text: "Tap any day to see what went out, or swipe back through past months.",
    alt: "The December calendar, with a dot under every day money went out and ₹2,480 for today",
  },
  {
    file: "where", width: 1059, height: 750, wide: true,
    title: "Know where it went",
    text: "Every category, biggest first, with its share of the month.",
    alt: "Rent 42%, food and dining 24%, shopping 13%, travel 9%, bills 7% and other 5%",
  },
  {
    file: "family", width: 1059, height: 729, wide: false,
    title: "Share it with family",
    text: "On the Family plan, see what each person has spent this month.",
    alt: "You ₹35,620, Mom ₹13,740, Dad ₹11,660 and Ananya ₹5,760",
  },
  {
    file: "cloud", width: 1059, height: 156, wide: false,
    title: "It stays on your phone",
    text: "Your payments aren’t uploaded. Sharing to the cloud is a switch, and it starts off.",
    alt: "The Share data to cloud switch, turned off",
  },
  {
    file: "export", width: 1179, height: 1200, wide: false,
    title: "Take it with you",
    text: "Pick two dates and get a file that opens in Excel, Numbers or Google Sheets.",
    alt: "Choosing 1 to 15 December on the export calendar",
  },
];

export function MkBento() {
  return (
    <section className="mk-bento">
      <div className="mk-band">
        <Reveal>
          <h2 className="mk-section-title mk-left">
            <span className="t-stagger-line t-stagger-line--1">And the parts</span>
            <span className="t-stagger-line t-stagger-line--2">you’ll use every week.</span>
          </h2>
        </Reveal>
        <div className="bt-grid">
          {CARDS.map((card) => (
            <article key={card.file} className={`bt-card bt-${card.file} ${card.wide ? "bt-wide" : ""}`}>
              <div className="bt-copy">
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
              <div className="bt-shot">
                <Image src={`/app/${card.file}.png`} alt={card.alt} width={card.width} height={card.height} sizes="(min-width: 900px) 480px, 90vw" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
