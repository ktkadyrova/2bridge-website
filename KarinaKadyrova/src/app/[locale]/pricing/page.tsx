import { getDictionary } from '../../../i18n/dictionaries'
import Navbar from '../../../../components/Navbar'
import Footer from '../../../../components/Footer'
import CTASection from '../../../../components/CTASection'
import { CheckCircle, Info, Zap, Shield, HelpCircle, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default async function PricingPage({ params }: { params: { locale: string } }) {
    const { locale } = await params;
    const dictionary = await getDictionary(locale);

    const p = dictionary.Pricing;
    const indexP = dictionary.Index.pricing;

    return (
        <>
            <Navbar dict={dictionary.Navbar} locale={locale} />

            <main className="pt-24 min-h-screen bg-slate-50/50 dark:bg-slate-950">

                <section className="relative pt-20 pb-16 overflow-hidden">
                    <div className="container mx-auto px-4 max-w-7xl relative text-center">
                        <h1 className="text-4xl md:text-6xl font-bold font-heading text-slate-900 dark:text-white mb-6">
                            {p.title}
                        </h1>
                        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
                            {p.subtitle}
                        </p>
                    </div>
                </section>

                <section className="pb-24">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
                            {indexP.plans.map((plan: any, idx: number) => (
                                <div
                                    key={idx}
                                    className={`relative flex flex-col p-6 sm:p-8 rounded-[2.5rem] bg-white dark:bg-slate-900 transition-all duration-300 shadow-xl border
                                        ${plan.popularLabel
                                            ? 'border-primary ring-4 ring-primary/5 lg:scale-105 z-10'
                                            : 'border-slate-100 dark:border-slate-800 hover:border-primary/20'
                                        }`}
                                >
                                    {plan.popularLabel && (
                                        <div className="absolute -top-5 left-0 right-0 flex justify-center">
                                            <span className="bg-primary text-white text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
                                                {plan.popularLabel}
                                            </span>
                                        </div>
                                    )}

                                    <div className="mb-8">
                                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{plan.name}</h3>
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-5xl font-black text-slate-900 dark:text-white">{plan.price}</span>
                                            <span className="text-slate-400 font-medium">{plan.unit}</span>
                                        </div>
                                        {plan.save && (
                                            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 text-sm font-bold">
                                                <Zap className="w-4 h-4" />
                                                {plan.save}
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-4 mb-10 flex-1">
                                        {p.commonFeatures.map((feature: string, fIdx: number) => (
                                            <div key={fIdx} className="flex items-start gap-3">
                                                <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                                                <span className="text-slate-600 dark:text-slate-400 text-sm">{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <Link
                                        href="#booking"
                                        className={`w-full py-4 rounded-2xl font-bold text-center transition-all
                                            ${plan.popularLabel
                                                ? 'bg-primary text-white hover:bg-cta hover:shadow-xl hover:shadow-primary/20'
                                                : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200'
                                            }`}
                                    >
                                        Выбрать план
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-24 bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800">
                    <div className="container mx-auto px-4 max-w-4xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold font-heading text-slate-900 dark:text-white">
                                {p.faq.title}
                            </h2>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
                            {p.faq.items.map((item: any, idx: number) => (
                                <div key={idx} className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800">
                                    <div className="flex items-center gap-3 mb-4">
                                        <HelpCircle className="w-6 h-6 text-primary" />
                                        <h4 className="text-lg font-bold text-slate-900 dark:text-white">{item.q}</h4>
                                    </div>
                                    <p className="text-slate-600 dark:text-slate-400 pl-9 leading-relaxed">
                                        {item.a}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <div className="mt-24">
                    <CTASection dict={dictionary.Index.cta} />
                </div>
            </main>

            <Footer dict={dictionary.Footer} navDict={dictionary.Navbar} locale={locale} />
        </>
    )
}
