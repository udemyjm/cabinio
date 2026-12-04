import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { supabaseKey, supabaseUrl } from "@/lib/supabase/env";

export async function middleware(request: NextRequest) {
  // L'espace compte reste fermé tant que APP_ENABLED n'est pas « true ».
  if (process.env.APP_ENABLED !== "true") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(list: { name: string; value: string; options: CookieOptions }[]) {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/espace") && !user) {
    return NextResponse.redirect(new URL("/connexion", request.url));
  }
  if ((pathname === "/connexion" || pathname === "/mot-de-passe-oublie") && user) {
    return NextResponse.redirect(new URL("/espace", request.url));
  }
  return response;
}

export const config = {
  matcher: ["/espace/:path*", "/connexion", "/mot-de-passe-oublie", "/auth/:path*"],
};
