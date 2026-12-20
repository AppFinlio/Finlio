import { FinlioMark } from "@/components/site/logo";
import { Reveal } from "@/components/site/reveal";
import { Faq } from "@/components/ui/faq";

const ITEMS = [
  {
    id: "data",
    question: "Where is my data kept?",
    answer: "On your phone. Sharing a copy to the cloud is off until you turn it on yourself.",
  },
  {
    id: "bank",
    question: "Does Finlio connect to my bank?",
    answer: "Not yet. You add payments yourself, and Finlio works out the category from the name.",
  },
  {
    id: "export",
    question: "Can I take my data out?",
    answer: "Yes. Pick a start and end date in your profile and export those payments as a spreadsheet file.",
  },
  {
    id: "phones",
    question: "Is it for iPhone or Android?",
    answer: "Both. Finlio is made to work the same way on each.",
  },
  {
    id: "trial",
    question: "What happens after the trial?",
    answer: "Pro and Family start with 7 free days. Cancel before they end and you pay nothing.",
  },
];

export function MkQuestions() {
  return (
    <section className="mk-questions section-anchor" id="questions">
      <div className="mk-band mk-questions-grid">
        <Reveal>
          <h2 className="mk-section-title mk-left">
            <span className="t-stagger-line t-stagger-line--1">Fair questions</span>
            <span className="t-stagger-line t-stagger-line--2">about your money.</span>
          </h2>
        </Reveal>
        <Faq accent="#141414" avatar={<FinlioMark size={22} />} defaultValue="data" items={ITEMS} />
      </div>
    </section>
  );
}
