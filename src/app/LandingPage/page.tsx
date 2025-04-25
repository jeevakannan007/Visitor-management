"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCookie } from "cookies-next";
import MainSkeletonLoader from "../../Loader/MainSkeletonLoader";

export const getToken = (token_name: string) => {
  return getCookie(token_name);
};

export default function LandingPage() {
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = getToken("auth-token");
    console.log("Auth Token:", token);
    if (token) {
      router.push("/visitor"); 
      setIsLoading(false); 
    } else {
      setIsLoading(false); 
    }
  }, []);

  if (isLoading) return <MainSkeletonLoader />;

  return (
    <div className="relative w-full min-h-screen">
      <img
        src="/DOORWAY_with_ss.svg"
        alt="Landing"
        className="w-full h-full object-cover"
      />
      <div className="flex absolute top-4 right-4 gap-2 btn-main">
      <button
        className="sign-in"
        onClick={() => router.push("/Login")}
      >
        SIGN IN
      </button>
      <button
          className="sign-up"
        onClick={() => router.push("/sign-up")}
      >
        SIGN UP
      </button>
      </div>
      
    </div>
  );
}
