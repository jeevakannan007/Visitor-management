"use client"
import { useEffect, useState } from "react";
import Login from "./Login/page";
import Visitor from "../app/visitor/page"
import { getCookie } from 'cookies-next'; 

export const getToken = (token_name: string) => {
  const token = getCookie(token_name);
  return token;
};

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const token = getToken("auth-token");
    
    setIsAuthenticated(!!token);
  }, []);


  return isAuthenticated ? <Visitor /> : <Login />;
}