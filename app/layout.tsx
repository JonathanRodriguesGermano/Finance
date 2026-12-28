import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/ui/themes";
import type { Metadata, Viewport } from "next";
import { Mulish } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const mulish = Mulish({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#09090B",
  colorScheme: "dark",
  interactiveWidget: "resizes-content",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://finance-livid-theta.vercel.app"),
  title: "Finance AI",
  description: "Acompanhe seus gastos, receitas e investimentos.",
  icons: {
    icon: "/financeLogo.svg",
  },
  openGraph: {
    images: [
      {
        url: "/capa/capa-link.jpeg",
        width: 1200,
        height: 630,
        alt: "Finance AI — Suas finanças, sem ruído.",
      },
    ],
    title: "Finance AI",
    description: "Acompanhe seus gastos, receitas e investimentos.",
    url: "https://finance-livid-theta.vercel.app",
    siteName: "Finance AI",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Finance AI",
    description: "Acompanhe seus gastos, receitas e investimentos.",
    images: ["/capa/capa-link.jpeg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${mulish.variable} ${mulish.className} dark min-h-dvh antialiased`}
    >
      <body className="flex min-h-dvh flex-col bg-background text-foreground">
        <ClerkProvider
          appearance={{
            theme: dark,
          }}
        >
          <div className="flex min-h-dvh flex-col">{children}</div>
        </ClerkProvider>

        <Toaster />
      </body>
    </html>
  );
}
