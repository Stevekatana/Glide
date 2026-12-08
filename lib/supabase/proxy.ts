import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { hasEnvVars } from "../utils";

function redirectWithCookies(
  request: NextRequest,
  targetPathname: string,
  supabaseResponse: NextResponse,
) {
  const url = request.nextUrl.clone();
  url.pathname = targetPathname;

  const redirectResponse = NextResponse.redirect(url);
  supabaseResponse.cookies.getAll().forEach((cookie) => {
    redirectResponse.cookies.set(cookie);
  });

  return redirectResponse;
}

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  if (!hasEnvVars) {
    return supabaseResponse;
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // Do not run code between createServerClient and
  // supabase.auth.getUser().
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const pathname = request.nextUrl.pathname;
  const isHomePage = pathname === "/";
  const isAuthConfirmRoute = pathname.startsWith("/auth/confirm");
  const isPublicAuthRoute =
    pathname.startsWith("/client/login") ||
    pathname.startsWith("/client/register") ||
    pathname.startsWith("/owner/login") ||
    pathname.startsWith("/owner/register")

  const isClientProtected =
    pathname.startsWith("/client") && !isPublicAuthRoute;

  const isOwnerProtected =
    pathname.startsWith("/owner") && !isPublicAuthRoute;

  if (!user && isClientProtected) {
    return redirectWithCookies(request, "/client/login", supabaseResponse);
  }

  if (!user && isOwnerProtected) {
    return redirectWithCookies(request, "/owner/login", supabaseResponse);
  }

  if (user && isPublicAuthRoute) {
    const role = user.user_metadata?.role;
    const destination =
      role === "owner" ? "/owner/dashboard" : "/client/store";
    return redirectWithCookies(request, destination, supabaseResponse);
  }

  if (isHomePage || isAuthConfirmRoute) {
    return supabaseResponse;
  }

  return supabaseResponse;
}