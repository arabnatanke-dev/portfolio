import type { Metadata } from "next";
import { ResumePage } from "../components/ResumePage";

export const metadata: Metadata = {
  title: "Resume",
  description: "Skills, experience and capabilities of full-stack developer Abdulla Chukhray.",
};

/** Renders the web version of the professional resume. */
export default function Resume() {
  return <ResumePage />;
}
