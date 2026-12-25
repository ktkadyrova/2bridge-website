import { google } from 'googleapis';

export async function appendToSheet(data: {
    name: string;
    phone: string;
    teacherName: string;
    teacherId: string;
    bookingDate?: string;
}) {
    try {
        const auth = new google.auth.GoogleAuth({
            credentials: {
                client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
                private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
            },
            scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        });

        const sheets = google.sheets({ version: 'v4', auth });
        const spreadsheetId = process.env.GOOGLE_SHEET_ID;

        const range = 'Sheet1!A:F';
        const values = [
            [
                new Date().toLocaleString('ru-RU'),
                data.name,
                data.phone,
                data.teacherName,
                data.teacherId,
                data.bookingDate || ''
            ],
        ];

        await sheets.spreadsheets.values.append({
            spreadsheetId,
            range,
            valueInputOption: 'USER_ENTERED',
            requestBody: {
                values,
            },
        });

        return { success: true };
    } catch (error) {
        console.error('Google Sheets Error:', error);
        return { success: false, error };
    }
}
