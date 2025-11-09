"use client";
import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#0d0d0d]">
      <div className="w-full max-w-md p-6 bg-white dark:bg-[#111] rounded-xl shadow">
        <SignUp
          routing="hash"
          signInUrl="/sign-in"
          afterSignUpUrl="/home"
        />
      </div>
    </div>
  );
}
