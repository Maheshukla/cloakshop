// src/middleware.ts
import { NextResponse } from 'next/server';

// Temporary: disable route protection in middleware to avoid blocking auth pages while debugging.
export default function middleware() {
  return NextResponse.next();
}

export const config = {
  // ✅ Make sure static and _next files are ignored
  matcher: ["/((?!_next|static|favicon.ico|.*\\..*).*)"],
};
