'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Play } from 'lucide-react';

export default function DidgarLuxuryMVP() {
  const [dark, setDark] = useState(false);
  const [lang, setLang] = useState('fa');

  return (
    <div className={dark ? 'bg-[#0f1724] text-white' : 'bg-white text-slate-800'}>
      <header className="sticky top-0 z-40 backdrop-blur-sm bg-opacity-60 border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center shadow-lg">
              <span className="font-bold">دی</span>
            </div>
            <div>
              <div className="text-lg font-semibold">دیدگر</div>
              <div className="text-xs text-slate-500">پلتفرم تحلیل ویدئوهای آموزشی — نسخه لاکچری</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang(lang === 'fa' ? 'en' : 'fa')}
              className="px-3 py-2 rounded-md border hover:shadow-sm"
            >
              {lang === 'fa' ? 'EN' : 'FA'}
            </button>

            <button
              onClick={() => setDark(!dark)}
              className="p-2 rounded-md border hover:bg-slate-50/40"
              aria-label="Toggle theme"
            >
              {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <a
              href="#get-started"
              className="ml-2 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-600 to-sky-500 text-white shadow-lg"
            >
              <Play className="w-4 h-4" />
              {lang === 'fa' ? 'شروع سریع' : 'Get Started'}
            </a>
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              {lang === 'fa' ? (
                <><span className="block">دیدگر —</span> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-sky-500">تحلیل و ترجمهٔ نوین</span></>
              ) : (
                <>Didgar — <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-sky-500">Next-level Video Analysis</span></>
              )}
            </h1>

            <p className="text-lg text-slate-500 max-w-xl">
              {lang === 'fa'
                ? 'پلتفرمی جهانی برای تحلیل عمیق ویدئوهای آموزشی با گزارش‌های علمی، همگام‌سازی لب و تولید زیرنویس حرفه‌ای.'
                : 'A global platform for deep video analysis — scientific reports, lip-sync translation, and professional subtitles.'}
            </p>

            <div className="flex gap-4">
              <a href="#demo" className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-indigo-600 text-white shadow-lg">
                {lang === 'fa' ? 'مشاهده دمو' : 'View demo'}
              </a>

              <a href="#features" className="inline-flex items-center gap-3 px-6 py-3 rounded-full border">
                {lang === 'fa' ? 'امکانات' : 'Features'}
              </a>
            </div>

            <div className="mt-6 flex gap-6">
              <div className="p-4 rounded-xl bg-slate-50 shadow">
                <div className="text-2xl font-bold">{lang === 'fa' ? '۹۵٪' : '95%'}</div>
                <div className="text-sm text-slate-500">{lang === 'fa' ? 'دقت تشخیص' : 'Accuracy'}</div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 shadow">
                <div className="text-2xl font-bold">{lang === 'fa' ? '۱۰۰۰+' : '1k+'}</div>
                <div className="text-sm text-slate-500">{lang === 'fa' ? 'ویدئو تحلیل‌شده' : 'Videos analyzed'}</div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-100">
              <div className="bg-gradient-to-r from-indigo-600 to-sky-500 p-4">
                <div className="flex items-center justify-between">
                  <div className="text-white text-sm font-medium">{lang === 'fa' ? 'پخش ویدئو' : 'Video Player'}</div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                </div>
              </div>

              <div className="p-6 bg-white">
                <div className="aspect-video rounded-xl bg-slate-900 flex items-center justify-center text-white">
                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20 rounded-full bg-indigo-600 flex items-center justify-center mb-4">
                      <Play className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-sm opacity-80">{lang === 'fa' ? 'دموی پخش' : 'Demo playback'}</div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3">
                  <div className="text-center">
                    <div className="text-xl font-bold">92%</div>
                    <div className="text-xs text-slate-500">{lang === 'fa' ? 'دقت گفتار' : 'Speech Accuracy'}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold">88%</div>
                    <div className="text-xs text-slate-500">{lang === 'fa' ? 'کیفیت محتوا' : 'Content Quality'}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold">95%</div>
                    <div className="text-xs text-slate-500">{lang === 'fa' ? 'اعتبار علمی' : 'Scientific Validity'}</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: lang === 'fa' ? 'ترجمه لایو' : 'Live Translation', desc: lang === 'fa' ? 'زبان‌های متعدد، همگام‌سازی لب و حفظ احساسات.' : 'Multi-language, lip-sync and emotion-aware.' },
            { title: lang === 'fa' ? 'آنالیز علمی' : 'Scientific Analysis', desc: lang === 'fa' ? 'گزارش‌های دقیق و معیارهای آموزشی.' : 'Precise reports and educational metrics.' },
            { title: lang === 'fa' ? 'ایمن و مقیاس‌پذیر' : 'Secure & Scalable', desc: lang === 'fa' ? 'رمزگذاری، حساب‌های سازمانی و SLA.' : 'Encryption, enterprise accounts, and SLAs.' },
          ].map((f, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 * idx }} className="p-6 rounded-xl border bg-white shadow">
              <div className="text-xl font-semibold mb-2">{f.title}</div>
              <div className="text-sm text-slate-500">{f.desc}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="demo" className="max-w-7xl mx-auto px-6 py-12">
        <div className="rounded-2xl bg-gradient-to-br from-slate-50 to-white p-6 shadow-lg border">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-sm text-slate-500">{lang === 'fa' ? 'داشبورد نمونه' : 'Sample dashboard'}</div>
              <div className="text-2xl font-bold">{lang === 'fa' ? 'خلاصهٔ کلی تحلیل' : 'Analysis summary'}</div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-xs text-slate-500">{lang === 'fa' ? 'به‌روز:' : 'Updated:'} 2025-09-28</div>
              <button className="px-3 py-2 rounded-md border">{lang === 'fa' ? 'صادرات' : 'Export'}</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-white shadow-sm">
              <div className="text-sm text-slate-500">{lang === 'fa' ? 'جلسات' : 'Sessions'}</div>
              <div className="text-2xl font-bold">1,234</div>
            </div>
            <div className="p-4 rounded-lg bg-white shadow-sm">
              <div className="text-sm text-slate-500">{lang === 'fa' ? 'میانگین دقت' : 'Avg accuracy'}</div>
              <div className="text-2xl font-bold">92%</div>
            </div>
            <div className="p-4 rounded-lg bg-white shadow-sm">
              <div className="text-sm text-slate-500">{lang === 'fa' ? 'مؤسسات' : 'Institutions'}</div>
              <div className="text-2xl font-bold">50+</div>
            </div>
          </div>
        </div>
      </section>

      <footer className="mt-12 py-8 border-t">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm text-slate-500">© 2025 Didgar — All rights reserved.</div>
      </footer>
    </div>
  );
}
