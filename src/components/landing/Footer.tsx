import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-300 py-16 px-6">
      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <div className="text-center md:text-right space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 group mb-4">
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-2 rounded-xl font-black text-2xl shadow-lg group-hover:scale-110 transition-transform">
                ي
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black text-white" style={{ fontFamily: 'var(--font-cairo)' }}>
                  يُمناك
                </span>
                <span className="text-xs text-orange-400 font-medium">رؤية طموحة</span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              ذكاء اصطناعي يحلل بصمتك التعليمية<br />
              لرحلة تعليمية فريدة تتكيف معك
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-right">
            <h3 className="text-white font-bold mb-4" style={{ fontFamily: 'var(--font-cairo)' }}>
              روابط سريعة
            </h3>
            <div className="space-y-2">
              <Link href="#vision" className="block hover:text-orange-400 transition-colors">
                الرؤية
              </Link>
              <Link href="#how-it-works" className="block hover:text-orange-400 transition-colors">
                كيف نعمل
              </Link>
              <Link href="#testimonials" className="block hover:text-orange-400 transition-colors">
                قصص النجاح
              </Link>
              <Link href="/register" className="block hover:text-orange-400 transition-colors">
                ابدأ الآن
              </Link>
            </div>
          </div>

          {/* Legal Links */}
          <div className="text-center md:text-right">
            <h3 className="text-white font-bold mb-4" style={{ fontFamily: 'var(--font-cairo)' }}>
              معلومات قانونية
            </h3>
            <div className="space-y-2">
              <Link href="#" className="block hover:text-orange-400 transition-colors">
                سياسة الخصوصية
              </Link>
              <Link href="#" className="block hover:text-orange-400 transition-colors">
                الشروط والأحكام
              </Link>
              <Link href="#" className="block hover:text-orange-400 transition-colors">
                اتصل بنا
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-400">
              © 2026 يُمناك. جميع الحقوق محفوظة. صُنع بـ <span className="text-orange-400">❤️</span> في المملكة العربية السعودية
            </p>

            {/* Signature */}
            <p className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600" style={{ fontFamily: 'var(--font-cairo)' }}>
              يُمناك.. رؤية طموحة، لرحلة تعليمية فريدة
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
