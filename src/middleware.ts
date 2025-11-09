import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isPublicRoute = createRouteMatcher([
  "/", "/home", "/sign-in(.*)", "/sign-up(.*)", "/api(.*)"
]);

export default clerkMiddleware(async (auth, req) => {
  if (isPublicRoute(req)) return;
  const session = await auth();
  if (!session) {
    return Response.redirect(new URL('/sign-in', req.url));
  }
});

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"],
};
