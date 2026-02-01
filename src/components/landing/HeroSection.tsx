import React from "react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
      <div className="w-full md:w-1/2 bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
        <div className="flex justify-between items-center mb-6">
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
            +15% هذا الأسبوع
          </span>
          <h4 className="text-slate-700 font-bold">أداؤك العام</h4>
        </div>

        <div className="relative w-48 h-48 mx-auto mb-8 flex items-center justify-center rounded-full border-[12px] border-slate-100 border-t-green-500 border-r-orange-400">
          <div className="text-center">
            <span className="text-4xl font-bold text-slate-800">85%</span>
            <p className="text-xs text-slate-400">الدقة الكلية</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <StatBox label="البيانات" value="88%" color="text-green-500" />
          <StatBox label="اللفظي" value="78%" color="text-orange-400" />
          <StatBox label="الكمي" value="92%" color="text-green-600" />
        </div>
      </div>

      <div className="w-full md:w-1/2 text-right space-y-6">
        <span className="inline-block bg-yellow-100 text-yellow-700 px-4 py-1.5 rounded-full text-sm font-bold">
          ★ منصة القدرات الأذكى في المملكة
        </span>

        <h1 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight">
          طريقك إلى <span className="text-orange-500">100</span> <br /> في القدرات
        </h1>

        <p className="text-slate-500 text-lg md:text-xl leading-relaxed">
          منصة تحضير القدرات مدعومة بالذكاء الاصطناعي وتحليلات متقدمة لمساعدتك على تحقيق أعلى الدرجات.
        </p>

        <ul className="space-y-3 text-slate-600">
          <ListItem text="10,000+ سؤال حقيقي من الاختبارات السابقة" />
          <ListItem text="تجميعات محدثة يومياً" />
          <ListItem text="تحليل ذكي للأداء مع خريطة حرارية" />
          <ListItem text="شرح تفصيلي بالذكاء الاصطناعي" />
        </ul>

        <Link
          href="/register"
          className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-3.5 rounded-xl font-bold text-lg shadow-lg transition"
        >
          ابدأ تجربتك المجانية - 7 أيام ←
        </Link>
      </div>
    </section>
  );
}

function StatBox({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="bg-yellow-50/50 p-3 rounded-xl">
      <span className="block text-xs text-slate-500 mb-1">{label}</span>
      <span className={`text-xl font-bold ${color}`}>{value}</span>
    </div>
  );
}

function ListItem({ text }: { text: string }) {
  return (
    <li className="flex items-center gap-3">
      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs">
        ✓
      </span>
      {text}
    </li>
  );
}
