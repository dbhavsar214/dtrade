"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "../Context/AuthContext";

// Schema
const emailRegex =
  /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-\.]*)[a-z0-9_+-]@([a-z0-9][a-z0-9\-]*\.)+[a-z]{2,}$/i;
const passwordRegex =
  /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,16}$/;

const loginSchema = z.object({
  email: z.string().regex(emailRegex, "Invalid Email"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(16, "Password must be at most 16 characters")
    .regex(
      passwordRegex,
      "Password must include 1 uppercase letter, 1 number, and 1 special character",
    ),
});

type LoginFormData = z.infer<typeof loginSchema>;
const loginURL = process.env.NEXT_PUBLIC_DTRADE_LOGIN_URL;

const Login = () => {
  const { login } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const onSubmit = async (data: LoginFormData) => {
    setErrorMessage(null);
    const payload = {
      ...data,
      registrationTime: new Date().toISOString(),
    };

    const response = await fetch(`${loginURL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (response.ok && result.success) {
      login();
      router.push("/home");
      return;
    }

    switch (response.status) {
      case 400:
        setErrorMessage("Invalid input. Please check your details");
        break;

      case 401:
        setErrorMessage("Incorrect email or Password");
        break;

      case 500:
        setErrorMessage("Something went wrong, please try again later");
        break;

      default:
        setErrorMessage("Unexpected Error Occured");
        break;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center border-[#243447] p-4">
      <div className="w-full max-w-5xl flex flex-col lg:flex-row items-stretch">
        {/* LEFT: FORM */}
        <div className="flex-1 p-8 rounded-2xl bg-[#111827] border border-[#243447]">
          <h2 className="text-2xl font-semibold text-gray-200 mb-6 text-center">
            Create Account
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email */}
            <div>
              <input
                type="email"
                {...register("email")}
                placeholder="Email"
                className="w-full p-3 rounded-lg bg-[#0f172a] text-gray-200 border border-[#1e293b] focus:outline-none focus:ring-1 focus:ring-[#334155]"
              />
              {errors.email && (
                <p className="text-gray-400 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <input
                type="password"
                {...register("password")}
                placeholder="Password"
                className="w-full p-3 rounded-lg bg-[#0f172a] text-gray-200 border border-[#1e293b] focus:outline-none focus:ring-1 focus:ring-[#334155]"
              />
              {errors.password && (
                <p className="text-gray-400 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>
            {errorMessage && (
              <p className="text-red-400 text-sm text-center">{errorMessage}</p>
            )}
            {/* Button */}
            <button
              type="submit"
              className="w-full bg-gray-200 text-gray-900 font-medium py-3 rounded-lg hover:bg-gray-300 transition"
            >
              Sign In
            </button>
          </form>
          <div className="mt-4 text-center text-sm text-gray-400">
            <span>Don&apos;t have an account? </span>
            <Link
              href="/signup"
              className="text-gray-200 hover:text-white underline underline-offset-4"
            >
              Register
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden lg:flex items-center justify-center px-6">
          <div className="w-[1px] h-full bg-gray-700"></div>
        </div>

        {/* RIGHT PANEL */}
        <div className="hidden lg:flex flex-1 p-8">
          <div className="w-full h-full rounded-2xl bg-[#111827] border border-gray-700 flex items-center justify-center text-gray-500">
            Future Content
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
