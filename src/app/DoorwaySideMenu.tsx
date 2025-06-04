"use client";

import React, { useState, useEffect } from "react";
import ConfirmSignOut from "./ConfirmSignOut";
import strings from "./stringFiles/dashboard/sideMenu.json";
import { removeAllLocalStorageItem, setLocalStorageItem } from "./utils/helpers";
import { removeToken } from "./utils/CookiesManagement";
import { usePathname, useRouter } from "next/navigation";
import { hasPagePermission } from "./RBAC-utilities/permission";
import MainSkeletonLoader from "../Loader/MainSkeletonLoader";
import { getFeaturePermissionList } from "./utils/apiServices";
import toast from "react-hot-toast";

const DoorwayLayout = ({ children }: { children: React.ReactNode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSignOutBoxOpened, setIsSignOutBoxOpened] = useState(false);
  const [activeComponent, setActiveComponent] = useState("");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasVisitorPageAccess, setHasVisitorPageAccess] = useState<boolean>(hasPagePermission("visitor"));
  const [hasEmployeePageAccess, setHasEmployeePageAccess] = useState<boolean>(hasPagePermission("employee"));

  useEffect(() => {
    setIsLoading(false);
  }, [])

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/employee")) setActiveComponent("employee");
    else if (pathname.startsWith("/role")) setActiveComponent("role");
    else if (pathname.startsWith("/visitor")) setActiveComponent("visitor");
    else if (pathname.startsWith("/dashboard")) setActiveComponent("dashboard");
    else setActiveComponent("");
  }, [pathname]);

  useEffect(() => {
    fetchPermissionList();
  }, [pathname]);

  const fetchPermissionList = async () => {
    try {
      const response = await getFeaturePermissionList();

      if (response.status_code === 200) {
        setLocalStorageItem(
          "Permission_list",
          JSON.stringify(response.body.feature_permission_list)
        );
      }
      else {
        toast.dismiss();
        toast.error(response.message);
      }
    } catch (error) {
      toast.dismiss();
      toast.error((error as Error)?.message);
    }
  };

  const handleNavigation = (path: string) => {
    router.push(path);
  };

  const handleSignOut = () => {
    removeAllLocalStorageItem();
    removeToken("auth-token");
    removeToken("csrftoken");
    window.location.href = "/sign-in";
  };

  const handleOutModal = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
          if (e.target === e.currentTarget) {
            setIsMenuOpen(false);
          }
  
      };


  return isLoading ? <MainSkeletonLoader/> : (
    <div className="w-full h-full flex flex-row transition-all duration-300">
      <div className={`${isMenuOpen ? 'fixed inset-0 bg-[rgba(0,0,0,0.5)] flex justify-start z-20 w-full'  : 'md:block hidden' }`} onClick={handleOutModal}>
      <div className={`${isMenuOpen ? 'relative responsive-width z-20' : 'w-[272px] '} bg-[#142A38] h-full py-8 px-6`} >
        <div className={`flex items-center pb-15`}>
          <div className="w-[30px] h-[30px]">
            <img src="/DoorWayLogo.svg" alt="icon" className="w-full h-full ml-0 " />
          </div>
          <span className={`ml-2 text-[#B99439] font-[Poppins] text-[20px]`}>
            {strings.doorway}
          </span>
        </div>

        <div className="h-[86%] flex flex-col justify-between items-between">
          <div className={`space-y-3`}>
            <div
              className={`hidden items-center h-[36px] md:w-[224px] w-[10px] pl-2 cursor-pointer rounded-[4px]
                ${activeComponent === "dashboard" ? "bg-[#FFFFFF1A] text-[#F4F6F7]" : "text-[#7A8C96]  hover:bg-[#FFFFFF08]"}`}
              onClick={() => handleNavigation("/dashboard")}
            >
              <div className="w-[18px] h-[19px]">
                <img
                  src={`${activeComponent === "dashboard"
                      ? "/activeDashboardIcon.svg"
                      : "/inActiveDashboardIcon.svg"
                    }`}
                  alt="icon"
                  className="w-full h-full"
                />
              </div>
              <span className={`ml-4 font-[Poppins] text-[14px]`}>
                {strings.dashboard}
              </span>
            </div>

            <div
              className={`flex items-center h-[36px] responsive-hover-width pl-2 rounded-[4px] cursor-pointer
                ${activeComponent === "visitor"
                  ? "bg-[#FFFFFF1A] text-[#F4F6F7]"
                  : "text-[#7A8C96] hover:bg-[#FFFFFF08]"
                } ${!hasVisitorPageAccess && 'hidden'}`}
                onClick={() => handleNavigation("/visitor")}
            >
              <div className="w-[18px] h-[18px]">
                <img
                  src={`${activeComponent === "visitor"
                      ? "/activeVisitorIcon.svg"
                      : "/InactiveVisitorIcon.svg"
                    }`}
                  alt="icon"
                  className="w-full h-full"
                />
              </div>
              <span className={`ml-4 font-[Poppins] text-[14px] `}>
                {strings.visitor}
              </span>
            </div>

            <div
              className={`flex items-center h-[36px] responsive-hover-width pl-2 cursor-pointer rounded-[4px]
                ${activeComponent === "employee"
                  ? "bg-[#FFFFFF1A] text-[#F4F6F7]"
                  : "text-[#7A8C96] hover:bg-[#FFFFFF08]"
                } ${!hasEmployeePageAccess && 'hidden'}`}
              onClick={() => handleNavigation("/employee")}
            >
              <div className="w-[24px] h-[24px]">
                <img
                  src={`${activeComponent === "employee"
                      ? "/activeEmployeeIcon.svg"
                      : "/inactiveEmployeeIcon.svg"
                    }`}
                  alt="icon"
                  className="w-full h-full"
                />
              </div>
              <span className={`ml-4 font-[Poppins] text-[14px]`}>
                {strings.employee}
              </span>
            </div>

            <div
              className={`flex items-center h-[36px] responsive-hover-width pl-2 cursor-pointer rounded-[4px]
                ${activeComponent === "role"
                  ? "bg-[#FFFFFF1A] text-[#F4F6F7]"
                  : "text-[#7A8C96] hover:bg-[#FFFFFF08]"
                } `}
              onClick={() => handleNavigation("/role")}
            >
              <div className="w-[24px] h-[24px]">
                <img
                  src={`${activeComponent === "role"
                      ? "/activeRoleIcon.svg"
                      : "/inactiveRolePermissionIcon.svg"
                    }`}
                  alt="icon"
                  className="w-full h-full"
                />
              </div>
              <span className={`ml-4 font-[Poppins] text-[14px]`}>
                {strings.rolePermission}
              </span>
            </div>


          </div>

          <div
            className={`flex mt-auto h-[24px] w-full cursor-pointer  items-end`}
            >
            
            
          <div >
            <p className="text-[#ffff] text-[10px] mb-2">{strings.powered_by}</p>
            <img src="/BlueWingsLogo.png" className="h-6" />
          </div>
          
        </div>
        </div>
        </div>
      </div>

      <div className="w-full bg-gray-100 h-full md:px-6 px-2 overflow-x-auto">
        {React.isValidElement(children)
          ? React.cloneElement(children as React.ReactElement<any>, {
            onToggleMenu: () => setIsMenuOpen(true),
          })
          : children}</div>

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
