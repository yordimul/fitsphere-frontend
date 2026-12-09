import "./globals.css";

export const metadata = {
  title: "FitSphere",
  description: "Gym Management System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-900 antialiased">{children}</body>
    </html>
  );
}