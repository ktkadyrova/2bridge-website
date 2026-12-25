import { GraduationCap, Users, Clock, MessageCircle, Phone, ChevronRight } from 'lucide-react'

export default function CTASection({ dict }: { dict: any }) {
    return (
        <section id="booking" className="relative py-16 md:py-24 overflow-hidden rounded-[2rem] md:rounded-[3rem] mx-4 mb-12">

            <div className="absolute inset-0 bg-gradient-to-br from-primary via-blue-600 to-teal-700"></div>
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20"></div>

            <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

            <div className="container mx-auto px-4 max-w-6xl relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <div className="text-center lg:text-left text-white space-y-8">
                        <div>
                            <span className="inline-block px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-medium mb-4">
                                🚀 {dict.form.submit}
                            </span>
                            <h2 className="text-3xl md:text-5xl font-bold font-heading leading-tight mb-6">
                                {dict.title}
                            </h2>
                            <p className="text-lg md:text-xl text-white/80 leading-relaxed max-w-xl mx-auto lg:mx-0">
                                {dict.subtitle}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 max-w-md mx-auto lg:mx-0">
                            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm text-left">
                                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                                    <Clock className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h4 className="font-bold">20 минут</h4>
                                    <p className="text-sm text-white/60 text-nowrap">Длительность урока</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm text-left">
                                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                                    <MessageCircle className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h4 className="font-bold">Zoom / Google Meet</h4>
                                    <p className="text-sm text-white/60">Удобный формат</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl p-6 md:p-10 shadow-2xl relative max-w-lg mx-auto w-full lg:max-w-none">
                        <div className="absolute -top-10 -right-10 w-20 h-20 bg-yellow-400 rounded-full blur-2xl opacity-20"></div>

                        <form className="space-y-5 relative z-10">
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-gray-700 ml-1">{dict.form.name}</label>
                                <div className="relative">
                                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder={dict.form.namePlaceholder}
                                        className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all duration-200"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-gray-700 ml-1">{dict.form.phone}</label>
                                <div className="relative">
                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="tel"
                                        name="phone"
                                        placeholder={dict.form.phonePlaceholder}
                                        className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all duration-200"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-gray-700 ml-1">{dict.form.direction}</label>
                                <div className="relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 flex items-center justify-center">
                                        <GraduationCap className="w-5 h-5" />
                                    </div>
                                    <select
                                        name="direction"
                                        className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all duration-200 appearance-none cursor-pointer"
                                    >
                                        <option value="">{dict.form.directionPlaceholder}</option>
                                        <option value="armenian">{dict.form.directionArm}</option>
                                        <option value="oge">{dict.form.directionOge}</option>
                                        <option value="ege">{dict.form.directionEge}</option>
                                    </select>
                                    <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 rotate-90 pointer-events-none" />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full btn-primary text-lg font-bold py-5 rounded-xl shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 transition-all duration-300 active:translate-y-0 active:shadow-md mt-4"
                            >
                                {dict.form.submit}
                            </button>

                            <p className="text-center text-xs text-gray-400 mt-4 leading-relaxed px-4">
                                {dict.form.privacy}
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}
