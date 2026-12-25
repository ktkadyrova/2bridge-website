'use client'

import { usePathname, useRouter } from 'next/navigation'

export default function LanguageSwitcher({ currentLocale }: { currentLocale: string }) {
    const pathname = usePathname()
    const router = useRouter()

    const handleLocaleChange = (newLocale: string) => {
        
        const segments = pathname.split('/')
        segments[1] = newLocale
        const newPath = segments.join('/')
        router.push(newPath)
    }

    return (
        <select
            value={currentLocale}
            onChange={(e) => handleLocaleChange(e.target.value)}
            className="text-sm bg-transparent text-foreground/70 cursor-pointer outline-none focus:ring-0 appearance-none font-medium hover:text-primary transition-colors"
        >
            <option value="ru">RU</option>
            <option value="hy">HY</option>
        </select>
    )
}
