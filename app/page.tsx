import type { Metadata } from "next";
import { HomePage } from "./components/HomePage";

export const metadata: Metadata = {
  title: "Full-Stack Developer",
  description:
    "Full-stack developer building fast, accessible and scalable digital products with React and Next.js.",
};

/** Renders the portfolio home page. */
export default function Home() {
  return <HomePage />;
}
