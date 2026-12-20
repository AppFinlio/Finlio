/*
 * Where applications from /join go. Put an address here and "Send" opens the applicant's email app with
 * everything filled in. While it's null, the form says applications aren't open yet and sends nothing.
 */
export const HIRING_EMAIL: string | null = null;

/** What people can say they'd like to work on. These are kinds of work, not open jobs. */
export const AREAS = ["Design", "Mobile app", "Web", "AI and chat", "Marketing", "Something else"] as const;
export type Area = (typeof AREAS)[number];
