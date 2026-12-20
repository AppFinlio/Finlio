import { notFound } from "next/navigation";

/** Any address with no page. With two layouts, Next can't pick one for its own 404. */
export default function Missing() {
  notFound();
}
