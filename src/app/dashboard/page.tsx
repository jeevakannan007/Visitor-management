"use client";
import strings from "../stringFiles/dashboard/sideMenu.json";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardPage from "./components/Dashboard-Components/DashboardPage";
import Visitor from "./components/Visitor-Components/Visitor";
import Employee from "./components/Employee-Components/Employee";

export default function Dashboard() {
  const router = useRouter();
  const [activeComponent, setActiveComponent] = useState("dashboard");
  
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
  
  const renderComponent = () => {
    switch (activeComponent) {
      case "dashboard":
        return <DashboardPage />;
      case "visitor":
        return <Visitor />;
      case "employee":
        return <Employee />;
      default:
        return <Dashboard />;
    }
  };
  
  return (
    <div className="w-full h-full flex flex-row transition-all duration-300">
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

        <div className="h-[86%] flex flex-col justify-center items-between">
          {/* Navigator */}
          <div className="space-y-3">
            {/* Dash Board */}
            <div className={`flex items-center h-[36px] w-[224px] pl-2 cursor-pointer rounded-[4px]
            ${ activeComponent === "dashboard" ?"bg-[#FFFFFF1A] text-[#F4F6F7]" : "text-[#7A8C96]  hover:bg-[#FFFFFF08]" }`}
              onClick={() => setActiveComponent("dashboard")}>
              <div className="w-[18px] h-[19px]">
                <i >
                  <img
                    src={`${activeComponent === "dashboard" ? "/activeDashboardIcon.svg" : "/inActiveDashboardIcon.svg"}`}
                    alt="icon"
                    className="w-full h-full"
                  />
                </i>
              </div>
              <span className="ml-4  font-[Poppins] text-[14px]">{strings.dashboard}</span>
            </div>

            {/* Visitor */}
            <div className={`flex items-center h-[36px] w-[224px] pl-2 cursor-pointer rounded-[4px]
            ${ activeComponent === "visitor" ? "bg-[#FFFFFF1A] text-[#F4F6F7]" : "text-[#7A8C96] hover:bg-[#FFFFFF08]" }`}
              onClick={() => setActiveComponent("visitor")}>
              <div className="w-[18px] h-[18px]">
                <i >
                  <img
                    src={`${activeComponent === "visitor" ? "/activeVisitorIcon.svg" : "/inactiveVisitorIcon.svg"}`}
                    alt="icon"
                    className="w-full h-full"
                  />
                </i>
              </div>
              <span className="ml-4  font-[Poppins] text-[14px]">{strings.visitor}</span>
            </div>

            {/* Employee */}
            <div className={`flex items-center h-[36px] w-[224px] pl-2 cursor-pointer rounded-[4px]
            ${ activeComponent === "employee" ? "bg-[#FFFFFF1A] text-[#F4F6F7]" : "text-[#7A8C96] hover:bg-[#FFFFFF08]" }`}
              onClick={() => setActiveComponent("employee")}>
              <div className="w-[24px] h-[24px]">
                <i >
                  <img
                    src={`${activeComponent === "employee" ? "/activeEmployeeIcon.svg" : "/inactiveEmployeeIcon.svg"}`}
                    alt="icon"
                    className="w-full h-full"
                  />
                </i>
              </div>
              <span className="ml-4 font-[Poppins] text-[14px]">{strings.employee}</span>
            </div>
            
          </div>

          <div className="flex items-end mt-auto h-[24px] w-[112px]">
            <div className="w-5 h-5 my-1 ml-1">
              <i >
                <img
                  src="/signOutIcon.svg"
                  alt="icon"
                  className="w-full h-full"
                />
              </i>
            </div>
            <span className="ml-6 text-[#7A8C96] text-[16px]">{strings.signOut}</span>
          </div>

        </div>
      </div>
      <div className="w-full bg-gray-100 h-full px-6">
      {renderComponent()}
      </div>

    </div>
  );
}
