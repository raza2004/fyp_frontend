"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";

export default function VerifyEmailPage() {
  const sp = useSearchParams();
  const token = sp.get("token") || "";

  const [verified, setVerified] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;

    (async () => {
      try {
        const res = await fetch("/api/auth/verify-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        });

        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
          setError(data?.error || "Invalid/expired token");
          toast.error(data?.error || "Verification failed");
          return;
        }

        setVerified(true);
        toast.success("Email verified!");
      } catch (e: any) {
        setError("Network error");
        toast.error("Network error");
      }
    })();
  }, [token]);

const gradientBackground = "linear-gradient(#1366A6, #49A71B)";

  return (
    <div className="h-screen flex flex-row" style={{ background: gradientBackground }}>
      <Toaster position="top-right" reverseOrder={false} />
      <div className="w-[45vw] flex flex-col justify-center items-center bg-white h-auto rounded-[40px] text-[#1366A6] p-16 m-4">
        <h2 className="text-2xl font-bold mb-4">Verify Email</h2>

        {verified && (
          <div className="text-center">
            <h2 className="text-2xl">✅ Email Verified</h2>
            <Link href="/login" className="text-green-700 mt-3 inline-block text-xl underline">
              Go to Login
            </Link>
          </div>
        )}

        {error && (
          <div className="text-center">
            <h2 className="text-xl text-red-600">❌ {error}</h2>
            <Link href="/signup" className="text-blue-600 mt-3 inline-block underline">
              Back to Signup
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
