import { getDictionary } from '../../../i18n/dictionaries'
import Navbar from '../../../../components/Navbar'
import Footer from '../../../../components/Footer'
import CTASection from '../../../../components/CTASection'
import { Award, Target, Heart, Users, CheckCircle2, ShieldCheck, Sparkles, Quote } from 'lucide-react'
import Image from 'next/image'

export default async function AboutPage({ params }: { params: { locale: string } }) {
    const { locale } = await params;
    const dictionary = await getDictionary(locale);

    const a = dictionary.About;

    return (
        <>
            <Navbar dict={dictionary.Navbar} locale={locale} />

            <main className="pt-24 min-h-screen bg-white dark:bg-slate-950">

                <section className="relative pt-24 pb-20 overflow-hidden">
                    <div className="absolute top-0 inset-x-0 h-[40rem] bg-gradient-to-b from-primary/5 via-transparent to-transparent -z-10"></div>
                    <div className="container mx-auto px-4 max-w-7xl relative text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-sm mb-6">
                            <Sparkles className="w-4 h-4" />
                            О проекте
                        </div>
                        <h1 className="text-4xl md:text-7xl font-bold font-heading text-slate-900 dark:text-white mb-8 max-w-4xl mx-auto leading-tight">
                            {a.title}
                        </h1>
                        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
                            {a.subtitle}
                        </p>
                    </div>
                </section>

                <section className="pb-24">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
                            {a.stats.map((stat: any, idx: number) => (
                                <div key={idx} className="text-center p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                                    <div className="text-3xl sm:text-4xl md:text-5xl font-black text-primary mb-2">{stat.value}</div>
                                    <div className="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-medium">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-24 bg-slate-900 overflow-hidden relative">
                    <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
                    <div className="container mx-auto px-4 max-w-6xl relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                            <div className="relative">
                                <div className="aspect-square bg-gradient-to-br from-primary to-cta rounded-[2.5rem] sm:rounded-[3rem] rotate-3"></div>
                                <div className="absolute inset-0 flex items-center justify-center p-8 sm:p-12">
                                    <Quote className="w-16 h-16 sm:w-24 sm:h-24 text-white/20 absolute top-6 left-6 sm:top-8 sm:left-8" />
                                    <p className="text-xl sm:text-2xl md:text-3xl text-white font-medium leading-relaxed italic relative z-10">
                                        "{a.mission.text}"
                                    </p>
                                </div>
                            </div>
                            <div className="text-white space-y-8">
                                <h2 className="text-4xl md:text-5xl font-bold font-heading">{a.mission.title}</h2>
                                <div className="space-y-6">
                                    <div className="flex items-start gap-4 p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm">
                                        <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center shrink-0">
                                            <Target className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-xl mb-1">Экспертное сообщество</h4>
                                            <p className="text-white/60">Соединяем вас с профессионалами, влюбленными в свой предмет.</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4 p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm">
                                        <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center shrink-0">
                                            <Heart className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-xl mb-1">Любовь к ученикам</h4>
                                            <p className="text-white/60">Создаем комфортную и поддерживающую атмосферу.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-24">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-bold font-heading text-slate-900 dark:text-white mb-6">
                                {a.values.title}
                            </h2>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8">
                            {a.values.items.map((val: any, idx: number) => {
                                const Icons = [CheckCircle2, ShieldCheck, Award];
                                const Icon = Icons[idx % Icons.length];
                                return (
                                    <div key={idx} className="p-10 rounded-[2.5rem] bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 hover:border-primary/20 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                        <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                                            <Icon className="w-8 h-8" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{val.title}</h3>
                                        <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">{val.desc}</p>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </section>

                <div className="bg-slate-50 dark:bg-slate-900/50 py-24 mb-24">
                    <CTASection dict={dictionary.Index.cta} />
                </div>
            </main>

            <Footer dict={dictionary.Footer} navDict={dictionary.Navbar} locale={locale} />
        </>
    )
}
