'use client'

import { useState, useActionState } from 'react'
import Image from 'next/image'
import { bookLesson } from '../actions/book-lesson'
import { Teacher } from '../lib/data'
import { Check, Loader2, X, Star, GraduationCap, Award, BookOpen, ArrowRight, Users } from 'lucide-react'
import mariPhoto from '../public/images/mari.PNG'
import lusinePhoto from '../public/images/lusine.PNG'

const localPhotos: Record<string, any> = {
    '/images/mari.PNG': mariPhoto,
    '/images/lusine.PNG': lusinePhoto,
}

export default function TeacherCard({ teacher }: { teacher: Teacher }) {
    const [isOpen, setIsOpen] = useState(false)
    const [state, formAction, isPending] = useActionState(bookLesson, {} as any)
    const photoSrc = teacher.photo ? (localPhotos[teacher.photo] || teacher.photo) : null

    return (
        <>
            <article className="group flex flex-col bg-white dark:bg-slate-900/50 dark:backdrop-blur-sm rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-800 hover:border-primary/20 dark:hover:border-primary/40">

                <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
                    {photoSrc ? (
                        <Image
                            src={photoSrc}
                            alt={teacher.name}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                    ) : (
                        <div className="flex h-full items-center justify-center text-slate-400 bg-slate-50">
                            <Users className="w-12 h-12 opacity-20" />
                        </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {teacher.isPopular && (
                        <span className="absolute top-4 left-4 bg-orange-500 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg z-10">
                            Top Choice
                        </span>
                    )}

                    <div className="absolute bottom-4 left-4 right-4 text-white translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10">
                        <div className="flex items-center gap-2 text-sm font-medium">
                            <Star className="w-4 h-4 fill-orange-400 text-orange-400" />
                            <span>Excellent Reviews</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col flex-1 p-6">
                    <div className="mb-4">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">{teacher.name}</h3>
                        <div className="flex flex-wrap gap-1.5 mt-2">
                            {teacher.languages.map((lang, i) => (
                                <span key={i} className="text-[10px] uppercase font-bold tracking-wider text-primary/70 dark:text-primary/90">{lang}</span>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-3 mb-6 flex-1">
                        <div className="flex items-start gap-3">
                            <GraduationCap className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-tight">
                                {teacher.education || "Qualified Educator"}
                            </p>
                        </div>
                        <div className="flex items-start gap-3">
                            <BookOpen className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 italic">
                                {teacher.approach || "Personalized learning approach focused on your results."}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center justify-between pt-5 border-t border-slate-50 dark:border-slate-800">
                        <div className="flex flex-col">
                            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">Start from</span>
                            <span className="text-xl font-black text-slate-900 dark:text-white">{teacher.price.toLocaleString()} ֏ <span className="text-xs font-normal text-slate-500">/ hr</span></span>
                        </div>
                        <button
                            onClick={() => setIsOpen(true)}
                            className="bg-primary text-white p-3 rounded-2xl hover:bg-cta hover:shadow-lg transition-all duration-300"
                            aria-label="Book Lesson"
                        >
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </article>

            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md" onClick={() => setIsOpen(false)} />
                    <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border dark:border-slate-800">
                        <div className="flex items-center justify-between p-8 pb-4">
                            <div>
                                <h3 className="text-2xl font-black text-slate-900 dark:text-white">Book Free Trial</h3>
                                <p className="text-slate-500 dark:text-slate-400 mt-1">Ready to start with <span className="text-primary font-bold">{teacher.name}</span>?</p>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                                <X className="h-6 w-6 text-slate-400 dark:text-slate-500" />
                            </button>
                        </div>

                        <div className="p-8 pt-4">
                            {state.success ? (
                                <div className="flex flex-col items-center justify-center py-12 text-center animate-in fade-in duration-500">
                                    <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6">
                                        <Check className="h-10 w-10 text-green-600" />
                                    </div>
                                    <h4 className="text-2xl font-black text-slate-900">Registration Successful!</h4>
                                    <p className="text-slate-500 mt-3 max-w-xs">We received your application. A curator will contact you shortly via the selected messenger.</p>
                                    <button onClick={() => setIsOpen(false)} className="mt-8 btn-primary">Got it!</button>
                                </div>
                            ) : (
                                <form action={formAction} className="space-y-5">
                                    <input type="hidden" name="teacherId" value={teacher.id} />
                                    <input type="hidden" name="teacherName" value={teacher.name} />

                                    <div className="space-y-4">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Name</label>
                                                <input
                                                    name="name"
                                                    required
                                                    className="w-full px-5 py-4 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500"
                                                    placeholder="Anna"
                                                />
                                                {state.errors?.name && <p className="text-[10px] text-red-500 mt-1 font-bold">{state.errors.name[0]}</p>}
                                            </div>
                                            <div>
                                                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Phone</label>
                                                <input
                                                    name="phone"
                                                    required
                                                    type="tel"
                                                    className="w-full px-5 py-4 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500"
                                                    placeholder="+374..."
                                                />
                                                {state.errors?.phone && <p className="text-[10px] text-red-500 mt-1 font-bold">{state.errors.phone[0]}</p>}
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                                                Preferred Time
                                                <span className="ml-1 text-[10px] font-normal text-slate-400">(Approximate)</span>
                                            </label>
                                            <input
                                                name="bookingDate"
                                                type="datetime-local"
                                                className="w-full px-5 py-4 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 cursor-pointer"
                                            />
                                        </div>
                                    </div>

                                    {state.message && !state.success && (
                                        <div className="rounded-2xl bg-red-50 dark:bg-red-900/20 p-4 text-sm font-medium text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900/30">
                                            {state.message}
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={isPending}
                                        className="w-full btn-primary h-[4rem] text-lg disabled:opacity-50"
                                    >
                                        {isPending ? <Loader2 className="animate-spin h-6 w-6 mx-auto" /> : 'Apply for Trial Lesson'}
                                    </button>
                                    <p className="text-center text-[11px] text-slate-400">
                                        By clicking the button, you agree to the processing of personal data.
                                    </p>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}


