"use client";
import { SignIn } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#bb2929] via-[#e57373] to-[#bb2929] px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
        <h2 className="mb-6 text-center text-3xl font-bold text-[#bb2929]">
          Sign in to Farmer Service
        </h2>
        <SignIn
          path="/auth/login"
          routing="path"
          signUpUrl="/auth/register"
          afterSignInUrl="/"
          appearance={{
            elements: {
              formButtonPrimary:
                "bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl py-3 px-8 rounded-full transition w-full",
              headerTitle: "hidden", // Hide Clerk's default header, use custom above
            },
          }}
        />
      </div>
    </div>
  );
}
