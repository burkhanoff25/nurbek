import createMiddleware from 'next-intl/middleware';
import {NextRequest, NextResponse} from 'next/server';

const intlMiddleware = createMiddleware({
  locales: ['uz', 'ru'],
  defaultLocale: 'uz',
  localeDetection: false
});

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Geolocation detection using vercel headers or cookies
  const country = request.headers.get('x-vercel-ip-country')?.toUpperCase();
  const hasLocaleCookie = request.cookies.has('NEXT_LOCALE');
  
  if (pathname === '/') {
    let detectedLocale = 'uz';
    
    if (hasLocaleCookie) {
      detectedLocale = request.cookies.get('NEXT_LOCALE')?.value || 'uz';
    } else {
      if (country === 'RU') {
        detectedLocale = 'ru';
      } else if (country === 'UZ') {
        detectedLocale = 'uz';
      } else {
        const acceptLang = request.headers.get('accept-language') || '';
        if (acceptLang.toLowerCase().includes('ru')) {
          detectedLocale = 'ru';
        } else if (acceptLang.toLowerCase().includes('uz')) {
          detectedLocale = 'uz';
        }
      }
    }
    
    const url = request.nextUrl.clone();
    url.pathname = `/${detectedLocale}`;
    return NextResponse.redirect(url);
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ['/', '/(uz|ru)/:path*']
};
