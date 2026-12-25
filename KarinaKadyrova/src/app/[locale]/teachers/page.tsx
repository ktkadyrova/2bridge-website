import { getTeachers, Teacher } from '../../../../lib/data'
import { getDictionary } from '../../../i18n/dictionaries'
import Navbar from '../../../../components/Navbar'
import Footer from '../../../../components/Footer'
import TeacherCard from '../../../../components/TeacherCard'
import CTASection from '../../../../components/CTASection'
import { Search, Filter, BookOpen, Star, ShieldCheck } from 'lucide-react'

export default async function TeachersPage({ params }: { params: { locale: string } }) {
    const { locale } = await params;
    const dictionary = await getDictionary(locale);
    const teachers = await getTeachers();

    const t = dictionary.Teachers;

    return (
        <>
            <Navbar dict={dictionary.Navbar} locale={locale} />

            <main className="pt-24 min-h-screen bg-slate-50/50 dark:bg-slate-950">

                <section className="relative pt-16 pb-20 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent -z-10"></div>
                    <div className="container mx-auto px-4 max-w-7xl relative">
                        <div className="max-w-3xl">
                            <h1 className="text-4xl md:text-6xl font-bold font-heading text-slate-900 dark:text-white mb-6 animate-in slide-in-from-bottom-4 duration-500">
                                {t.title}
                            </h1>
                            <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed animate-in slide-in-from-bottom-6 duration-700">
                                {t.subtitle}
                            </p>

                            <div className="flex flex-col md:flex-row gap-4 max-w-2xl animate-in slide-in-from-bottom-8 duration-1000">
                                <div className="relative flex-1">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                    <input
                                        type="text"
                                        placeholder={t.searchPlaceholder}
                                        className="w-full pl-12 pr-4 py-4 rounded-2xl border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 border focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all shadow-sm"
                                    />
                                </div>
                                <button className="flex items-center justify-center gap-2 px-8 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 transition-colors shadow-sm">
                                    <Filter className="w-5 h-5" />
                                    {t.allSubjects}
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="pb-24">
                    <div className="container mx-auto px-4 max-w-7xl">
                        {teachers.length > 0 ? (
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                                {teachers.map((teacher) => (
                                    <TeacherCard key={teacher.id} teacher={teacher} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm">
                                <p className="text-xl text-slate-500">Преподаватели пока не найдены. Попробуйте изменить параметры поиска.</p>
                            </div>
                        )}
                    </div>
                </section>

                <section className="py-24 bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800 mb-24">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 dark:text-white mb-4">
                                {t.stats.title}
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            {t.stats.items.map((stat: any, idx: number) => {
                                const Icons = [Star, ShieldCheck, BookOpen];
                                const Icon = Icons[idx % Icons.length];
                                return (
                                    <div key={idx} className="flex flex-col items-center text-center group">
                                        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                            <Icon className="w-8 h-8 text-primary" />
                                        </div>
                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 px-4">
                                            {stat.title}
                                        </h3>
                                        <p className="text-slate-600 dark:text-slate-400 max-w-xs mx-auto">
                                            {stat.desc}
                                        </p>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </section>

                <CTASection dict={dictionary.Index.cta} />
            </main>

            <Footer dict={dictionary.Footer} navDict={dictionary.Navbar} locale={locale} />
        </>
    )
}
