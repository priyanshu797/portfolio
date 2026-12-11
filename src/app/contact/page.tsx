import type { Metadata } from "next";
import ContactContent from "@/components/contact/ContactContent";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Priyanshu Shukla — open to opportunities in AI Engineering, Generative AI, LLM applications and intelligent software systems.",
};

export default function ContactPage() {
  return <ContactContent />;
}
