"use client";

import { useState, useEffect } from "react";
import validateForm from "../../utils/validations/user-details-validation";
import strings from "../../stringFiles/string-signup/user-details.json";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import {signup} from "../../utils/apiServices";
import SkeletonLoader from "../../../Loader/SkeletonLoader";


interface UserDetailsProps {
  onNext: () => void;
  onBack: () => void ;
  setIsLoading: (isLoading: boolean) => void;
}


export default function UserDetails({ onNext, onBack , setIsLoading}: UserDetailsProps) {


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
    setUserFormData({ ...userFormData, [e.target.name]: e.target.value.trimStart() });
  };

  // step 1: load the form data
  useEffect(() => {
    const organisationData = localStorage.getItem("OrganisationFormData");
  
    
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

  useEffect(() => {
    const storedData = localStorage.getItem("userFormData");
    if (storedData) {

      setUserFormData(JSON.parse(storedData));
    }
  }, []);


  if(loading) {
    return <SkeletonLoader />;
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.dismiss();

   

    // ✅ Check if all fields are empty
    if (
      (!userFormData.firstName) &&
      (!userFormData.email) &&
      (!userFormData.userName) &&
      (!userFormData.password)
    ) {
      toast.error(strings.allFields);
      return;
    }

    let toastErrors = [];

    if (!userFormData.firstName) {
      toastErrors.push(strings.firstName);
    }

    if (!userFormData.email) {
      toastErrors.push(strings.email);
    }

    if (!userFormData.userName) {
      toastErrors.push(strings.userName);
    }

    if (!userFormData.password) {
      toastErrors.push(strings.password);
    }

    // ✅ If any field is missing, show a toast
    if (toastErrors.length > 0) {
      toast.error(`${toastErrors.join(", ")} ${strings.requiredFieldsMessage}`);
      return;
    }

    // ✅ Now validate the form data
    const validation = validateForm(userFormData);

    // ✅ Immediately use validation.errors (DO NOT WAIT FOR setUserErrors)
    const { firstName, lastName, email, userName, password } = validation.errors;

    // ✅ Update the errors state for UI reference
    setUserErrors({
      firstName: firstName || "",
      lastName: lastName || "",
      email: email || "",
      userName: userName || "",
      password: password || "",
    });

    // ✅ Now, use validation.errors directly for toast error message
    let toastUserInvalids = [];

    if (firstName) {
      toastUserInvalids.push(firstName);
    }

    if (lastName) {
      toastUserInvalids.push(lastName);
    }

    if (email) {
      toastUserInvalids.push(email);
    }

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

    // ✅ If the form is valid, proceed to API call
    if (validation.isValid) {


      // ✅ Save data to local storage
      localStorage.setItem("userFormData", JSON.stringify(userFormData));
      
      
      // ✅ Merge the data
      const finalMergedData = {
        ...combinedData,
        ...userFormData,
      };

      

      // ✅ Store email for the next step
      localStorage.setItem("email", finalMergedData.email);

      // ✅ Move to next step
      const registrationData = {
        organization_name: finalMergedData.organizationName,
        organization_email: finalMergedData.organizationEmail,
        organization_country: finalMergedData.country,
        organization_address: finalMergedData.address,
        employee_first_name: finalMergedData.firstName,
        employee_last_name: finalMergedData.lastName,
        employee_email: finalMergedData.email,
        employee_username: finalMergedData.userName,
        employee_password: finalMergedData.password,
      };
      // setLoading(true);
      // setIsLoading(true);
      // const response = await signup(registrationData);

      
      // if(response.status_code === 200){

        onNext();
      // // }
      // // else {
      // //   toast.error("Error in signup");
      // // }
      // setLoading(false);
      // setIsLoading(false);
    }
  };


  return (

    <div className="flex flex-col md:flex-row w-full h-full items-center justify-center ">




      {/* Right Side Form */}
      <div className="w-[100%] h-[100%] flex flex-col items-center justify-center pt-4 xl:pr-8">





        {/* Form page indicator */}
         <div className="flex items-center justify-center w-[91%]">
                  {/* Icon 1 */}
                  <div className="flex items-center space-x-1">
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
                    <span className="font-medium hidden xl:block text-[14px]">{strings.organisationDetails}</span>
                  </div>
        
                  {/* Line */}
                  <div className="w-35 sm:w-45 md:w-28 md:mr-4 lg:mx-1 xl:w-12 h-[2px] bg-[#285D76]"></div>
        
                  {/* Icon 2  */}
                  <div className="flex items-center pl-2 md:pl-0 space-x-1">
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#285D76] text-gray-500">
                      <i >
                        <img
                          src="/activeUser.svg"
                          alt="icon"
                          className="w-full h-full"
                        />
                      </i>
                    </div>
                    <span className=" hidden xl:block text-[14px]">{strings.userDetails}</span>
                  </div>
        
                  {/* Line */}
                  <div className="w-35 sm:w-45 md:w-28 md:mr-4 lg:mx-1 xl:w-12 h-[2px] bg-[#285D76]"></div>
        
                  {/* Icon 3  */}
                  <div className="flex items-center pl-2 md:pl-0 space-x-1">
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-500">
                      <i >
                        <img
                          src="/verify.svg"
                          alt="icon"
                          className="w-full h-full"
                        />
                      </i>
                    </div>
                    <span className="text-gray-500 hidden xl:block text-[14px]">{strings.verification}</span>
                  </div>
                  </div>


        {/* Form - Title */}
        <h2 className="text-[24px] lg:text-[26px] font-semibold leading-[54px] mt-4 md:mt-8  text-center font-['Open_Sans']">
          {strings.userDetails}
        </h2>





        {/* Form */}
        <form onSubmit={handleSubmit} className="w-[85%] lg:w-[80%]  px-2  py-4 xl:px-1 md:py-10 space-y-5">

          <div className="flex flex-row justify-between gap-8 items-center">
            {/* First name */}
            <div className="w-[49%]">
              <label className={`block text-[14px] text-[#465058] h-[20px] font-medium`}>{strings.firstName}<span className="text-[14px] text-[#F24141]">*</span></label>
              <input
                type="text"
                name="firstName"
                value={userFormData.firstName}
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
                value={userFormData.lastName}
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
              value={userFormData.email}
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
              value={userFormData.userName}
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
                autoComplete="off"
                value={userFormData.password}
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

        <Link href="/sign-up" replace onClick={onBack} className="flex items-center pr-1 cursor-pointer">
          <div className="w-7 h-7 flex items-center justify-center">
            {/* Icon for Organisation Details  */}
            <i>
              <img
                src="/leftArrow.svg"
                alt="icon"
                className="w-full h-full"
              />
            </i>
          </div>
          <span className="text-[16px] text-[#515F69] leading-[22px] hover:text-[17px]">
            {strings.goBack}
          </span>
        </Link>



        <p className="text-center text-[16px] text-[#515F69] leading-[22px] my-4">{strings.signInDescription}
          <Link href="../" className="text-[16px] underline text-[#515F69] leading-[22px] hover:text-[17px] cursor-pointer" >{strings.signIn}</Link>
        </p>




      </div>




    </div>
  );

}


