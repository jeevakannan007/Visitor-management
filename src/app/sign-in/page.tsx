"use client";

import strings from "../stringFiles/string-signin/login.json";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { Eye, EyeOff } from "lucide-react";
import { signin } from "../utils/apiServices";
import { storeToken } from "../utils/CookiesManagement";
import { setLocalStorageItem } from "../utils/helpers";
import ForgotPassword from "./components/ForgotPassword";
import { hasPagePermission } from "../RBAC-utilities/permission";

export default function Login() {
  const router = useRouter();
  const [isSubmitLoading, setIsSubmitLoading] = useState<boolean>(false);
  const [accessVisitorPage, setAccessVisitorPage] = useState<boolean>(hasPagePermission("visitor"));
  const [accessEmployeePage, setAccessEmployeePage] = useState<boolean>(hasPagePermission("employee"));

  const [signInFormData, setSignInFormData] = useState({
    username_or_email: "",
    password: "",

  });


  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSignInFormData({ ...signInFormData, [e.target.name]: e.target.value.trim() });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.dismiss();

    if (!signInFormData.username_or_email && !signInFormData.password) {
      toast.error(strings.allFields);
      return;
    }

    if (!signInFormData.username_or_email) {
      toast.error(strings.userName+strings.requiredFieldsMessage);
      return;
    }

    if (!signInFormData.password) {
      toast.error(strings.password+strings.requiredFieldsMessage);
      return;
    }
    setIsSubmitLoading(true);
    const response = await signin(signInFormData);
    
    if (response.status_code === 200) {
      setLocalStorageItem("Permission_list", JSON.stringify(response.body.userInfo.feature_permissions));
      storeToken(JSON.stringify(response.body.token));
      setLocalStorageItem("userInfo", JSON.stringify(response.body.userInfo));
      if(hasPagePermission("visitor"))
      { 
        router.replace("/visitor");
      }
      else if(hasPagePermission("employee")) {
        router.replace("/employee");
      }
      else {
        router.replace("/access-denied");
      }
      toast.dismiss();
      setIsSubmitLoading(false);
      toast.success(response.body.message)
    }
    else {
      toast.dismiss();
      toast.error(response.message);
      setIsSubmitLoading(false);
    }

  };


  const handleClick = () => {
    router.replace('/sign-up');
  };

  return (

    <div className="flex flex-col md:flex-row w-full h-full items-center justify-center ">

      <div className="w-1/2 flex">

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

      <div className="w-[100%] md:w-1/2 h-[100%] flex flex-col items-center justify-center">

        <div className="w-full block text-center">

          <img
            src="/mobileBanner.svg"
            alt="Mobile View"
            className="w-22 mx-auto mt-[20px]"
          />

        </div>

        <h2 className="text-[22px] lg:text-[26px] font-semibold leading-[54px] mt-4 lg:mt-6  text-center font-['Open_Sans']">
          {strings.signIn}
        </h2>

        <p className="font-['Open_Sans'] text-[16px] block md:hidden font-extralight px-4 mb-7">
          {strings.subTitle}
        </p>

        <form onSubmit={handleSubmit} className="w-[97%] lg:w-[90%] md:px-10 px-4 py-6 md:py-10 space-y-2 flex flex-col jusify-end">

          <div>
            <label className={`block text-[14px] text-[#465058] h-[20px] font-medium`}>{strings.userName}<span className="text-[14px] text-[#F24141]">*</span></label>
            <input
              type="text"
              name="username_or_email"
              value={signInFormData.username_or_email}
              autoComplete="off"
              className={`w-full rounded-[4px] h-[44px] mt-1 p-3 border-[1px] border-[#5F717B] focus:outline-none mb-3`}
              onChange={handleChange}
              placeholder={strings.userNamePlaceholder}
            />
          </div>

          <div>
            <label className={`block text-[14px] text-[#465058]  h-[20px] font-medium`}>{strings.password}<span className="text-[14px] text-[#F24141]">*</span></label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="off"
                value={signInFormData.password}
                className={`w-full rounded-[4px] h-[44px] mt-1 p-3 border-[1px] border-[#5F717B] focus:outline-none focus:border-[#5F717B] password_input`}
                onChange={handleChange}
                placeholder={strings.passwordPlaceholder}
              />
              <div
                className="absolute top-4 right-3 text-[#5F717B] cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20}/> : <Eye size={20} /> }
              </div>
            </div>
          </div>
          <ForgotPassword /> 
          <button
            type="submit"
            className="w-full primary-btn text-white p-2 mt-4 flex items-center justify-center text-[#F4F6F7] text-[20px] rounded hover:opacity-90 active:translate-y-1 cursor-pointer">
            {isSubmitLoading ?
              (
                <svg
                  className="animate-spin h-7 w-7 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  ></path>
                </svg>
              ) : (
                strings.signIn
              )}
          </button>
        </form>

        <p className="text-center text-[16px] text-[#515F69] leading-[22px] my-4">{strings["don'tHaveAccount"]}
          {/* <Link href="/sign-up" className="text-[16px] underline text-[#285D76] leading-[22px] hover:text-[17px] cursor-pointer" > {strings.signUp}</Link>
           */}
    <span
      onClick={handleClick}
      className="text-[16px] underline text-[#285D76] leading-[22px] hover:text-[17px] cursor-pointer"
    >
      {strings?.signUp ?? 'Sign Up'}
    </span>
        </p>
      </div>
    </div>
  );

}
