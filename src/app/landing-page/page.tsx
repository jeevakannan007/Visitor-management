"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { getCookie } from "cookies-next";
import MainSkeletonLoader from "../../Loader/MainSkeletonLoader";
import VisitorPage from "../visitor/page";
import Login from "../sign-in/page";
import strings from "../stringFiles/string-signup/signUp.json";
import EmployeePage from "../employee/page";
import { hasPagePermission } from "../RBAC-utilities/permission";
import NoPageAccess from "../access-denied/page";

export const getToken = (token_name: string) => {
  return getCookie(token_name);
};

export default function Landing() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  const router = useRouter();
  const pathName = usePathname();

  useEffect(() => {
    const token = getToken("auth-token");
    const isLoggedIn = !!token;
    setIsAuthenticated(isLoggedIn);

    const protectedRoutes = ["/visitor", "/employee"];

    if (isLoggedIn) {
        if (pathName === "/visitor" && hasPagePermission("visitor")) {
          router.replace("/visitor");
        }
        else if (pathName === "/employee" &&  hasPagePermission("employee")) {
          router.replace("/employee");
        } else {
          if(hasPagePermission("visitor"))
          {  
            router.replace("/visitor");
          }
          else if(hasPagePermission("employee"))
          { 
            router.replace("/employee");
          }
          else {
            router.replace("/access-denied");
          }
        }
    } else {
      if (protectedRoutes.includes(pathName)) {
        router.replace("/sign-in");
      }
    }

    const timeout = setTimeout(() => {
      setIsLoading(false);
    }, 700);

    return () => clearTimeout(timeout);
  }, [pathName]);

  if (isLoading) return <MainSkeletonLoader />;

  if (isAuthenticated && pathName === "/visitor") return <VisitorPage />;
  if (isAuthenticated && pathName === "/employee") return <EmployeePage />;
  if (isAuthenticated && pathName === "/access-denied" ) return <NoPageAccess />
  if (!isAuthenticated && pathName === "/sign-in") return <Login />;
  if (!isAuthenticated && pathName === "/") {
    return (
      <div
        className="relative w-full min-h-screen bg-center bg-no-repeat bg-cover sm:bg-contain"
        style={{
          backgroundImage: "url('/DOORWAY_with_ss.svg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute top-4 right-4 flex flex-col sm:flex-row gap-2 z-10 p-4 btn-main">
          <button
            className="sign-in"
            onClick={() => router.push("/sign-in")}
          >
            {strings.SIGNIN}
          </button>
          <button
            className="sign-up"
            onClick={() => router.push("/sign-up")}
          >
            {strings.SIGNUP}
          </button>
        </div>
      </div>
    );
  }
}
