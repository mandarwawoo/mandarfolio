import "./globals.css";
import { portfolioData } from "@/data/portfolio";

export const metadata = {
  title: `${portfolioData.name} — ${portfolioData.role}`,
  description: portfolioData.bio
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
