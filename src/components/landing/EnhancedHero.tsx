"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const headlines = [
  "وداعاً للتعليم التقليدي.. أهلاً بالتجربة التي تفهمك وتتكيف مع إيقاعك الخاص.",
  "نحن لا نعيد لك ما تعرفه، بل نبحث عن الفجوات الخفية في تعلّمك لنجعلها نقاط قوتك القادمة.",
  "ذكاء اصطناعي يحلل بصمتك التعليمية، ليقدم لك ما تحتاجه فعلاً، وليس ما يدرسه الجميع.",
  "يُمناك.. نحن معك لتتجاوز جسر قياس بثقة وبمنهجية صُممت لك وحدك.",
];

const images = [
  { src: "/01.png", alt: "Student 1" },
  { src: "/02.png", alt: "Student 2" },
  { src: "/03.png", alt: "Student 3" },
];

export default function EnhancedHero() {
  const [currentHeadline, setCurrentHeadline] = useState(0);
  const [currentImage, setCurrentImage] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);

      setTimeout(() => {
        setCurrentHeadline((prev) => (prev + 1) % headlines.length);
        setCurrentImage((prev) => (prev + 1) % images.length);
        setIsVisible(true);
      }, 500);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-orange-50/30 to-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #f97316 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Right Side: Image with Creative Blob Effect */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative w-full max-w-md mx-auto aspect-square">

              {/* Watercolor Blob Backgrounds - Layered */}
              <div className="absolute inset-0 -z-10">
                {/* Blob 1 */}
                <div
                  className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-br from-orange-200/40 to-orange-100/30 blur-3xl opacity-70"
                  style={{
                    borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
                    animation: 'morph 8s ease-in-out infinite',
                  }}
                />
                {/* Blob 2 */}
                <div
                  className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-orange-300/30 to-orange-50/40 blur-2xl opacity-60"
                  style={{
                    borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%',
                    animation: 'morph 10s ease-in-out infinite reverse',
                  }}
                />
                {/* Blob 3 */}
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-br from-orange-100/20 to-orange-200/30 blur-3xl opacity-50"
                  style={{
                    borderRadius: '40% 60% 50% 50% / 60% 40% 60% 50%',
                    animation: 'morph 12s ease-in-out infinite',
                  }}
                />
              </div>

              {/* Morphing Liquid Shape Container for Images */}
              <div className="relative w-full h-full">
                {images.map((image, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-1000 ${
                      currentImage === index && isVisible
                        ? 'opacity-100 scale-100'
                        : 'opacity-0 scale-95'
                    }`}
                    style={{
                      borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
                      animation: currentImage === index ? 'gentleMorph 6s ease-in-out infinite' : 'none',
                      overflow: 'hidden',
                    }}
                  >
                    <div className="relative w-full h-full">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover"
                        priority={index === 0}
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Subtle Glow Effect */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-orange-400/10 to-transparent rounded-full blur-2xl pointer-events-none"
                style={{
                  animation: 'pulse 4s ease-in-out infinite',
                }}
              />
            </div>
          </div>

          {/* CSS Animations */}
          <style jsx>{`
            @keyframes morph {
              0%, 100% {
                border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
              }
              25% {
                border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%;
              }
              50% {
                border-radius: 55% 45% 45% 55% / 55% 45% 55% 45%;
              }
              75% {
                border-radius: 40% 60% 50% 50% / 60% 40% 60% 50%;
              }
            }

            @keyframes gentleMorph {
              0%, 100% {
                border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
                transform: rotate(0deg);
              }
              33% {
                border-radius: 40% 60% 50% 50% / 60% 40% 60% 50%;
                transform: rotate(2deg);
              }
              66% {
                border-radius: 50% 50% 60% 40% / 40% 60% 50% 50%;
                transform: rotate(-2deg);
              }
            }

            @keyframes pulse {
              0%, 100% {
                opacity: 0.1;
                transform: scale(1);
              }
              50% {
                opacity: 0.2;
                transform: scale(1.05);
              }
            }
          `}</style>

          {/* Left Side: Content */}
          <div className="order-2 lg:order-1 text-right space-y-8">
            {/* Brand Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-5 py-2 rounded-full shadow-lg">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-sm font-bold">المنصة الأذكى في المملكة</span>
            </div>

            {/* Main Headline - Rotating */}
            <div className="min-h-[150px] relative">
              {headlines.map((headline, index) => (
                <h1
                  key={index}
                  className={`absolute inset-0 font-black leading-relaxed transition-all duration-1000 ${
                    currentHeadline === index && isVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 -translate-y-4'
                  }`}
                  style={{
                    fontSize: 'clamp(1.35rem, 4vw, 2rem)',
                    fontFamily: 'var(--font-cairo)',
                    background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {headline}
                </h1>
              ))}
            </div>

            {/* Value Propositions */}
            <div className="space-y-4 pt-8">
              <ValueProp
                icon="🎯"
                title="سد الفجوات الخفية"
                desc="نكتشف ما لا تعرفه عن نفسك"
              />
              <ValueProp
                icon="🧬"
                title="البصمة التعليمية"
                desc="كل طالب فريد، كل خطة مختلفة"
              />
              <ValueProp
                icon="⚡"
                title="تكيّف ذكي"
                desc="المنصة تتكيف معك، وليس العكس"
              />
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/register"
                className="group relative inline-flex items-center justify-center gap-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <span>ابدأ رحلتك الفريدة</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </Link>

              <Link
                href="#learn-more"
                className="inline-flex items-center justify-center gap-2 border-2 border-slate-300 hover:border-orange-500 text-slate-700 hover:text-orange-600 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300"
              >
                <span>اكتشف كيف نعمل</span>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-6 pt-6 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>تجربة مجانية</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>بدون بطاقة ائتمان</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>إلغاء في أي وقت</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}

function ValueProp({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <div className="flex items-start gap-4 group">
      <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-orange-100 to-orange-50 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform shadow-sm">
        {icon}
      </div>
      <div className="flex-1">
        <h3 className="font-bold text-slate-800 mb-1" style={{ fontFamily: 'var(--font-cairo)' }}>
          {title}
        </h3>
        <p className="text-sm text-slate-600">{desc}</p>
      </div>
    </div>
  );
}
