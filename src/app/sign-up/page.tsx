"use client";
import { useEffect, useState } from "react";
import OrganisationDetails from "./components/OrganisationDetails";
import UserDetails from "./components/UserDetails";
import OtpVerification from "./components/OtpVerification";
import strings from "../stringFiles/string-signup/signUp.json"

export default function SignUp() {
    const [step, setStep] = useState<number>(1);

    const handleNext = () => {
        setStep((prev) => prev + 1);
    };

    const handleBack = () => {
      if (step > 1) setStep(step - 1);
    };

    return (
         <div className="flex flex-col md:flex-row w-full h-full items-center justify-center ">
    
    
          {/* Left Side Image */}
          <div className="w-1/2 flex">
    
    
            {/* Laptop Image -  */}
            <div className=" hidden md:block relative rounded-lg p-5 h-screen ">
    
              <img
                src="/laptopBanner.png"
                alt="Signup"
                className="h-full w-full object-cover rounded-lg"
              />
    
    
    
              <div className="absolute bottom-20 left-20 text-white ">
    
                <h2 className="font-['Open_Sans'] text-[67px]  font-bold">
                  {strings.signup}
                </h2>
    
                <p className="font-['Open_Sans'] text-[25px] w-[90%] font-thin">
                  {strings.subTitle}
                </p>
    
              </div>
    
            </div>
    
            {/* Mobile Image  */}
            <div className="w-full block md:hidden text-center">
    
              <img
                src="/mobileBanner.svg"
                alt="Mobile View"
                className="w-[15%] mx-auto mt-[60px]"
              />
    
              <h2 className="font-['Open_Sans'] text-[36px]  mt-2 mb-1 font-bold">
                {strings.signup}
              </h2>
    
              <p className="font-['Open_Sans'] text-[16px] font-extralight px-4 mb-7">
                {strings.subTitle}
              </p>
    
            </div>
    
    
          </div>
    
          {/* Right Side Form */}
          <div className="w-[100%] md:w-1/2 h-[100%] flex flex-col items-center justify-center pr-4">
     
            {step === 1 && (
                <OrganisationDetails onNext={handleNext} />
            )}
            {step === 2 && (
                <UserDetails onNext={handleNext} onBack={handleBack} />
            )}
            {step === 3 && (
                <OtpVerification onBack={handleBack}/>
            )}
       
           </div>
    
        </div>
    );
}
