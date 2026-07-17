import "./globals.css";

export const metadata = {
  title: "Nexora",
  description: "Community ideas platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
