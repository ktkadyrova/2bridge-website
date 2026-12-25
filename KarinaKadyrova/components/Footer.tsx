import Link from 'next/link'
import { Instagram, Facebook, Send, Phone, Mail, MapPin } from 'lucide-react'

export default function Footer({ dict, navDict, locale }: { dict: any, navDict: any, locale: string }) {
    return (
        <footer className="bg-slate-900 text-white pt-20 pb-10">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
                    <div className="sm:col-span-2 lg:col-span-5 space-y-6">
                        <Link href={`/${locale}`} className="text-3xl font-bold font-heading text-white">
                            2bridge education
                        </Link>
                        <p className="text-slate-400 text-lg leading-relaxed max-w-md">
                            {dict.desc}
                        </p>
                        <div className="flex items-center gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 group">
                                <Instagram className="w-5 h-5 text-slate-400 group-hover:text-white" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 group">
                                <Facebook className="w-5 h-5 text-slate-400 group-hover:text-white" />
                            </a>
                            <a href="https://t.me/edu_2bridge" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 group">
                                <Send className="w-5 h-5 text-slate-400 group-hover:text-white" />
                            </a>
                        </div>
                    </div>

                    <div className="lg:col-span-2">
                        <h4 className="font-bold text-white text-lg mb-6">{dict.navTitle}</h4>
                        <ul className="grid grid-cols-2 sm:grid-cols-1 gap-4">
                            <li><Link href={`/${locale}/teachers`} className="text-slate-400 hover:text-white transition-colors block py-1">{navDict.teachers}</Link></li>
                            <li><Link href={`/${locale}/subjects`} className="text-slate-400 hover:text-white transition-colors block py-1">{navDict.subjects}</Link></li>
                            <li><Link href={`/${locale}/pricing`} className="text-slate-400 hover:text-white transition-colors block py-1">{navDict.pricing}</Link></li>
                            <li><Link href={`/${locale}/about`} className="text-slate-400 hover:text-white transition-colors block py-1">{navDict.about}</Link></li>
                        </ul>
                    </div>

                    <div className="lg:col-span-2">
                        <h4 className="font-bold text-white text-lg mb-6">{dict.infoTitle}</h4>
                        <ul className="grid grid-cols-2 sm:grid-cols-1 gap-4">
                            <li><Link href={`/${locale}/how-it-works`} className="text-slate-400 hover:text-white transition-colors block py-1">{dict.links.howItWorks}</Link></li>
                            <li><Link href={`/${locale}/faq`} className="text-slate-400 hover:text-white transition-colors block py-1">{dict.links.faq}</Link></li>
                            <li><Link href={`/${locale}/careers`} className="text-slate-400 hover:text-white transition-colors block py-1">{dict.links.careers}</Link></li>
                            <li><Link href={`/${locale}/terms`} className="text-slate-400 hover:text-white transition-colors block py-1">{dict.links.terms}</Link></li>
                        </ul>
                    </div>

                    <div className="sm:col-span-2 lg:col-span-3">
                        <h4 className="font-bold text-white text-lg mb-6">{dict.contactsTitle}</h4>
                        <ul className="space-y-4 text-slate-400">
                            <li className="flex items-start gap-3">
                                <div className="p-2 rounded-lg bg-slate-800 shrink-0">
                                    <Phone className="w-4 h-4 text-primary" />
                                </div>
                                <span className="py-1">+374 55 325 535</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="p-2 rounded-lg bg-slate-800 shrink-0">
                                    <Mail className="w-4 h-4 text-primary" />
                                </div>
                                <span className="py-1">2bridge.education@gmail.com</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="p-2 rounded-lg bg-slate-800 shrink-0">
                                    <MapPin className="w-4 h-4 text-primary" />
                                </div>
                                <span className="py-1">{dict.address}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 text-sm">
                    <div className="flex flex-col gap-1 text-center md:text-left">
                        <p>© 2026 2bridge education. {dict.rights}</p>
                        <p>ИП Кадырова Карина Тахировна</p>
                        <p>Адрес: г. Ереван, ул. Такая-то, д. XX</p>
                        <p>ՀՎՀՀ: 00000000</p>
                    </div>
                    <div className="flex gap-6">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Cookie Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
