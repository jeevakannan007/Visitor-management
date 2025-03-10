"use client";

import { useState } from "react";
import validateForm from "../../utils/validations/user-details-validation";
import strings from "../../stringFiles/string-signup/user-details.json";
import toast, { Toaster } from "react-hot-toast";
import Link from "next/link";
import axios from "axios";


export default function UserDetails({
  onNext,
}: {
  onNext: () => void;
}) {

  const [userFormData, setUserFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    userName: "",
    password: "",
  });

  const [userErrors, setUserErrors] = useState({
    firstName: "",
    lastName: "",
    email: "",
    userName: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
   
    setUserFormData({ ...userFormData, [e.target.name]: e.target.value.trim()});
 
    console.log(e.target.value)
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();


    if ((!userFormData.firstName) && (!userFormData.email) && (!userFormData.userName) && (!userFormData.password)) {
      toast.error("All fields are required!");
      return;
    }

    let toastErrors = [];

    if (!userFormData.firstName) {
      console.log(userFormData.firstName)
      toastErrors.push("First Name");
    }

    if (!userFormData.email) {
      toastErrors.push("Email");
    }

    if (!userFormData.userName) {
      toastErrors.push("User Name");
    }

    if (!userFormData.password) {
      toastErrors.push("Password");
    }

    if (toastErrors.length > 0) {
      toast.error(`${toastErrors.join(", ")} field(s) are required!`);
      return;
    }

    const validation = validateForm(userFormData);

    setUserErrors({
      firstName: validation.errors.firstName || "",
      lastName: validation.errors.lastName || "",
      email: validation.errors.email || "",
      userName: validation.errors.userName || "",
      password: validation.errors.password || "",
    });

    if (validation.isValid) {
      console.log("Submitted Data:", userFormData);
      // try {
      //   //  API POST request
      //   const response = await axios.post(
      //     "https://your-api-url.com/api/organisation", // <-- Replace with your API endpoint
      //     userFormData
      //   );
      // } catch (error: any) {
      //   console.error("Error:", error);
      //   toast.error(error.response?.data?.message || "Failed to create user.");
      // } finally {
      //   setLoading(false);
      // }
      onNext();
    }

  };


  return (

    <div className="flex flex-col md:flex-row w-full min-h-screen items-center justify-center ">


      {/* Left Side Image */}
      <div className="w-1/2 h-[100%] flex items-stretch">


        {/* Laptop Image -  */}
        
        <div className=" hidden md:block relative rounded-lg p-5 h-[100%] ">

         <img
            src="/laptopBanner.png"
            alt="Signup"
            className="h-[100%] w-full object-cover rounded-lg"
          />

          <div className="absolute bottom-20 left-20 text-white ">

            <h2 className="font-['Open_Sans'] text-[67px]  font-bold">
              {strings.signup}
            </h2>

            <p className="font-['Open_Sans'] text-[25px] font-thin">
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
      <div className="w-[100%] md:w-1/2 m-4 h-[100%] flex flex-col items-center justify-center">





        {/* Form page indicator */}
        <div className="flex items-center justify-center space-x-2 mb-2 ">
          {/* Icon 1 */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#285D76] text-white">
              {/* Icon for Organisation Details  */}
              <i >
                <img
                  src="/organisationLogo.svg"
                  alt="icon"
                  className="w-full h-full"
                />
              </i>
            </div>
            <span className="font-medium hidden xl:block">{strings.organisationDetails}</span>
          </div>

          {/* Line */}
          <div className="w-8 md:w-23 md:mr-4 xl:w-12 h-[2px] bg-[#285D76]"></div>

          {/* Icon 2  */}
          <div className="flex items-center pl-2 md:pl-0 space-x-2">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#285D76] text-white">
              <i >
                <img
                  src="/activeIcon2.svg"
                  alt="icon"
                  className="w-full h-full text-white"
                />
              </i>
            </div>
            <span className="text-gray-500 hidden xl:block">{strings.userDetails}</span>
          </div>

          {/* Line */}
          <div className="w-8 md:w-23 md:mr-4 xl:w-12 h-[2px] bg-[#285D76]"></div>

          {/* Icon 3  */}
          <div className="flex items-center pl-2 md:pl-0 space-x-2">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-500">
              <i >
                <img
                  src="/verify.svg"
                  alt="icon"
                  className="w-full h-full"
                />
              </i>
            </div>
            <span className="text-gray-500 hidden xl:block">{strings.verification}</span>
          </div>
        </div>





        {/* Form - Title */}
        <h2 className="text-[18px] lg:text-[26px] font-semibold leading-[54px] mt-4 lg:mt-12  text-center font-['Open_Sans']">
          {strings.userDetails}
        </h2>





        {/* Form */}
        <form onSubmit={handleSubmit} className="w-[97%] lg:w-[80%] md:px-10 px-4 py-6 md:py-10 space-y-5">

          <div className="flex flex-row justify-between gap-8 items-center">
            {/* First name */}
            <div className="w-[49%]">
              <label className={`block text-[14px] ${userErrors.firstName ? "text-[#F24141]" : "text-[#465058]"} h-[20px] font-medium`}>{strings.firstName}<span className="text-[14px] text-[#F24141]">*</span></label>
              <input
                type="text"
                name="firstName"
                className={`w-full rounded-[4px] h-[44px] p-3 border ${userErrors.firstName ? "border-2 border-[#F24141]" : "border-[#5F717B]"} 
                placeholder:text-[16px]    ${userErrors.firstName ? "placeholder: text-[#F24141]" : "placeholder: text-[#7A8C96]"}`}
                onChange={handleChange}
                placeholder={strings.firstNamePlaceHolder}
              />
            </div>

            {/* last name */}
            <div className="w-[49%]">
              <label className={`block text-[14px] ${userErrors.lastName ? "text-[#F24141]" : "text-[#465058]"} h-[20px] font-medium`}>{strings.lastName}</label>
              <input
                type="text"
                name="lastName"
                className={`w-full rounded-[4px] h-[44px] p-3 border ${userErrors.lastName ? "border-2 border-[#F24141]" : "border-[#5F717B]"} 
                placeholder:text-[16px]    ${userErrors.lastName ? "placeholder: text-[#F24141]" : "placeholder: text-[#7A8C96]"}`}
                onChange={handleChange}
                placeholder={strings.lastNamePlaceHolder}
              />
            </div>

          </div>


          {/* Email */}
          <div>
            <label className={`block text-[14px] ${userErrors.email ? "text-[#F24141]" : "text-[#465058]"} h-[20px] font-medium`}>{strings.email}<span className="text-[14px] text-[#F24141]">*</span></label>
            <input
              type="text"
              name="email"
              className={`w-full rounded-[4px] h-[44px] p-3 border ${userErrors.email ? "border-2 border-[#F24141]" : "border-[#5F717B]"} 
                placeholder:text-[16px] ${userErrors.email ? "placeholder: text-[#F24141]" : "placeholder: text-[#7A8C96]"}`}
              placeholder={strings.emailPlaceHolder}
              onChange={handleChange} />
          </div>


          {/* User name */}
          <div>
            <label className={`block text-[14px] ${userErrors.userName ? "text-[#F24141]" : "text-[#465058]"}  h-[20px] font-medium`}>{strings.userName}<span className="text-[14px] text-[#F24141]">*</span></label>
            <input
              type="text"
              name="userName"
              className={`w-full rounded-[4px] h-[44px] p-3 border-[1px] ${userErrors.userName ? "border-[#F24141]" : "border-[#5F717B]"}
                placeholder:text-[16px]  ${userErrors.userName ? "placeholder: text-[#F24141]" : "placeholder: text-[#7A8C96]"
                }`}
              onChange={handleChange}
              placeholder={strings.userNamePlaceHolder}
            />
          </div>


          {/* Password */}
          <div>
            <label className={`block text-[14px] ${userErrors.password ? "text-[#F24141]" : "text-[#465058]"}  h-[20px] font-medium`}>{strings.password}<span className="text-[14px] text-[#F24141]">*</span></label>
            <input
              type="password"
              name="password"
              className={`w-full rounded-[4px] h-[44px] p-3 border-[1px] ${userErrors.password ? "border-[#F24141]" : "border-[#5F717B]"}
                placeholder:text-[16px]  ${userErrors.password ? "placeholder: text-[#F24141]" : "placeholder: text-[#7A8C96]"
                }`}
              onChange={handleChange}
              placeholder={strings.passwordPlaceHolder}
            />
          </div>

          <button
            type="submit"
            className="w-full primary-btn text-white p-2 mt-4 text-[#F4F6F7] text-[20px] rounded hover:opacity-90 active:translate-y-1 cursor-pointer">
           {strings.next}
          </button>


        </form>

        <p className="text-center text-[16px] text-[#515F69] leading-[22px] my-4">{strings.signInDescription}
        <Link href="../" className="text-[16px] underline text-[#515F69] leading-[22px] hover:text-[17px] cursor-pointer" >{strings.signIn}</Link>
        </p>


        <div className="flex items-center pr-1">
            <div className="w-7 h-7 flex items-center justify-center">
              {/* Icon for Organisation Details  */}
              <i >
              <img
                  src="/leftArrow.svg"
                  alt="icon"
                  className="w-full h-full"
                />
              </i>
            </div>
            <Link href="/sign-up" className="text-[16px] text-[#515F69] leading-[22px] hover:text-[17px] cursor-pointer" >
         
         {strings.goBack}</Link>
          </div>
          

      </div>


      <Toaster
        position="top-right"
        toastOptions={{
          className: "bg-gray-800 text-white px-4 py-2 text-[17px] rounded-md shadow-md",
          duration: 3000,
          error: {
            style: {
              background: "#F24141",
              color: "#fff",
              whiteSpace: "normal",
              textAlign: "left",
              padding: "12px",
              borderRadius: "6px",
              maxWidth: "410px",
            },
            iconTheme: {
              primary: "#fff",
              secondary: "#F24141",
            },
          },
        }}
      />

    </div>
  );

}


