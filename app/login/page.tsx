"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const buttonDisabled = useMemo(() => {
    return email.trim().length === 0 || password.length === 0 || loading;
  }, [email, password, loading]);

 const gradientBackground = "linear-gradient(135deg, #58FF00, #FF007A)";

  const login = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setLoading(true);

    // ✅ validations (same spirit as your old project)
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailOk) {
      toast.error("Please enter a valid email address.");
      setLoading(false);
      return;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        toast.error(data?.error || "Login failed");
        setLoading(false);
        return;
      }

      toast.success("Login successful!");
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex flex-row" style={{ background: gradientBackground }}>
      <Toaster position="top-right" reverseOrder={false} />

      {/* Left card */}
      <div className="w-[45vw] flex flex-col justify-center items-center bg-white h-auto rounded-[40px] text-[#58FF00] p-16 m-4">
        <h2 className="text-2xl xl:text-3xl font-bold mb-4 text-center">Sign In</h2>

        <form onSubmit={login}>
          {/* Email */}
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Email"
            className="bg-[#F3F3F3] p-2 xl:p-3 mt-4 xl:py-4 py-3 w-[33vw] rounded-md outline-none"
          />

          {/* Password */}
          <div className="relative mt-4">
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="bg-[#F3F3F3] p-2 xl:p-3 xl:py-4 py-3 w-[33vw] rounded-md outline-none"
            />
            <div
              className="absolute inset-y-0 right-3 flex items-center cursor-pointer"
              onClick={() => setShowPassword((s) => !s)}
              aria-label="Toggle password visibility"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={buttonDisabled}
            className={`rounded-md py-2 xl:py-3 mt-10 w-full ${
              buttonDisabled
                ? "bg-[#E5E5E5] text-[#A0A0A0] cursor-not-allowed"
                : "bg-[#58FF00] text-white"
            }`}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="text-xs mt-2 text-gray-500">
          By clicking this button, you agree with our Terms and Conditions.
        </p>

        {/* ✅ Signup redirect line */}
        <h5 className="text-center mt-10">
          Don&apos;t have an account?
          <span className="text-[#58FF00] underline ml-1">
            <Link href="/signup">Sign Up</Link>
          </span>
        </h5>
      </div>

      {/* Right logo */}
      <div className="items-center w-[50vw] justify-center flex">
        <Image
          src="/logo.svg"
          alt="Logo"
          priority
          width={0}
          height={0}
          className="w-auto h-auto justify-center items-center flex"
        />
      </div>
    </div>
  );
}
