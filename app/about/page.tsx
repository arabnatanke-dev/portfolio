import type { Metadata } from "next";
import { AboutPage } from "../components/AboutPage";

export const metadata: Metadata = {
  title: "About",
  description: "Product-minded full-stack developer focused on useful, lasting digital work.",
};

/** Renders the extended personal and professional introduction. */
export default function About() {
  return <AboutPage />;
}
