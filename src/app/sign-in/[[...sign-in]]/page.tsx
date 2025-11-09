"use client";
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#0d0d0d]">
      <div className="w-full max-w-md p-6 bg-white dark:bg-[#111] rounded-xl shadow">
        <SignIn
          routing="hash"
          signUpUrl="/sign-up"
          afterSignInUrl="/home"
        />
      </div>
    </div>
  );
}
