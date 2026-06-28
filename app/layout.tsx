import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mid Term Exam",
  description:
    "Test your knowledge of Modules 1–7: Orientation, Foundations, What AI Is, Prompting, Markdown/HTML, Code without Coding, and Skills & Connectors.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans min-h-screen bg-[#f8f9fc]">{children}</body>
    </html>
  );
}
