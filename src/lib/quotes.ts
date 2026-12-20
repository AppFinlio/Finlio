export type Quote = {
  text: string;
  name: string;
  /** What they do and where, like "Teacher, Chennai". */
  about: string;
  /** A square picture in public/, like "/quotes/name.jpg". Without one a grey circle shows. */
  photo?: string;
};

/** Stand-ins. Replace them with words real customers have said and agreed to have shown here. */
export const QUOTES: Quote[] = [
  {
    text: "Customer quote goes here: one or two sentences about how Finlio changed the way their household handles money.",
    name: "Customer name",
    about: "Role, City",
  },
  {
    text: "Second customer quote goes here: what they found out about their spending in the first month.",
    name: "Second customer",
    about: "Role, City",
  },
  {
    text: "Third customer quote goes here: the goal they saved for, and what helped them get there.",
    name: "Third customer",
    about: "Role, City",
  },
];
