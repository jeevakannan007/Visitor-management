"use client";
import strings from "../stringFiles/login.json";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import styles from "./login.module.css";
// import validateForm from "../utils/validations/sign-in-validation";


export default function Login() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    userName: "",
   password: "",
   
  });

  const [errors, setErrors] = useState({
   userName: "",
    password: "",
  });


  const [loading, setLoading] = useState(false);



  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value.trim() });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();


    if (!formData.userName && !formData.password) {
      toast.error("All fields are required!");
      return;
    }

    let toastErrors = [];

    if (!formData.userName) {
      toastErrors.push("Organization Name");
    }

    if (!formData.password) {
      toastErrors.push("Organization Email");
    }
 

    if (toastErrors.length > 0) {
      toast.error(`${toastErrors.join(", ")} field(s) are required!`);
      return;
    }

    // const validation = validateForm(formData);
    // setErrors({
    //  userName: validation.errors.userName|| "",
    //   password: validation.errors.password || "", 
    // });

    // if (validation.isValid) {
    //   console.log("Submitted Data:", formData);

    //   try {
    //     //  API POST request
    //     const response = await axios.post(
    //       "https://your-api-url.com/api/organisation", // <-- Replace with your API endpoint
    //       formData
    //     );
    //   } catch (error: any) {
    //     console.error("Error:", error);
    //     toast.error(error.response?.data?.message || "Failed to create organisation.");
    //   } finally {
    //     setLoading(false);
    //   }

    //  // router.push("");
    // }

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
              {strings.signIn}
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
            {strings.signIn}
          </h2>

        </div>


      </div>

      {/* Right Side Form */}
      <div className="w-[100%] md:w-1/2 h-[100%] flex flex-col items-center justify-center">

       
       
        {/* Form - Title */}
        <h2 className="text-[18px] lg:text-[26px] font-semibold leading-[54px] mt-4 lg:mt-12  text-center font-['Open_Sans']">
          {strings.signIn}
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="w-[97%] lg:w-[80%] md:px-10 px-4 py-6 md:py-10 space-y-5">

          <div>
            <label className={`block text-[14px] ${errors.userName ? "text-[#F24141]" : "text-[#465058]"} h-[20px] font-medium`}>{strings.userName}</label>
            <input
              type="text"
              name="organizationName"
              className={`w-full rounded-[4px] h-[44px] p-3 border ${errors.userName ? "border-2 border-[#F24141]" : "border-[#5F717B]"} 
                placeholder:text-[16px]    ${errors.userName ? "placeholder: text-[#F24141]" : "placeholder: text-[#7A8C96]"}`}
              onChange={handleChange}
              placeholder={strings.userNamePlaceholder}
            />
          </div>

          <div>
            <label className={`block text-[14px] ${errors.password ? "text-[#F24141]" : "text-[#465058]"} h-[20px] font-medium`}>{strings.password}</label>
            <input
              type="text"
              name="organizationEmail"
              className={`w-full rounded-[4px] h-[44px] p-3 border ${errors.password ? "border-2 border-[#F24141]" : "border-[#5F717B]"} 
                placeholder:text-[16px] ${errors.password ? "placeholder: text-[#F24141]" : "placeholder: text-[#7A8C96]"}`}
              placeholder={strings.passwordPlaceholder}
              onChange={handleChange} />
          </div>

         

          <button
            type="submit"
            className="w-full primary-btn text-white p-2 mt-4 text-[#F4F6F7] text-[20px] rounded hover:opacity-90 active:translate-y-1 cursor-pointer">
            {strings.next}
          </button>
        </form>

        <p className="text-center text-[16px] text-[#515F69] leading-[22px] my-4">{strings["don'tHaveAccount"]}
          <Link href="/sign-up" className="text-[16px] underline text-[#515F69] leading-[22px] hover:text-[17px] cursor-pointer" >{strings.signUp}</Link>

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
