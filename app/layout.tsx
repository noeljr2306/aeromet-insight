import "./globals.css";
import { Geist } from "next/font/google";
import { Toaster } from "sonner";

const geist = Geist({
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className={geist.className}>
        <Toaster richColors position="top-right" />
        {children}
      </body>
    </html>
  );
}
