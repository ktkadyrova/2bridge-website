import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

let locales = ['ru', 'hy']

function getLocale(request: NextRequest) {
    return 'ru'
}

export function middleware(request: NextRequest) {
    
    const { pathname } = request.nextUrl
    const pathnameHasLocale = locales.some(
        (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
    )

    if (pathnameHasLocale) return

    const locale = getLocale(request)
    request.nextUrl.pathname = `/${locale}${pathname}`

    return NextResponse.redirect(request.nextUrl)
}

export const config = {
    matcher: [
        
        '/((?!_next|api|shared-assets|favicon.ico).*)',

    ],
}
