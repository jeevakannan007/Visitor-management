"use client";

import { useState, useEffect } from "react";
import validateForm from "../../utils/validations/user-details-validation";
import strings from "../../stringFiles/string-signup/user-details.json";
import toast, { Toaster } from "react-hot-toast";
import Link from "next/link";
import { signup } from "../../utils/apiServices";
import { Eye, EyeOff } from "lucide-react";



export default function UserDetails({ onNext, onBack }: { onNext: () => void, onBack: () => void }) {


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

  const [showPassword, setShowPassword] = useState(false);
  const [combinedData, setCombinedData] = useState<any>({});

  const [loading, setLoading] = useState(false);


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserFormData({ ...userFormData, [e.target.name]: e.target.value.trim() });
  };

  // step 1: load the form data
  useEffect(() => {
    const organisationData = localStorage.getItem("formData");
    if (organisationData) {
      const parsedData = JSON.parse(organisationData);

      // step 2: Merge OrganisationDetails + UserFormData
      const mergedData = {
        ...parsedData,
        ...userFormData,
      };

      // ✅ Step 3: Set the Merged Data in State
      setCombinedData(mergedData);
    }
  }, []);


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.dismiss();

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

    let toastUserInvalids = [];
    
    if (userErrors.firstName !== "") {
      toastUserInvalids.push(userErrors.firstName);
    }

    if (userErrors.lastName !== "") {
      toastUserInvalids.push(userErrors.lastName);
    }

    if (userErrors.email !== "") {
      toastUserInvalids.push(userErrors.email);
    }

    if (userErrors.userName!== "") {
      toastUserInvalids.push(userErrors.userName);
    }

    if (userErrors.password !== "") {
      toastUserInvalids.push(userErrors.password);
    }

    if (toastUserInvalids.length > 0) {
      toast.error(`${toastUserInvalids.join("\n")} \nplease fill in the correct information!`);
      return;
    }

    if (validation.isValid) {
      console.log("Submitted Data:", userFormData);

      const finalMergedData = {
        ...combinedData,
        ...userFormData,
      };

      console.log("After Merging", finalMergedData);
      // try {
      //   //  Call the API function
      //   const response = await signup(finalMergedData);
      //final step to remove data from local storage
      localStorage.setItem("email", finalMergedData.email);  
       
       
         onNext();
      // } catch (error: any) {
      //   toast.error(error.message);
      // } finally {
      //   setLoading(false);
      // }
      
      
    }

  };


  return (

    <div className="flex flex-col md:flex-row w-full min-h-screen items-center justify-center ">




      {/* Right Side Form */}
      <div className="w-[100%] h-[100%] flex flex-col items-center justify-center">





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
        <form onSubmit={handleSubmit} className="w-[97%] lg:w-[80%] md:px-10 px-4 py-4 md:py-10 space-y-5">

          <div className="flex flex-row justify-between gap-8 items-center">
            {/* First name */}
            <div className="w-[49%]">
              <label className={`block text-[14px] text-[#465058] h-[20px] font-medium`}>{strings.firstName}<span className="text-[14px] text-[#F24141]">*</span></label>
              <input
                type="text"
                name="firstName"
                autoComplete="off"
                className={`w-full rounded-[4px] h-[44px] p-3 border border-[#5F717B] focus:outline-none`}
                onChange={handleChange}
                placeholder={strings.firstNamePlaceHolder}
              />
            </div>

            {/* last name */}
            <div className="w-[49%]">
              <label className={`block text-[14px]  h-[20px] font-medium`}>{strings.lastName}</label>
              <input
                type="text"
                name="lastName"
                autoComplete="off"
                className={`w-full rounded-[4px] h-[44px] p-3 border border-[#5F717B] focus:outline-none`}
                onChange={handleChange}
                placeholder={strings.lastNamePlaceHolder}
              />
            </div>

          </div>


          {/* Email */}
          <div>
            <label className={`block text-[14px] h-[20px] font-medium`}>{strings.email}<span className="text-[14px] text-[#F24141]">*</span></label>
            <input
              type="text"
              name="email"
              autoComplete="off"
              className={`w-full rounded-[4px] h-[44px] p-3 border border-[#5F717B] focus:outline-none`}
              placeholder={strings.emailPlaceHolder}
              onChange={handleChange} />
          </div>


          {/* User name */}
          <div>
            <label className={`block text-[14px] text-[#465058] h-[20px] font-medium`}>{strings.userName}<span className="text-[14px] text-[#F24141]">*</span></label>
            <input
              type="text"
              name="userName"
              autoComplete="off"
              className={`w-full rounded-[4px] h-[44px] p-3 border-[1px] border-[#5F717B] focus:outline-none`}
              onChange={handleChange}
              placeholder={strings.userNamePlaceHolder}
            />
          </div>


          {/* Password */}
          <div>
            <label className={`block text-[14px] text-[#465058]  h-[20px] font-medium`}>{strings.password}<span className="text-[14px] text-[#F24141]">*</span></label>
            <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
              name="password"
              className={`w-full rounded-[4px] h-[44px] p-3 border-[1px] border-[#5F717B] focus:outline-none focus:border-[#5F717B]`}
              onChange={handleChange}
              placeholder={strings.passwordPlaceHolder}
            />
            <div
          className="absolute top-3 right-3 text-[#5F717B] cursor-pointer"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
        </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full primary-btn text-white p-2 mt-4 text-[#F4F6F7] text-[20px] rounded hover:opacity-90 active:translate-y-1 cursor-pointer">
            {strings.next}
          </button>


        </form>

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
          <Link href="/sign-up" replace className="text-[16px] text-[#515F69] leading-[22px] hover:text-[17px] cursor-pointer" onClick={onBack} >

            {strings.goBack}</Link>
        </div>


        <p className="text-center text-[16px] text-[#515F69] leading-[22px] my-4">{strings.signInDescription}
          <Link href="../" className="text-[16px] underline text-[#515F69] leading-[22px] hover:text-[17px] cursor-pointer" >{strings.signIn}</Link>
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


