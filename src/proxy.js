import { createServerClient } from '@supabase/ssr';
import { NextResponse } from 'next/server';
import { isSuspended } from './lib/suspension';

// Next.js 16 "proxy" (formerly middleware): refreshes the Supabase session and guards the CMS dashboard.
export async function proxy(request) {
  const isStaffPath = request.nextUrl.pathname.startsWith('/staff');

  // Public Service Switch: suspend public pages only. Public paths return
  // here and never enter the staff session-refresh flow below.
  if (!isStaffPath) {
    if (await isSuspended()) {
      return NextResponse.rewrite(new URL('/suspended', request.url));
    }
    return NextResponse.next({ request });
  }

  let response = NextResponse.next({ request });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return response;

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() { return request.cookies.getAll(); },
      setAll(list) {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  const { data: { user } } = await supabase.auth.getUser();
  if (!user && request.nextUrl.pathname.startsWith('/staff/dashboard')) {
    const redirect = request.nextUrl.clone();
    redirect.pathname = '/staff/login';
    return NextResponse.redirect(redirect);
  }
  return response;
}
// Two matchers: /staff/* keeps the auth flow; the second covers public pages
// only (excludes staff, api, _next, /suspended itself, and real static asset
// extensions — dots inside route slugs do not bypass suspension).
export const config = {
  matcher: [
    '/staff/:path*',
    '/((?!staff|api|_next|suspended|.*\\.(?:png|jpe?g|gif|svg|webp|avif|ico|css|js|mjs|map|json|txt|xml|woff2?|ttf|otf|mp4|webm|pdf)$).*)',
  ],
};
