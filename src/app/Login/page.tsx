"use client";

import strings from "../stringFiles/string-signin/login.json";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { Eye, EyeOff } from "lucide-react";
import validateForm from "../utils/validations/sign-in-validation";
import ForgotPassword from "./components/ForgotPassword";
import { signin } from "../utils/apiServices";
import { storeToken } from "../utils/CookiesManagement";

export default function Login() {
  const router = useRouter();

  const [signInFormData, setSignInFormData] = useState({
    username_or_email: "",
    password: "",

  });

  const [signInErrors, setSignInErrors] = useState({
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

    let toastErrors = [];

    if (!signInFormData.username_or_email) {
      toastErrors.push(strings.userNameField);
    }
    if (!signInFormData.password) {
      toastErrors.push(strings.passwordField);
    }
    if (toastErrors.length > 0) {
      toast.error(`${toastErrors.join(", ")} ${strings.requiredFieldsMessage}`);
      return;
    }

    const validation = validateForm(signInFormData);
    const { username_or_email, password } = validation.errors;

    setSignInErrors({
      username_or_email: username_or_email || "",
      password: password || "",
    });


    let toastUserInvalids = [];

    if (username_or_email) {
      toastUserInvalids.push(username_or_email);
    }
    if (password) {
      toastUserInvalids.push(password);
    }
    if (toastUserInvalids.length > 0) {
      toast.error(`${toastUserInvalids.join("\n")}\n${strings["Invalid fields"]}`);
      return;
    }

    if (validation.isValid) {
     
      const response = await signin(signInFormData);

      if (response.status_code === 200) {
        storeToken(JSON.stringify(response.body.token));
        toast.dismiss();
        toast.success(response.body.message)
        router.push("/dashboard");
      }
      else {
        toast.dismiss();
        toast.error(response.message);
      }
    }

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
    </div>
  );

}
