import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard | AIRO Essentials",
  description: "Admin management dashboard",
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-charcoal text-alabaster antialiased">
        {children}
      </body>
    </html>
  );
}