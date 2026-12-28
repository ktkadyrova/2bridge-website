'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Globe } from 'lucide-react'
import LanguageSwitcher from './LanguageSwitcher'
import logo from '../public/images/logo.png'

export default function Navbar({ dict, locale }: { dict: any, locale: string }) {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true)
            } else {
                setScrolled(false)
            }
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navLinks = [
        { href: `/${locale}/teachers`, label: dict.teachers },
        { href: `/${locale}/subjects`, label: dict.subjects },
        { href: `/${locale}/pricing`, label: dict.pricing },
        { href: `/${locale}/about`, label: dict.about },
    ]

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${scrolled
                ? 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-gray-100 dark:border-slate-800 shadow-sm py-4'
                : 'bg-transparent border-transparent py-6'
                }`}
        >
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="flex items-center justify-between">

                    <Link href={`/${locale}`} className="flex items-center gap-2 group">
                        <img
                            src={logo.src}
                            alt="2bridge education"
                            className="h-11 w-auto object-contain rounded-md"
                        />
                    </Link>

                    <div className="hidden md:flex items-center gap-1 bg-white/50 dark:bg-slate-800/50 backdrop-blur-md p-1.5 rounded-full border border-gray-100 dark:border-slate-700 shadow-sm">
                        {navLinks.map((link, idx) => (
                            <Link
                                key={idx}
                                href={link.href}
                                className="px-5 py-2 rounded-full text-sm font-medium text-foreground/80 hover:text-primary hover:bg-white dark:hover:bg-slate-700 transition-all duration-300"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    <div className="hidden md:flex items-center gap-4">
                        <div className="flex items-center gap-2 bg-gray-100 dark:bg-slate-800 px-3 py-1.5 rounded-full">
                            <Globe className="w-4 h-4 text-gray-500" />
                            <LanguageSwitcher currentLocale={locale} />
                        </div>
                        <Link
                            href="#booking"
                            className="btn-primary text-sm px-6 py-2.5 shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                        >
                            {dict.trial}
                        </Link>
                    </div>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-slate-800 text-foreground"
                    >
                        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            <div className={`md:hidden absolute top-full left-0 right-0 bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-slate-800 overflow-hidden transition-all duration-300 origin-top ${isOpen ? 'max-h-[24rem] opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="p-6 space-y-4">
                    {navLinks.map((link, idx) => (
                        <Link
                            key={idx}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="block text-lg font-medium text-foreground/80 hover:text-primary transition-colors"
                        >
                            {link.label}
                        </Link>
                    ))}
                    <div className="h-px bg-gray-100 dark:bg-slate-800 my-4"></div>
                    <div className="flex items-center justify-between">
                        <span className="text-foreground/60">Language</span>
                        <LanguageSwitcher currentLocale={locale} />
                    </div>
                    <Link
                        href="#booking"
                        onClick={() => setIsOpen(false)}
                        className="block w-full text-center btn-primary py-3 rounded-xl mt-4"
                    >
                        {dict.trial}
                    </Link>
                </div>
            </div>
        </nav>
    )
}

