"use client";
import strings from "../stringFiles/dashboard/sideMenu.json";
import { useEffect } from "react";
import {useRouter} from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  useEffect(() => {
    
    for (let i = 0; i < 10; i++) {
      window.history.pushState(null, "", "/dashboard");
    }

    const handlePopState = () => {
      const previousPath = document.referrer;
     
      if (previousPath === "/" || previousPath === "/sign-up") {
        window.history.pushState(null, "", "/dashboard");
          router.push("/dashboard");
      }
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
        window.removeEventListener("popstate", handlePopState);
    };
}, [router]);
  
  return (
    <div className="flex flex-row w-full h-full ">
      {/* Side Bar Menu */}
      <div className="w-[272px] h-full bg-[#142A38] py-8 px-6">
        {/* LOGO */}
        <div className="flex items-center pb-15">
          <div className="w-[30px] h-[30px]">
            <i >
              <img
                src="/DoorWayLogo.svg"
                alt="icon"
                className="w-full h-full"
              />
            </i>
          </div>
          <span className="ml-2 text-[#B99439] font-[Poppins] text-[20px]">{strings.doorway}</span>
        </div>

        <div className="h-[86%]">
          {/* Navigator */}
          <div className="space-y-3">
            {/* Dash Board */}
            <div className="flex items-center my-[2px] mx-[3px]">
              <div className="w-[18px] h-[19px]">
                <i >
                  <img
                    src="/activeDashBoardIcon.svg"
                    alt="icon"
                    className="w-full h-full"
                  />
                </i>
              </div>
              <span className="ml-4  text-[#F4F6F7] font-[Poppins] text-[14px]">{strings.dashboard}</span>
            </div>

            {/* Visitor */}
            <div className="flex items-center">
              <div className="w-[18px] h-[18px]">
                <i >
                  <img
                    src="/inactiveVisitorIcon.svg"
                    alt="icon"
                    className="w-full h-full"
                  />
                </i>
              </div>
              <span className="ml-4  text-[#7A8C96] font-[Poppins] text-[14px]">{strings.visitor}</span>
            </div>

            {/* Employee */}
            <div className="flex items-center">
              <div className="w-[24px] h-[24px]">
                <i >
                  <img
                    src="/inactiveEmployeeIcon.svg"
                    alt="icon"
                    className="w-full h-full"
                  />
                </i>
              </div>
              <span className="ml-4 text-[#7A8C96] font-[Poppins] text-[14px]">{strings.employee}</span>
            </div>

            {/* Role & Permission */}
            <div className="flex items-center">
              <div className="w-[24px] h-[24px]">
                <i >
                  <img
                    src="/DoorWayLogo.svg"
                    alt="icon"
                    className="w-full h-full"
                  />
                </i>
              </div>
              <span className="ml-4 text-[#7A8C96] font-[Poppins] text-[14px]">{strings.rolePermission}</span>
            </div>

            {/* Settings */}
            <div className="flex items-center">
              <div className="w-[24px] h-[24px]">
                <i >
                  <img
                    src="/DoorWayLogo.svg"
                    alt="icon"
                    className="w-full h-full"
                  />
                </i>
              </div>
              <span className="ml-4 text-[#7A8C96] font-[Poppins] text-[14px]">{strings.settings}</span>
            </div>
          </div>

          <div className="flex items-center pb-15">
            <div className="w-5 h-5">
              <i >
                <img
                  src="/signOutIcon.svg"
                  alt="icon"
                  className="w-full h-full"
                />
              </i>
            </div>
            <span className="ml-5 text-[#7A8C96] text-[16px]">{strings.signOut}</span>
          </div>

        </div>
      </div>
      <div className="w-full bg-gray-100 h-full px-6 pt-4 text-[#373D42] font-bold">
        {strings.visitorManagementTitle}
        <div className="my-2 mx-auto w-full h-[94%] rounded-md bg-white border border-[#A6B4BA]">
        </div>
      </div>

    </div>
  );
}
