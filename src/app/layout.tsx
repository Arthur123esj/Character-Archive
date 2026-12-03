import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getCurrentUser, isAdminEmail } from "@/lib/auth";

export const metadata: Metadata = {
  title: {
    default: "Character Archive",
    template: "%s | Character Archive",
  },
  description: "Crie, organize e compartilhe personagens, universos e histórias.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getCurrentUser();

  return (
    <html lang="pt-BR">
      <body>
        <SiteHeader isAuthenticated={Boolean(user)} isAdmin={Boolean(user && isAdminEmail(user.email))} />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
