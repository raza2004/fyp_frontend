"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";

type FormState = {
  name: string;
  email: string;
  password: string;
};

export default function SignupPage() {
  const router = useRouter();

  const [buttonDisabled, setButtonDisabled] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    const ok =
      form.name.trim().length > 0 &&
      form.email.trim().length > 0 &&
      form.password.length > 0;
    setButtonDisabled(!ok || loading);
  }, [form, loading]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const validate = () => {
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    const isPasswordValid = form.password.length >= 6;

    if (!form.name.trim()) {
      toast.error("Please enter your name.");
      return false;
    }
    if (!isEmailValid) {
      toast.error("Please enter a valid email address.");
      return false;
    }
    if (!isPasswordValid) {
      toast.error("Password must be at least 6 characters.");
      return false;
    }
    return true;
  };

  const onSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      let data: any = {};
      try {
        data = await res.json();
      } catch {
        // ignore JSON parse errors
      }

      if (!res.ok) {
        toast.error(data?.error || "Signup failed. Please try again.");
        return;
      }

      toast.success("Account created successfully!");
      router.push("/login");
    } catch (err: any) {
      toast.error(err?.message || "Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const gradientBackground = "linear-gradient(#1366A6, #49A71B)";

  return (
    <div className="h-screen flex flex-row" style={{ background: gradientBackground }}>
      <Toaster position="top-right" reverseOrder={false} />

      {/* Left Card */}
      <div className="w-[45vw] flex flex-col justify-center items-center bg-white h-auto rounded-[40px] text-[#49A71B] p-16 m-4">
        <h2 className="text-2xl xl:text-3xl font-bold mb-4 text-center">
          Sign Up
        </h2>

        <form onSubmit={onSignup} className="w-full flex flex-col items-center">
          {/* Full Name */}
          <input
            type="text"
            id="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter Full Name"
            className="bg-[#F3F3F3] p-2 py-3 xl:p-3 xl:py-4 w-[33vw] rounded-md outline-none"
          />

          {/* Email */}
          <input
            id="email"
            value={form.email}
            onChange={handleChange}
            type="email"
            placeholder="Email"
            className="bg-[#F3F3F3] p-2 xl:p-3 xl:py-4 mt-4 py-3 w-[33vw] rounded-md outline-none"
          />

          {/* Password */}
          <div className="relative mt-4 w-[33vw]">
            <input
              id="password"
              value={form.password}
              onChange={handleChange}
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="bg-[#F3F3F3] p-2 xl:p-3 xl:py-4 py-3 w-full rounded-md outline-none pr-10"
            />
            <button
              type="button"
              className="absolute inset-y-0 right-3 flex items-center"
              onClick={() => setShowPassword((v) => !v)}
              aria-label="Toggle password visibility"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Signup Button */}
          <button
            type="submit"
            disabled={buttonDisabled}
            className={`rounded-md py-2 xl:py-3 mt-6 w-[33vw] ${
              buttonDisabled
                ? "bg-[#E5E5E5] text-[#A0A0A0] cursor-not-allowed"
                : "bg-[#58FF00] text-white"
            }`}
          >
            {loading ? "Creating..." : "Sign Up"}
          </button>
        </form>

        <p className="text-sm mt-2 text-gray-500">
          By signing up, you agree to our Terms and Conditions.
        </p>

        <h5 className="text-center mt-10">
          Do you have account?
          <span className="text-[#58FF00] ml-1">
            <Link href="/login">Sign In</Link>
          </span>
        </h5>
      </div>

      {/* Right Side Logo */}
      <div className="items-center w-[50vw] justify-center flex">
        <Image
          src="/logo.svg"
          alt="Logo"
          priority
          width={600}
          height={600}
          className="w-auto h-auto"
        />
      </div>
    </div>
  );
}
