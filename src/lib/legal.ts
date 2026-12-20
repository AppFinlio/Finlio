/*
 * The facts the Terms, Privacy and Refund pages need from you. While any of them is missing, they say they're
 * a draft and leave that line out. Have a lawyer read the pages before you fill in `inForce`.
 */
export const LEGAL: {
  /** The person or company behind Finlio, as registered. */
  operator: string | null;
  /** Where people write about their data or these terms. */
  email: string | null;
  /** The city whose courts settle a dispute. */
  courts: string | null;
  /** The day the pages start to count, as year-month-day. */
  inForce: string | null;
} = {
  operator: null,
  email: null,
  courts: null,
  inForce: null,
};

export const IS_DRAFT = Object.values(LEGAL).some((fact) => fact === null);

/** How many days after a first payment someone can ask for all of it back. Yours to decide. */
export const REFUND_DAYS = 7;
