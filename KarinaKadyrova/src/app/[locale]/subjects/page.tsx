import { getDictionary } from '../../../i18n/dictionaries'
import Navbar from '../../../../components/Navbar'
import Footer from '../../../../components/Footer'
import CTASection from '../../../../components/CTASection'
import { Book, GraduationCap, ArrowRight, Search, Palette, Binary, Atom, Globe, History, Languages, Shield } from 'lucide-react'
import Link from 'next/link'

export default async function SubjectsPage({ params }: { params: { locale: string } }) {
    const { locale } = await params;
    const dictionary = await getDictionary(locale);

    const s = dictionary.Subjects;
    const indexD = dictionary.Index.directions;

    const iconsMap: { [key: string]: any } = {
        'Математика': Binary,
        'Физика': Atom,
        'Химия': Atom,
        'Армянский язык': Languages,
        'История': History,
        'Русский язык': Languages,
        'Обществознание': Globe,
        'Английский': Globe,
        'Информатика': Binary,
        'Biologia': Atom,
    };

    return (
        <>
            <Navbar dict={dictionary.Navbar} locale={locale} />

            <main className="pt-24 min-h-screen bg-slate-50/50 dark:bg-slate-950">

                <section className="relative pt-20 pb-16 overflow-hidden text-center">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <h1 className="text-4xl md:text-6xl font-bold font-heading text-slate-900 dark:text-white mb-6">
                            {s.title}
                        </h1>
                        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
                            {s.subtitle}
                        </p>
                    </div>
                </section>

                <section className="pb-24">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                            {indexD.items.map((dir: any, idx: number) => (
                                <div key={idx} className="space-y-8">
                                    <div className="flex flex-col gap-2">
                                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary w-fit font-bold text-sm">
                                            {idx === 0 ? '🇦🇲' : '🇷🇺'} {idx === 0 ? s.directions.armenian.title : s.directions.russian.title}
                                        </div>
                                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{dir.title}</h2>
                                        <p className="text-slate-500 dark:text-slate-400">{dir.desc}</p>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {dir.subjects.map((subject: string, sIdx: number) => {
                                            const Icon = iconsMap[subject] || Book;
                                            return (
                                                <div key={sIdx} className="group p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
                                                    <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center mb-4 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                                        <Icon className="w-6 h-6" />
                                                    </div>
                                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{subject}</h3>
                                                    <button className="text-sm font-bold text-primary inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                                                        {dir.btn} <ArrowRight className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-24 bg-primary/5 border-y border-primary/10 mb-24">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
                            <div className="space-y-4">
                                <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center">
                                    <Shield className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold">Проверенная программа</h3>
                                <p className="text-slate-600 dark:text-slate-400">Соответствует стандартам МОНКС РА и ФГОС РФ. Постоянно обновляем материалы.</p>
                            </div>
                            <div className="space-y-4">
                                <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center">
                                    <GraduationCap className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold">Лучшие преподаватели</h3>
                                <p className="text-slate-600 dark:text-slate-400">Специалисты по каждому предмету с опытом подготовки к экзаменам от 5 лет.</p>
                            </div>
                            <div className="space-y-4 sm:col-span-2 md:col-span-1">
                                <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center">
                                    <Globe className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold">Любой язык обучения</h3>
                                <p className="text-slate-600 dark:text-slate-400">Занимайтесь на том языке, на котором вам предстоит сдавать экзамены.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <CTASection dict={dictionary.Index.cta} />
            </main>

            <Footer dict={dictionary.Footer} navDict={dictionary.Navbar} locale={locale} />
        </>
    )
}
