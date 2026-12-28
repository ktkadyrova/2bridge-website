import Link from 'next/link'
import Navbar from '../../../../components/Navbar'
import Footer from '../../../../components/Footer'
import { getDictionary } from '../../../i18n/dictionaries'
import { ArrowLeft, ShieldCheck } from 'lucide-react'

export default async function PrivacyPolicyPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params
    const dictionary = await getDictionary(locale as 'ru' | 'hy')
    const isHy = locale === 'hy'

    return (
        <>
            <Navbar dict={dictionary.Navbar} locale={locale} />
            <main className="min-h-screen pt-32 pb-24 bg-background">
                <div className="container mx-auto px-4 max-w-4xl">
                    <Link
                        href={`/${locale}`}
                        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors mb-8"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        {isHy ? 'Վերադառնալ գլխավոր էջ' : 'Вернуться на главную'}
                    </Link>

                    <div className="bg-white dark:bg-slate-900/60 border border-gray-100 dark:border-slate-800 rounded-[2rem] p-8 sm:p-12 shadow-sm">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                            <ShieldCheck className="w-4 h-4" />
                            <span>2bridge education</span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-foreground mb-4">
                            {isHy ? 'Գաղտնիության քաղաքականություն (Privacy Policy)' : 'Политика конфиденциальности (Privacy Policy)'}
                        </h1>
                        <p className="text-sm text-foreground/50 mb-10">
                            {isHy ? 'Վերջին թարմացումը՝ 2026 թվական' : 'Дата обновления: 2026 год'}
                        </p>

                        <div className="space-y-8 text-foreground/80 leading-relaxed">
                            {isHy ? (
                                <>
                                    <section>
                                        <h2 className="text-xl font-bold text-foreground mb-3">1. Ընդհանուր դրույթներ</h2>
                                        <p>
                                            Սույն Գաղտնիության քաղաքականությունը նկարագրում է, թե ինչպես է 2bridge education առցանց դպրոցը (կայք՝ 2bridge-edu.com) հավաքում, օգտագործում և պաշտպանում օգտատերերի (աշակերտների, ծնողների և դասավանդողների) անձնական տվյալները։
                                        </p>
                                    </section>
                                    <section>
                                        <h2 className="text-xl font-bold text-foreground mb-3">2. Ինչ տվյալներ ենք մենք հավաքում</h2>
                                        <ul className="list-disc pl-6 space-y-2">
                                            <li>Անուն և ազգանուն (կամ կոնտակտային անուն)</li>
                                            <li>Հեռախոսահամար, Telegram կամ WhatsApp կոնտակտ</li>
                                            <li>Էլեկտրոնային փոստի հասցե (եթե նշված է)</li>
                                            <li>Տեղեկություններ ուսումնական հարցման մասին (առարկա, դասարան/մակարդակ, դասերի լեզու, հարմար ժամեր)</li>
                                        </ul>
                                    </section>
                                    <section>
                                        <h2 className="text-xl font-bold text-foreground mb-3">3. Ինչ նպատակով ենք օգտագործում տվյալները</h2>
                                        <ul className="list-disc pl-6 space-y-2">
                                            <li>Համապատասխան դասավանդող ընտրելու և առաջին անվճար դասը կազմակերպելու համար</li>
                                            <li>Դասերի ժամանակացույցի, տնային աշխատանքների և առաջընթացի վերաբերյալ կապ պահպանելու համար</li>
                                            <li>Հայտերը մշակելու և ծառայության որակը բարելավելու համար</li>
                                        </ul>
                                    </section>
                                    <section>
                                        <h2 className="text-xl font-bold text-foreground mb-3">4. Տվյալների պաշտպանություն և փոխանցում երրորդ անձանց</h2>
                                        <p>
                                            Մենք չենք վաճառում և չենք փոխանցում ձեր անձնական տվյալները երրորդ անձանց, բացառությամբ այն դեպքերի, երբ դա անհրաժեշտ է ծառայության մատուցման համար (օրինակ՝ ընտրված դասավանդողի հետ ընդհանուր չատում կապ հաստատելու համար) կամ պահանջվում է օրենքով։ Աշակերտների անձնական տվյալները չեն տեղադրվում հանրային արհեստական բանականության ծառայություններում։
                                        </p>
                                    </section>
                                    <section>
                                        <h2 className="text-xl font-bold text-foreground mb-3">5. Ձեր իրավունքները</h2>
                                        <p>
                                            Դուք ցանկացած պահի կարող եք պահանջել թարմացնել կամ ջնջել ձեր անձնական տվյալները՝ գրելով մեզ էլեկտրոնային փոստով կամ Telegram-ում։
                                        </p>
                                    </section>
                                    <section>
                                        <h2 className="text-xl font-bold text-foreground mb-3">6. Կոնտակտներ</h2>
                                        <p>
                                            Email: 2bridge.education@gmail.com<br />
                                            Հեռախոս՝ +374 55 325 535<br />
                                            Telegram: @edu_2bridge
                                        </p>
                                    </section>
                                </>
                            ) : (
                                <>
                                    <section>
                                        <h2 className="text-xl font-bold text-foreground mb-3">1. Общие положения</h2>
                                        <p>
                                            Настоящая Политика конфиденциальности описывает, как онлайн-школа 2bridge education (сайт 2bridge-edu.com) собирает, использует и защищает персональные данные пользователей (учеников, родителей и преподавателей). Оставляя заявку на сайте или связываясь с нами в мессенджерах, вы соглашаетесь с условиями данной политики.
                                        </p>
                                    </section>
                                    <section>
                                        <h2 className="text-xl font-bold text-foreground mb-3">2. Какие данные мы собираем</h2>
                                        <ul className="list-disc pl-6 space-y-2">
                                            <li>Имя (или ФИО, если указано)</li>
                                            <li>Номер телефона, ник в Telegram или контакт в WhatsApp</li>
                                            <li>Адрес электронной почты (при обращении по email)</li>
                                            <li>Информация об учебном запросе: предмет, класс или уровень, язык занятий, цель и удобное время</li>
                                        </ul>
                                    </section>
                                    <section>
                                        <h2 className="text-xl font-bold text-foreground mb-3">3. Для чего мы используем данные</h2>
                                        <ul className="list-disc pl-6 space-y-2">
                                            <li>Подбор подходящего преподавателя и организация первого бесплатного урока</li>
                                            <li>Связь по расписанию, домашним заданиям, переносам и прогрессу ученика</li>
                                            <li>Обработка заявок и улучшение качества работы школы</li>
                                        </ul>
                                    </section>
                                    <section>
                                        <h2 className="text-xl font-bold text-foreground mb-3">4. Защита данных и передача третьим лицам</h2>
                                        <p>
                                            Мы не продаём и не передаём ваши персональные данные третьим лицам для рекламы. Доступ к контактам имеет только координатор школы и назначенный преподаватель (в рамках общего рабочего чата для проведения занятий). Личные данные и контакты учеников не загружаются в публичные ИИ-сервисы.
                                        </p>
                                    </section>
                                    <section>
                                        <h2 className="text-xl font-bold text-foreground mb-3">5. Ваши права</h2>
                                        <p>
                                            Вы в любой момент можете запросить уточнение, изменение или полное удаление ваших данных из нашей базы. Для этого достаточно написать нам на почту или в Telegram.
                                        </p>
                                    </section>
                                    <section>
                                        <h2 className="text-xl font-bold text-foreground mb-3">6. Контакты</h2>
                                        <p>
                                            Email: 2bridge.education@gmail.com<br />
                                            Телефон: +374 55 325 535<br />
                                            Telegram: @edu_2bridge<br />
                                            Город: Ереван, Армения
                                        </p>
                                    </section>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </main>
            <Footer dict={dictionary.Footer} navDict={dictionary.Navbar} locale={locale} />
        </>
    )
}
