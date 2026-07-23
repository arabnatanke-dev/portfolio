import type { Metadata } from "next";
import { ContactPage } from "../components/ContactPage";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a conversation about a React, Next.js or full-stack web project.",
};

/** Renders direct contact options and project-fit guidance. */
export default function Contact() {
  return <ContactPage />;
}
