import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Character Archive | Suas criações, seus mundos, suas histórias",
  description:
    "Crie, organize e compartilhe personagens, universos e histórias. Um espaço para dar vida às suas ideias.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
