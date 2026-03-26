"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Schema
const signupSchema = z
  .object({
    firstName: z.string().min(2, "First name is required"),
    lastName: z.string().min(2, "Last name is required"),
    email: z.string().email("Invalid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type SignupFormData = z.infer<typeof signupSchema>;

const Signup = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const signupURL = process.env.NEXT_PUBLIC_DTRADE_SIGNUP_URL;
  const router = useRouter();

  const onSubmit = async (data: SignupFormData) => {
    const payload = {
      ...data,
      registrationTime: new Date().toISOString(),
    };

    const response = await fetch(`${signupURL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      router.push("/login");
    }

    switch (response.status) {
      case 400:
        setErrorMessage("Invalid Input Fields");
        break;

      case 409:
        setErrorMessage("User Already Exist");
        break;

      case 500:
        setErrorMessage("Something Went Wrong, Please try again later");

      default:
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
            {/* First + Last Name */}
            <div className="flex gap-4">
              <div className="w-1/2">
                <input
                  {...register("firstName")}
                  placeholder="First Name"
                  className="w-full p-3 rounded-lg bg-[#0f172a] text-gray-200 border border-[#1e293b] focus:outline-none focus:ring-1 focus:ring-[#334155]"
                />
                {errors.firstName && (
                  <p className="text-gray-400 text-sm mt-1">
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              <div className="w-1/2">
                <input
                  {...register("lastName")}
                  placeholder="Last Name"
                  className="w-full p-3 rounded-lg bg-[#0f172a] text-gray-200 border border-[#1e293b] focus:outline-none focus:ring-1 focus:ring-[#334155]"
                />
                {errors.lastName && (
                  <p className="text-gray-400 text-sm mt-1">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>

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

            {/* Confirm Password */}
            <div>
              <input
                type="password"
                {...register("confirmPassword")}
                placeholder="Confirm Password"
                className="w-full p-3 rounded-lg bg-[#0f172a] text-gray-200 border border-[#1e293b] focus:outline-none focus:ring-1 focus:ring-[#334155]"
              />
              {errors.confirmPassword && (
                <p className="text-gray-400 text-sm mt-1">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
            {errorMessage && (
              <p className="text-red-400 text-sm text-center">
                {" "}
                {errorMessage}
              </p>
            )}
            {/* Button */}
            <button
              type="submit"
              className="w-full bg-gray-200 text-gray-900 font-medium py-3 rounded-lg hover:bg-gray-300 transition"
            >
              Sign Up
            </button>
          </form>
          <div className="mt-4 text-center text-sm text-gray-400">
            <span>Already have an account? </span>
            <Link
              href="/login"
              className="text-gray-200 hover:text-white underline underline-offset-4"
            >
              Log in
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

export default Signup;
