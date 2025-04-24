"use client"
import { useEffect, useState } from "react";
import Login from "./Login/page";
import { getCookie } from 'cookies-next'; 
import MainSkeletonLoader from "../Loader/MainSkeletonLoader";
import { usePathname, useRouter } from "next/navigation";
import VisitorPage from "../app/visitor/page";

export const getToken = (token_name: string) => {
  const token = getCookie(token_name);
  return token;
};

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const router = useRouter();
  const pathName = usePathname();

  useEffect(() => {
    console.log("PathNAme", pathName)
    const token = getToken("auth-token");
    console.log("TESTING4",token);
    if(token) {
      router.replace("/visitor");
    }else if (pathName !== "/sign-up") {
      router.replace("/");
    }
    else {
      router.replace("/sign-up");
    }
    setIsAuthenticated(!!token);
    setIsLoading(false);
  }, []);


  return isLoading ? <MainSkeletonLoader /> : isAuthenticated ? <VisitorPage /> : <Login />;
}