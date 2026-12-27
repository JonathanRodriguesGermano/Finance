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
  title: "Finance Control",
  description:
    "Have complete control over your spending in the palm of your hand... by Germano ",
  icons: {
    icon: "/financeLogo.svg",
  },
  openGraph: {
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Finance Control",
      },
    ],
    title: "Finance Control",
    description: "Manage your finances with ease",
    url: "https://finance-control.vercel.app",
    siteName: "Finance Control",
    locale: "pt-BR",
    type: "website",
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
