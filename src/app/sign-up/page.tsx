"use client";
import { useState } from "react";
import OrganisationDetails from "./components/OrganisationDetails";
import UserDetails from "./components/UserDetails";
import OtpVerification from "./components/OtpVerification";
import strings from "../stringFiles/string-signup/signUp.json";
import ContentLoader from "react-content-loader";
// export default function SignUp() {
//     const [step, setStep] = useState<number>(1);

//     const handleNext = () => {
//         setStep((prev) => prev + 1);
//     };

//     const handleBack = () => {
//       if (step > 1) setStep(step - 1);
//     };



//     // return (
//     //      <div className="flex flex-col md:flex-row w-full h-full items-center justify-center ">


//     //       {/* Left Side Image */}
//     //       <div className="w-1/2 flex">


//     //         {/* Laptop Image -  */}
//     //         <div className=" hidden md:block relative rounded-lg py-5 pl-5 h-screen ">

//     //           <img
//     //             src="/laptopBanner.png"
//     //             alt="Signup"
//     //             className="h-full w-full object-cover rounded-lg"
//     //           />



//     //           <div className="absolute bottom-20 left-20 text-white ">

//     //             <h2 className="font-['Open_Sans'] text-[67px]  font-bold">
//     //               {strings.signup}
//     //             </h2>

//     //             <p className="font-['Open_Sans'] text-[25px] w-[90%] font-thin">
//     //               {strings.subTitle}
//     //             </p>

//     //           </div>

//     //         </div>

//     //         {/* Mobile Image  */}
//     //         <div className="w-full block md:hidden text-center">

//     //           <img
//     //             src="/mobileBanner.svg"
//     //             alt="Mobile View"
//     //             className="w-[15%] mx-auto mt-[60px]"
//     //           />

//     //           <h2 className="font-['Open_Sans'] text-[36px]  mt-2 mb-1 font-bold">
//     //             {strings.signup}
//     //           </h2>

//     //           <p className="font-['Open_Sans'] text-[16px] font-extralight px-4 mb-7">
//     //             {strings.subTitle}
//     //           </p>

//     //         </div>


//     //       </div>

//     //       {/* Right Side Form */}
//     //       <div className="w-[100%] md:w-1/2 h-[100%] flex flex-col items-center justify-center">

//     //         {step === 1 && (
//     //             <OrganisationDetails onNext={handleNext} />
//     //         )}
//     //         {step === 2 && (
//     //             <UserDetails onNext={handleNext} onBack={handleBack} />
//     //         )}
//     //         {step === 3 && (
//     //             <OtpVerification onBack={handleBack}/>
//     //         )}

//     //        </div>

//     //     </div>
//     // );
// }


export default function SignUp() {
  const [step, setStep] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const handleNext = () => {
    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="flex flex-col md:flex-row w-full h-full items-center justify-center">

      {/* Left Side Image */}
      <div className="w-1/2 flex">

        {/* ✅ Left Side Image with Skeleton Loader */}
       
          {/* Show Skeleton Loader Until API is Loaded */}
          {step === 1 && isLoading ? (
            
            <ContentLoader
              speed={2}
              width="100%"
              height="100%"
              viewBox="0 0 700 750"
              backgroundColor="#f3f3f3"
              foregroundColor="#ecebeb"
              className="h-full w-full rounded-lg m-8"
            >
              <rect x="0" y="0" rx="8" ry="8" width="100%" height="100%" />
            </ContentLoader>
          ) : ( <div className="hidden md:block relative rounded-lg py-5 pl-5 h-screen">
            <img
              src="/laptopBanner.png"
              alt="Signup"
              className="h-full w-full object-cover rounded-lg"
            />
            <div className="absolute bottom-20 left-20 text-white">
              <h2 className="font-['Open_Sans'] text-[67px] font-bold">
                {strings.signup}
              </h2>
              <p className="font-['Open_Sans'] text-[25px] w-[90%] font-thin">
                {strings.subTitle}
              </p>
            </div>
          </div>
          )}



      

        {/* Mobile Image */}
        {step === 1 && isLoading ? (
          <div className="w-full block md:hidden text-center">
            <ContentLoader
              speed={2}
              width="15%"
              height="15%"
              viewBox="0 0 15 15"
              backgroundColor="#f3f3f3"
              foregroundColor="#ecebeb"
              className="h-full w-full rounded-lg"
            >
              <rect x="0" y="0" rx="8" ry="8" width="90%" height="90%" />
{/*            
              <rect x="0" y="0" rx="4" ry="4" width="100%" height="44" />
           
              <rect x="0" y="0" rx="4" ry="4" width="100%" height="44" /> */}
            </ContentLoader>
      </div>

      
          ) :(<div className="w-full block md:hidden text-center">
          <img
            src="/mobileBanner.svg"
            alt="Mobile View"
            className="w-[15%] mx-auto mt-[60px]"
          />
          <h2 className="font-['Open_Sans'] text-[36px] mt-2 mb-1 font-bold">
            {strings.signup}
          </h2>
          <p className="font-['Open_Sans'] text-[16px] font-extralight px-4 mb-7">
            {strings.subTitle}
          </p>
        </div>)}
      </div>

      {/* Right Side Form */}
      <div className="w-[100%] md:w-1/2 h-[100%] flex flex-col items-center justify-center">
        {step === 1 && (
          <OrganisationDetails onNext={handleNext} setIsLoading={setIsLoading} />
        )}
        {step === 2 && <UserDetails onNext={handleNext} onBack={handleBack} />}
        {step === 3 && <OtpVerification onBack={handleBack} />}
      </div>
    </div>
  );

}
