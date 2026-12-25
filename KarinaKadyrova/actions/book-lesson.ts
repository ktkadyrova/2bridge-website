'use server'

import { z } from 'zod'

const bookingSchema = z.object({
    name: z.string().min(2, "Name is required"),
    phone: z.string().min(5, "Valid phone number is required"),
    teacherId: z.string().min(1, "Teacher ID is missing"),
    teacherName: z.string().optional(),
    bookingDate: z.string().optional(),
})

export type BookingState = {
    success?: boolean
    message?: string
    errors?: {
        name?: string[]
        phone?: string[]
    }
}

import { appendToSheet } from '@/lib/google-sheets'

export async function bookLesson(prevState: BookingState, formData: FormData): Promise<BookingState> {
    const rawData = {
        name: formData.get('name'),
        phone: formData.get('phone'),
        teacherId: formData.get('teacherId'),
        teacherName: formData.get('teacherName'),
        bookingDate: formData.get('bookingDate'),
    }

    const validatedFields = bookingSchema.safeParse(rawData)

    if (!validatedFields.success) {
        return {
            success: false,
            message: 'Please check your inputs.',
            errors: validatedFields.error.flatten().fieldErrors,
        }
    }

    const { name, phone, teacherId, teacherName, bookingDate } = validatedFields.data

    try {
        const telegramToken = process.env.TELEGRAM_BOT_TOKEN
        const chatId = process.env.TELEGRAM_CHAT_ID

        let telegramSuccess = false
        if (telegramToken && chatId) {
            const formattedDate = bookingDate ? new Date(bookingDate).toLocaleString('ru-RU', { dateStyle: 'full', timeStyle: 'short' }) : 'Не указано'

            const text = `
🔔 **Новая запись на первый урок бесплатно!**
👤 **Имя:** ${name}
📞 **Телефон:** ${phone}
👨‍🏫 **Учитель:** ${teacherName || 'Не указан'} (ID: ${teacherId})
📅 **Желаемое время:** ${formattedDate}
            `.trim()

            const tgResponse = await fetch(`https://api.telegram.org/bot${telegramToken}/sendMessage`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: chatId,
                    text: text,
                    parse_mode: 'Markdown',
                }),
            })
            telegramSuccess = tgResponse.ok
        }

        const sheetsResult = await appendToSheet({
            name,
            phone,
            teacherName: teacherName || 'Не указан',
            teacherId,
            bookingDate: bookingDate || ''
        })

        if (!sheetsResult.success && !telegramSuccess) {
            return { success: false, message: 'Не удалось сохранить заявку. Пожалуйста, свяжитесь с нами напрямую.' }
        }

        return {
            success: true,
            message: sheetsResult.success
                ? 'Заявка успешно отправлена и сохранена в таблицу!'
                : 'Заявка отправлена (Telegram), но не удалось записать в таблицу.'
        }

    } catch (error) {
        console.error("Booking error:", error)
        return { success: false, message: 'Произошла непредвиденная ошибка.' }
    }
}
