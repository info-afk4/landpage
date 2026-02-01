import type { Metadata } from "next";
import { Tajawal, Cairo } from "next/font/google";
import "./globals.css";

const tajawal = Tajawal({
  weight: ['300', '400', '500', '700', '800', '900'],
  subsets: ['arabic'],
  variable: '--font-tajawal',
  display: 'swap',
});

const cairo = Cairo({
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  subsets: ['arabic'],
  variable: '--font-cairo',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "يُمناك - رؤية طموحة، لرحلة تعليمية فريدة",
  description: "ذكاء اصطناعي يحلل بصمتك التعليمية، ليقدم لك ما تحتاجه فعلاً، وليس ما يدرسه الجميع",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${tajawal.variable} ${cairo.variable}`}>
      <body className={`${tajawal.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
