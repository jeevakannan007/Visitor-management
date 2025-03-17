"use client";
import { useEffect } from "react";
import strings from "../stringFiles/dashboard/sideMenu.json";

export default function Dashboard() {
  useEffect(() => {
   const token = localStorage.getItem('authToken')
   console.log("token:::",token);
   
  }, [])
  return (
    <div className="flex flex-row w-full h-full ">
      <div className="w-[272px] h-full bg-[#142A38] py-8 px-6">
        <div className="flex items-center pb-15">
          <div className="w-10 h-10">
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

          <div>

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
        Visitor Management
        <div className="my-2 mx-auto w-full h-[94%] rounded-md bg-white border border-[#A6B4BA]">
        </div>
      </div>

    </div>
  );
}
