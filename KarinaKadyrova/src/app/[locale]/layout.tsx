import type { Metadata } from 'next'
import '../globals.css'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
    const { locale } = await params;
    return {
        title: locale === 'hy' ? '2bridge education | Առցանց կրկնուսույցներ' : '2bridge education | Онлайн-репетиторы',
        description: locale === 'hy' ? 'Քննությունների նախապատրաստում' : 'Подготовка к ОГЭ/ЕГЭ',
    }
}

export default async function RootLayout({
    children,
    params
}: {
    children: React.ReactNode;
    params: { locale: string };
}) {
    const { locale } = await params;
    return (
        <html lang={locale}>
            <body className="antialiased">
                {children}
            </body>
        </html>
    )
}
