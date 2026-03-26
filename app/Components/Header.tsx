// components/Header.tsx
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../Context/AuthContext";

const Header = () => {
  
  const logoutURL = process.env.NEXT_PUBLIC_DTRADE_LOGOUT_URL;
  const {isLoggedIn, logout } = useAuth();
  const router = useRouter();
    
  const handleLogout = async () => {
    try {
      await fetch(`${logoutURL}`, {
        method : "POST",
        credentials : "include"
      })
      logout();
      router.push("/login");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  if (isLoggedIn === null) return null;

  return (
    <header className=" sticky top-0 z-50 flex justify-between items-center p-4 bg-[#111827] border-b border-[#243447] text-gray-200">
      <h1 className="text-xl font-bold">
        <Link href="/">DTrade</Link>
      </h1>
      <nav>
        {isLoggedIn ? (
          <div className="flex items-center gap-4">
            <button
              onClick={handleLogout}
              className="bg-gray-200 text-gray-900 px-4 py-2 rounded hover:bg-gray-300 transition"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="bg-gray-200 text-gray-900 px-4 py-2 rounded hover:bg-gray-300 transition"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="bg-gray-200 text-gray-900 px-4 py-2 rounded hover:bg-gray-300 transition"
            >
              Sign Up
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
