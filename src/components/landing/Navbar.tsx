"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full py-4 px-6 md:px-12 flex items-center justify-between z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <Link href="/" className="flex items-center gap-3 group">
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-2 rounded-xl font-black text-2xl shadow-lg group-hover:scale-110 transition-transform">
          ي
        </div>
        <div className="flex flex-col">
          <span className="text-2xl font-black text-slate-800" style={{ fontFamily: 'var(--font-cairo)' }}>
            يُمناك
          </span>
          <span className="text-xs text-slate-500 font-medium">رؤية طموحة</span>
        </div>
      </Link>

      <nav className="hidden md:flex items-center gap-8 text-slate-700 font-semibold">
        <a href="#vision" className="hover:text-orange-500 transition-colors">الرؤية</a>
        <a href="#how-it-works" className="hover:text-orange-500 transition-colors">كيف نعمل</a>
        <a href="#testimonials" className="hover:text-orange-500 transition-colors">قصص النجاح</a>
      </nav>

      <div className="flex items-center gap-4">
        <Link
          href="/login"
          className="text-slate-700 font-semibold hover:text-orange-500 transition-colors"
        >
          تسجيل الدخول
        </Link>
        <Link
          href="/register"
          className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-2.5 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
        >
          ابدأ الآن
        </Link>
      </div>
    </header>
  );
}
