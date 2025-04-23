"use client"
import { useEffect, useState } from "react";
import Login from "./Login/page";
import Dashboard from "../app/visitor/page"
import { getCookie } from 'cookies-next'; 
import MainSkeletonLoader from "../Loader/MainSkeletonLoader";

export const getToken = (token_name: string) => {
  const token = getCookie(token_name);
  return token;
};

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {

    const token = getToken("auth-token");
    console.log("TESTING3",token);
    setIsAuthenticated(!!token);
    setIsLoading(false);
  }, []);


  return isLoading ? <MainSkeletonLoader /> : isAuthenticated ? <Dashboard /> : <Login />;
}