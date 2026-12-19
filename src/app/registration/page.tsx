import { pageMeta } from "@/lib/seo";
import RegistrationBody from "./body";

export const metadata = pageMeta({
  title: "Registration and Fee",
  description:
    "Registration categories, fee structure and payment instructions for ICONICA 2027.",
  path: "/registration/",
});

export default function Registration() {
  return <RegistrationBody />;
}
