"use client";

import React, { useState, useEffect } from "react";
import ConfirmSignOut from "./ConfirmSignOut";
import strings from "./stringFiles/dashboard/sideMenu.json";
import { removeAllLocalStorageItem } from "./utils/helpers";
import { removeToken } from "./utils/CookiesManagement";
import { usePathname,useRouter } from "next/navigation";

const DoorwayLayout = ({ children }: { children: React.ReactNode }) => {
  const [isSignOutBoxOpened, setIsSignOutBoxOpened] = useState(false);
  const [activeComponent, setActiveComponent] = useState("");
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/employee")) setActiveComponent("employee");
    else if (pathname.startsWith("/visitor")) setActiveComponent("visitor");
    else if (pathname.startsWith("/dashboard")) setActiveComponent("dashboard");
    else setActiveComponent("");
  }, [pathname]);

  const handleNavigation = ( path: string) => {
    router.push(path);
  };

  const handleSignOut = () => {
    removeAllLocalStorageItem();
    removeToken("auth-token");
    removeToken("csrftoken");
    window.location.href = "/sign-in";
  };

  return (
    <div className="w-full h-full flex flex-row transition-all duration-300">
      <div className="md:w-[272px] w-[57px] h-full bg-[#142A38] py-8 md:px-6 px-[10px]">
        <div className="flex items-center pb-15">
          <div className="w-[30px] h-[30px]">
            <img src="/DoorWayLogo.svg" alt="icon" className="w-full h-full md:ml-0 ml-1" />
          </div>
          <span className="ml-2 text-[#B99439] font-[Poppins] text-[20px] md:block hidden">
            {strings.doorway}
          </span>
        </div>

        <div className="h-[86%] flex flex-col justify-center items-between">
          <div className="space-y-3">
            <div
              className={`hidden flex items-center h-[36px] md:w-[224px] w-[10px] pl-2 cursor-pointer rounded-[4px]
                ${activeComponent === "dashboard" ? "bg-[#FFFFFF1A] text-[#F4F6F7]" : "text-[#7A8C96]  hover:bg-[#FFFFFF08]"}`}
              onClick={() => handleNavigation("/dashboard")}
            >
              <div className="w-[18px] h-[19px]">
                <img
                  src={`${
                    activeComponent === "dashboard"
                      ? "/activeDashboardIcon.svg"
                      : "/inActiveDashboardIcon.svg"
                  }`}
                  alt="icon"
                  className="w-full h-full"
                />
              </div>
              <span className="ml-4 font-[Poppins] text-[14px] md:block hidden">
                {strings.dashboard}
              </span>
            </div>

            <div
              className={`flex items-center h-[36px] md:w-[224px] w-[38px] pl-2 rounded-[4px] cursor-pointer
                ${
                  activeComponent === "visitor"
                    ? "bg-[#FFFFFF1A] text-[#F4F6F7]"
                    : "text-[#7A8C96] hover:bg-[#FFFFFF08]"
                    }  `}
              onClick={() => handleNavigation("/visitor")}
            >
              <div className="w-[18px] h-[18px]">
                <img
                  src={`${
                    activeComponent === "visitor"
                      ? "/activeVisitorIcon.svg"
                      : "/inactiveVisitorIcon.svg"
                  }`}
                  alt="icon"
                  className="w-full h-full"
                />
              </div>
              <span className="ml-4 font-[Poppins] text-[14px] md:block hidden">
                {strings.visitor}
              </span>
            </div>

            <div
              className={`flex items-center h-[36px] md:w-[224px] w-[38px] pl-2 cursor-pointer rounded-[4px]
                ${
                  activeComponent === "employee"
                    ? "bg-[#FFFFFF1A] text-[#F4F6F7]"
                    : "text-[#7A8C96] hover:bg-[#FFFFFF08]"
                }`}
              onClick={() => handleNavigation( "/employee")}
            >
              <div className="w-[24px] h-[24px]">
                <img
                  src={`${
                    activeComponent === "employee"
                      ? "/activeEmployeeIcon.svg"
                      : "/inactiveEmployeeIcon.svg"
                  }`}
                  alt="icon"
                  className="w-full h-full"
                />
              </div>
              <span className="ml-4 font-[Poppins] text-[14px] md:block hidden">
                {strings.employee}
              </span>
            </div>
          </div>

          <div
            className="flex items-end mt-auto h-[24px] w-[112px] cursor-pointer"
            onClick={() => setIsSignOutBoxOpened(true)}
          >
            <div className="w-5 h-5 my-1 ml-1">
              <img
                src="/signOutIcon.svg"
                alt="icon"
                className="w-full h-full md:ml-0 ml-[6px]"
              />
            </div>
            <span className="ml-6 text-[#7A8C96] text-[16px] md:block hidden">
              {strings.signOut}
            </span>
          </div>
        </div>
      </div>

      <div className="w-full bg-gray-100 h-full md:px-6 px-2">{children}</div>

      {isSignOutBoxOpened && (
        <ConfirmSignOut
          onConfirmed={handleSignOut}
          onClose={() => setIsSignOutBoxOpened(false)}
        />
      )}
    </div>
  );
};

export default DoorwayLayout;
