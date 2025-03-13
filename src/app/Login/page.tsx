"use client";
import strings from "../stringFiles/string-signin/login.json";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { Eye, EyeOff } from "lucide-react";
import validateForm from "../utils/validations/sign-in-validation";
import ForgotPassword from "./components/ForgotPassword";



export default function Login() {
  const router = useRouter();

  const [signInFormData, setSignInFormData] = useState({
    userName: "",
   password: "",
   
  });

  const [signInErrors, setSignInErrors] = useState({
   userName: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);



  const handleChange = (e: React.ChangeEvent<HTMLInputElement >) => {
    setSignInFormData({ ...signInFormData, [e.target.name]: e.target.value.trim() });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();


    if (!signInFormData.userName && !signInFormData.password) {
      toast.error(strings.allFields);
      return;
    }

    let toastErrors = [];

    if (!signInFormData.userName) {
      toastErrors.push(strings.userNameField);
    }

    if (!signInFormData.password) {
      toastErrors.push(strings.passwordField);
    }
 

    if (toastErrors.length > 0) {
      toast.error(`${toastErrors.join(", ")} ${strings.requiredFieldsMessage}`);
      return;
    }

   // ✅ Now validate the form data
   const validation = validateForm(signInFormData);

   // ✅ Immediately use validation.errors (DO NOT WAIT FOR setSignInErrors)
   const { userName, password } = validation.errors;

   // ✅ Update the errors state for UI reference
   setSignInErrors({
     userName: userName || "",
     password: password || "",
   });

   // ✅ Now, use validation.errors directly for toast error message
   let toastUserInvalids = [];

  
   if (userName) {
     toastUserInvalids.push(userName);
   }

   if (password) {
     toastUserInvalids.push(password);
   }

   // ✅ If there are any invalid fields, show the toast
   if (toastUserInvalids.length > 0) {
     toast.error(`${toastUserInvalids.join("\n")}\n${strings["Invalid fields"]}`);
     return;
   }

    if (validation.isValid) {
      console.log("Submitted Data:", signInFormData);
    }

  };


  return (

    <div className="flex flex-col md:flex-row w-full h-full items-center justify-center ">


      {/* Left Side Image */}
      <div className="w-1/2 flex">


        {/* Laptop Image -  */}
        <div className=" hidden md:block relative rounded-lg py-5 pl-5 h-screen ">
          
          <img
            src="/laptopBanner.png"
            alt="Signup"
            className="h-full w-full object-cover rounded-lg"
          />



          <div className="absolute bottom-20 left-20 text-white ">

            <h2 className="font-['Open_Sans'] text-[67px]  font-bold">
              {strings.signIn}
            </h2>

            <p className="font-['Open_Sans'] text-[25px] font-thin">
              {strings.subTitle}
            </p>

          </div>

        </div>


      </div>

      {/* Right Side Form */}
      <div className="w-[100%] md:w-1/2 h-[100%] flex flex-col items-center justify-center">

      <div className="w-full block text-center">

          <img
            src="/mobileBanner.svg"
            alt="Mobile View"
            className="w-22 mx-auto mt-[20px]"
          />

        </div>
       
        {/* Form - Title */}
        <h2 className="text-[22px] lg:text-[26px] font-semibold leading-[54px] mt-4 lg:mt-6  text-center font-['Open_Sans']">
          {strings.signIn}
        </h2>
        {/* Form - subTitle for mobile */}
        <p className="font-['Open_Sans'] text-[16px] block md:hidden font-extralight px-4 mb-7">
            {strings.subTitle}
          </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="w-[97%] lg:w-[90%] md:px-10 px-4 py-6 md:py-10 space-y-2 flex flex-col jusify-end">

            {/* User name */}
            <div>
            <label className={`block text-[14px] text-[#465058] h-[20px] font-medium`}>{strings.userName}<span className="text-[14px] text-[#F24141]">*</span></label>
            <input
              type="text"
              name="userName"
              value={signInFormData.userName}
              autoComplete="off"
              className={`w-full rounded-[4px] h-[44px] mt-1 p-3 border-[1px] border-[#5F717B] focus:outline-none mb-3`}
              onChange={handleChange}
              placeholder={strings.userNamePlaceholder}
            />
          </div>


          {/* Password */}
          <div>
            <label className={`block text-[14px] text-[#465058]  h-[20px] font-medium`}>{strings.password}<span className="text-[14px] text-[#F24141]">*</span></label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="off"
                value={signInFormData.password}
                className={`w-full rounded-[4px] h-[44px] mt-1 p-3 border-[1px] border-[#5F717B] focus:outline-none focus:border-[#5F717B]`}
                onChange={handleChange}
                placeholder={strings.passwordPlaceholder}
              />
              <div
                className="absolute top-3 right-3 text-[#5F717B] cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
              </div>
            </div>
          </div>

        <ForgotPassword />         

          <button
            type="submit"
            className="w-full primary-btn text-white p-2 mt-4 text-[#F4F6F7] text-[20px] rounded hover:opacity-90 active:translate-y-1 cursor-pointer">
            {strings.signIn}
          </button>
        </form>

        <p className="text-center text-[16px] text-[#515F69] leading-[22px] my-4">{strings["don'tHaveAccount"]}
          <Link href="/sign-up" className="text-[16px] underline text-[#285D76] leading-[22px] hover:text-[17px] cursor-pointer" >{strings.signUp}</Link>

        </p>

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
