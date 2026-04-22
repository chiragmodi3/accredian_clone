export const metadata = {
  title: "Accredian Clone",
  description: "Accredian Landing Page",
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}