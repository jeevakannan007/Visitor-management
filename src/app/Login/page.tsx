"use client";
import "./login.module.css";
import strings from "../stringFiles/login.json";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Login() {
  const router = useRouter();

  const handleClick = () => {
    router.push("/dashboard"); // Programmatic Navigation
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center">
    <div
      className="cursor-pointer px-6 py-3 bg-blue-500 text-white rounded-lg text-lg font-semibold shadow-md hover:bg-blue-600 transition"
      onClick={handleClick}
    >
      {strings.next}
    </div>
    <Link href="/dashboard" className="text">
      Go to Dashboard
    </Link>
  </div>
  
  );
}
