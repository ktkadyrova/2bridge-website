import { GraduationCap, Users, Clock, MessageCircle, FolderOpen, Bell, ChevronRight, CheckCircle, ArrowRight, Phone, Mail, MapPin, Instagram, Facebook, Send } from 'lucide-react'
import Link from 'next/link'
import Navbar from '../../../components/Navbar'
import { getDictionary } from '../../i18n/dictionaries'
import TeacherCard from '../../../components/TeacherCard'
import { getPopularTeachers } from '../../../lib/data'
import lessonPreview from '../../../public/images/lesson-preview.png'
import logoKids from '../../../public/images/logo-kids.PNG'
import uchenik1 from '../../../public/images/uchenik1.PNG'
import uchenik2 from '../../../public/images/uchenik2.PNG'
import uchenik3 from '../../../public/images/uchenik3.PNG'

function HeroSection({ dict }: { dict: any }) {
    const studentPhotos = [uchenik1, uchenik2, uchenik3]

    return (
        <section className="relative pt-28 pb-32 md:pt-40 md:pb-48 overflow-hidden">

            <div className="absolute top-0 inset-x-0 h-[40rem] bg-gradient-to-b from-primary/5 via-primary/5 to-transparent dark:from-primary/20 dark:via-primary/10 dark:to-transparent -z-10"></div>

            <div className="absolute top-20 left-10 w-72 h-72 bg-purple-400/30 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen dark:opacity-20 animate-blob pointer-events-none"></div>
            <div className="absolute top-20 right-10 w-72 h-72 bg-yellow-400/30 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen dark:opacity-20 animate-blob animation-delay-2000 pointer-events-none"></div>
            <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-400/30 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen dark:opacity-20 animate-blob animation-delay-4000 pointer-events-none"></div>

            <div className="container mx-auto px-4 max-w-7xl relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                    <div className="flex-1 text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-foreground font-medium text-sm mb-6 border border-primary/20">
                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                            </span>
                            {dict.hero.tag}
                        </div>

                        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold font-heading leading-[1.15] lg:leading-[1.1] tracking-tight mb-8 text-foreground">
                            {dict.hero.title}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cta relative whitespace-normal sm:whitespace-nowrap">
                                {dict.hero.titleAccent}
                                <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary opacity-30 hidden sm:block" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00025 6.99997C25.7535 2.65997 101.998 -2.48402 196.945 2.05797" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </span>
                        </h1>

                        <p className="text-xl text-foreground/70 mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                            {dict.hero.subtitle}
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                            <Link href="#booking" className="w-full sm:w-auto btn-primary text-center text-lg px-8 py-4 shadow-lg shadow-primary/25 hover:shadow-primary/40">
                                {dict.hero.btnTrial}
                            </Link>
                            {/* <Link href="/teachers" className="w-full sm:w-auto btn-secondary bg-transparent dark:text-white dark:border-white/20 dark:hover:bg-white/10 text-center text-lg px-8 py-4">
                                {dict.hero.btnSelect}
                            </Link> */}
                        </div>

                        <div className="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-8 text-foreground/60">
                            <div className="flex items-center gap-2">
                                <Users className="w-5 h-5 text-primary" />
                                <span className="font-medium text-sm sm:text-base">{dict.hero.stats.teachers}</span>
                            </div>
                            <div className="w-px h-8 bg-foreground/10 hidden sm:block"></div>
                            <div className="flex items-center gap-2">
                                <GraduationCap className="w-5 h-5 text-primary" />
                                <span className="font-medium text-sm sm:text-base">{dict.hero.stats.students}</span>
                            </div>
                            <div className="w-px h-8 bg-foreground/10 hidden sm:block"></div>
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-primary" />
                                <span className="font-medium text-sm sm:text-base">{dict.hero.stats.experience}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 relative w-full max-w-lg lg:max-w-xl">
                        <div className="relative aspect-square">

                            <div className="absolute inset-0 rounded-full border border-foreground/5 dark:border-white/10 animate-[spin_60s_linear_infinite]"></div>
                            <div className="absolute inset-8 rounded-full border border-foreground/5 dark:border-white/10 animate-[spin_40s_linear_infinite_reverse]"></div>
                            <div className="absolute inset-20 rounded-full border border-foreground/5 dark:border-white/10 animate-[spin_20s_linear_infinite]"></div>

                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-gradient-to-br from-primary/20 to-cta/20 rounded-[2rem] rotate-6 backdrop-blur-xl border border-white/20 dark:border-white/10"></div>
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-white dark:bg-slate-800 rounded-[2rem] shadow-2xl p-6 flex flex-col justify-between -rotate-3 transition-transform hover:rotate-0 duration-500">

                                <div className="flex items-center gap-2 mb-3">
                                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-11 h-11 rounded-full overflow-hidden bg-white border border-gray-200 dark:border-slate-600 shrink-0 shadow-sm">
                                            <img
                                                src={logoKids.src}
                                                alt="2bridge education"
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-bold text-sm text-foreground leading-tight truncate">
                                                2bridge education
                                            </p>
                                            <p className="text-xs text-foreground/60 truncate">
                                                Онлайн-урок • Zoom / Google Meet
                                            </p>
                                        </div>
                                    </div>
                                    <div className="h-44 sm:h-48 rounded-xl overflow-hidden bg-gray-50 dark:bg-slate-900 border border-gray-200/50 dark:border-slate-700/50">
                                        <img
                                            src={lessonPreview.src}
                                            alt="Онлайн-урок в 2bridge education"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-primary/15 text-primary text-xs font-semibold">
                                            1 на 1
                                        </span>
                                        <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-slate-700 text-foreground/80 text-xs font-medium">
                                            60 мин
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="absolute -top-4 -right-4 bg-white dark:bg-slate-800 p-3 sm:p-4 rounded-2xl shadow-xl animate-bounce duration-[3000ms] hidden sm:block">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                                        <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">Обучение</p>
                                        <p className="font-bold text-foreground">С экспертами</p>
                                    </div>
                                </div>
                            </div>

                            <div className="absolute bottom-10 -left-6 sm:-left-10 bg-white dark:bg-slate-800 p-3 sm:p-4 rounded-2xl shadow-xl animate-pulse delay-700">
                                <div className="flex items-center gap-3">
                                    <div className="flex -space-x-3">
                                        {studentPhotos.map((photo, i) => (
                                            <div key={i} className="w-8 h-8 rounded-full overflow-hidden border-2 border-white dark:border-slate-800 bg-gray-200 dark:bg-slate-600 shrink-0">
                                                <img
                                                    src={photo.src}
                                                    alt={`Ученик ${i + 1}`}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                    <div>
                                        <p className="font-bold text-foreground">50+ учеников</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

function DirectionsSection({ dict, locale }: { dict: any, locale: string }) {
    const gradients = [
        'from-orange-400 to-red-500',
        'from-blue-400 to-indigo-600'
    ];

    return (
        <section className="py-24 bg-background relative overflow-hidden">
            <div className="container mx-auto px-4 max-w-7xl relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold font-heading text-foreground mb-6">
                        {dict.title}
                    </h2>
                    <p className="text-xl text-foreground/60 max-w-2xl mx-auto leading-relaxed">
                        {dict.subtitle}
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                    {dict.items.map((dir: any, idx: number) => (
                        <Link
                            key={idx}
                            href={`/${locale}/subjects?direction=${idx === 0 ? 'armenian' : 'ege'}`}
                            className="group relative rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)]"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${gradients[idx]} opacity-90 transition-opacity duration-500 group-hover:opacity-100`}></div>
                            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20 mix-blend-overlay"></div>

                            <div className="relative p-10 md:p-14 h-full flex flex-col items-start justify-between min-h-[400px]">
                                <div>
                                    <div className="inline-block bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-white font-medium text-sm mb-6 border border-white/20">
                                        {idx === 0 ? '🇦🇲 Armenia' : '🇷🇺 Russia'}
                                    </div>
                                    <h3 className="text-3xl md:text-4xl font-bold font-heading text-white mb-4 leading-tight">{dir.title}</h3>
                                    <p className="text-white/80 text-lg mb-8 max-w-sm leading-relaxed">{dir.desc}</p>

                                    <div className="flex flex-wrap gap-2">
                                        {dir.subjects.slice(0, 3).map((sub: string, i: number) => (
                                            <span key={i} className="bg-white/10 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-lg text-white text-sm">
                                                {sub}
                                            </span>
                                        ))}
                                        {dir.subjects.length > 3 && (
                                            <span className="bg-white/10 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-lg text-white text-sm">
                                                +{dir.subjects.length - 3}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="mt-8 flex items-center gap-3 bg-white text-gray-900 px-6 py-3 rounded-full font-bold group-hover:scale-105 transition-transform duration-300">
                                    {dir.btn} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>

                            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-colors duration-500"></div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}

function FeaturedTeachersSection({ teachers, title, subtitle }: { teachers: any[], title: string, subtitle?: string }) {
    if (!teachers || teachers.length === 0) return null;

    return (
        <section className="py-24 bg-slate-50 dark:bg-slate-900/30">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold font-heading text-foreground mb-6">
                        {title}
                    </h2>
                    {subtitle && <p className="text-xl text-foreground/60 max-w-2xl mx-auto">{subtitle}</p>}
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-center mb-12">
                    {teachers.map((teacher) => (
                        <TeacherCard key={teacher.id} teacher={teacher} />
                    ))}
                </div>
                <div className="text-center">
                    <Link href="/teachers" className="inline-flex items-center gap-2 text-primary font-bold hover:text-primary/80 transition-colors bg-primary/5 px-8 py-4 rounded-2xl group">
                        Все преподаватели <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>
        </section>
    )
}

function HowItWorksSection({ dict }: { dict: any }) {
    const icons = [MessageCircle, Users, GraduationCap, CheckCircle, Clock];

    return (
        <section className="py-24 bg-background relative overflow-hidden">

            <div className="absolute top-1/2 left-0 right-0 h-48 -translate-y-1/2 bg-gradient-to-r from-transparent via-primary/5 to-transparent -skew-y-3 pointer-events-none"></div>

            <div className="container mx-auto px-4 max-w-7xl relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold font-heading text-foreground mb-6">
                        {dict.title}
                    </h2>
                    <p className="text-xl text-foreground/60">{dict.subtitle}</p>
                </div>

                <div className="relative">

                    <div className="hidden md:block absolute top-12 left-20 right-20 h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
                        {dict.steps.map((step: any, idx: number) => {
                            const Icon = icons[idx];
                            return (
                                <div key={idx} className="relative flex flex-col items-center text-center group">
                                    <div className="relative mb-8">
                                        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 shadow-xl flex items-center justify-center relative z-10 transition-transform duration-300 group-hover:-translate-y-2 group-hover:shadow-2xl">
                                            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                                                <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
                                            </div>
                                            <span className="absolute -top-3 -right-3 w-8 h-8 bg-cta text-white text-sm font-bold rounded-full flex items-center justify-center border-4 border-white dark:border-slate-800 shadow-sm">
                                                {idx + 1}
                                            </span>
                                        </div>
                                    </div>
                                    <h3 className="font-bold font-heading text-foreground text-lg mb-3 px-2">{step.title}</h3>
                                    <p className="text-foreground/60 text-sm leading-relaxed">{step.desc}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}

function BenefitsSection({ dict }: { dict: any }) {
    const icons = [GraduationCap, Clock, CheckCircle, MessageCircle, FolderOpen, Bell];

    return (
        <section className="py-24 bg-white dark:bg-slate-900/50">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold font-heading text-foreground mb-6">
                        {dict.title}
                    </h2>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {dict.items.map((b: any, idx: number) => {
                        const Icon = icons[idx];
                        return (
                            <div key={idx} className="group p-8 rounded-3xl bg-background border border-gray-100 dark:border-slate-800 hover:border-primary/20 dark:hover:border-primary/20 hover:shadow-xl dark:hover:shadow-black/50 transition-all duration-300 hover:-translate-y-1">
                                <div className="w-14 h-14 rounded-2xl bg-primary/10 group-hover:bg-primary group-hover:text-white transition-colors duration-300 flex items-center justify-center mb-6">
                                    <Icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                                </div>
                                <h3 className="font-bold font-heading text-foreground text-xl mb-3">{b.title}</h3>
                                <p className="text-foreground/60 leading-relaxed">{b.desc}</p>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

function PricingSection({ dict, locale }: { dict: any, locale: string }) {
    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold font-heading text-foreground mb-6">
                        {dict.title}
                    </h2>
                    <p className="text-xl text-foreground/70 max-w-2xl mx-auto">{dict.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 max-w-6xl mx-auto items-stretch">
                    {dict.plans.map((plan: any, idx: number) => (
                        <div
                            key={idx}
                            className={`relative p-6 sm:p-8 rounded-[2rem] bg-white dark:bg-slate-800 transition-all duration-300 flex flex-col
                                ${plan.popularLabel
                                    ? 'shadow-2xl lg:scale-105 border-2 border-cta z-10'
                                    : 'shadow-lg border border-gray-100 dark:border-slate-700 hover:shadow-xl hover:-translate-y-1'
                                }
                            `}
                        >
                            {plan.popularLabel && (
                                <div className="absolute -top-5 left-0 right-0 flex justify-center">
                                    <span className="bg-cta text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-lg shadow-cta/20">
                                        {plan.popularLabel}
                                    </span>
                                </div>
                            )}

                            <h3 className="font-bold font-heading text-foreground text-2xl mb-2">{plan.name}</h3>
                            <div className="flex items-baseline gap-1 mb-6">
                                <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                                <span className="text-foreground/50 text-sm font-medium">{plan.unit}</span>
                            </div>

                            <div className="space-y-4 mb-8 flex-1">
                                <div className="flex items-center gap-3 text-foreground/80">
                                    <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/40 flex items-center justify-center shrink-0">
                                        <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                                    </div>
                                    <span className="text-sm">Индивидуальный подход</span>
                                </div>
                                <div className="flex items-center gap-3 text-foreground/80">
                                    <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/40 flex items-center justify-center shrink-0">
                                        <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                                    </div>
                                    <span className="text-sm">Отчёт после каждого урока</span>
                                </div>
                                {plan.save && (
                                    <div className="flex items-center gap-3 text-green-600 font-bold bg-green-50 dark:bg-green-900/20 p-3 rounded-xl">
                                        <div className="w-6 h-6 rounded-full bg-green-200 dark:bg-green-900 flex items-center justify-center shrink-0">
                                            <Bell className="w-3.5 h-3.5 text-green-700 dark:text-green-400" />
                                        </div>
                                        <span className="text-sm">{plan.save}</span>
                                    </div>
                                )}
                            </div>

                            <Link
                                href="#booking"
                                className={`w-full block text-center py-4 rounded-xl font-bold transition-all duration-300 mt-auto ${plan.popularLabel
                                    ? 'bg-cta text-white hover:bg-blue-600 shadow-lg shadow-cta/30'
                                    : 'bg-gray-100 dark:bg-slate-700 text-foreground hover:bg-gray-200 dark:hover:bg-slate-600'
                                    }`}
                            >
                                Выбрать
                            </Link>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Link href={`/${locale}/pricing`} className="group inline-flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors bg-primary/5 px-6 py-3 rounded-full">
                        {dict.viewAll} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>
        </section>
    )
}

function FAQSection({ dict }: { dict: any }) {
    return (
        <section className="py-24 bg-white dark:bg-slate-900/50">
            <div className="container mx-auto px-4 max-w-3xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold font-heading text-foreground mb-6">
                        {dict.title}
                    </h2>
                </div>

                <div className="space-y-4">
                    {dict.items.map((faq: any, idx: number) => (
                        <details key={idx} className="group border border-gray-100 dark:border-slate-800 rounded-3xl bg-background overflow-hidden transition-all duration-300 open:shadow-lg open:border-primary/20 dark:open:border-primary/20">
                            <summary className="flex items-center justify-between cursor-pointer font-bold text-lg text-foreground p-6 list-none select-none hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                                {faq.q}
                                <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center group-open:bg-primary group-open:text-white transition-all duration-300 group-open:rotate-180">
                                    <ChevronRight className="w-5 h-5 transition-transform" />
                                </div>
                            </summary>
                            <div className="px-6 pb-6 pt-0 text-foreground/70 leading-relaxed border-t border-transparent group-open:border-gray-100 dark:group-open:border-slate-800/50">
                                <div className="pt-4 animate-in slide-in-from-top-2 duration-200">
                                    {faq.a}
                                </div>
                            </div>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    )
}

import CTASection from '../../../components/CTASection'

import Footer from '../../../components/Footer'

export default async function HomePage({ params }: { params: { locale: string } }) {
    const { locale } = await params;
    const dictionary = await getDictionary(locale as 'ru' | 'hy');
    const teachers = await getPopularTeachers();

    return (
        <>
            <Navbar dict={dictionary.Navbar} locale={locale} />
            <main>
                <HeroSection dict={dictionary.Index} />
                <DirectionsSection dict={dictionary.Index.directions} locale={locale} />
                {/* <FeaturedTeachersSection teachers={teachers} title={dictionary.Teachers.title} subtitle={dictionary.Teachers.subtitle} /> */}
                <HowItWorksSection dict={dictionary.Index.howItWorks} />
                <BenefitsSection dict={dictionary.Index.benefits} />
                <PricingSection dict={dictionary.Index.pricing} locale={locale} />
                <FAQSection dict={dictionary.Index.faq} />
                <CTASection dict={dictionary.Index.cta} />
            </main>
            <Footer dict={dictionary.Footer} navDict={dictionary.Navbar} locale={locale} />
        </>
    )
}


