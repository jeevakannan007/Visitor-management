"use client";

import { useState } from "react";
import validateForm from "../../utils/validation";


export default function Signup() {

  const [formData, setFormData] = useState({
    organizationName: "",
    organizationEmail: "",
    country: "",
    address: "",
  });

  const [errors, setErrors] = useState({
    organizationName: "",
    organizationEmail: "",
    country: "",
    address: "",
  });

  const countries = ["United States", "Canada", "United Kingdom", "India", "Australia", "Germany", "France", "Japan", "China", "Brazil"];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateForm(formData);
    setErrors({
      organizationName: validation.errors.organizationName || "",
      organizationEmail: validation.errors.organizationEmail || "",
      country: validation.errors.country || "",
      address: validation.errors.address || "",
    });
    if (validation.isValid) {
      console.log("Submitted Data:", formData);
    }
  };

  return (
    <div className="flex w-full h-screen items-center justify-center ">
      <div className="flex h-[95%] w-[97%] bg-white items-around">
        {/* Left Side Image */}
        <div className="w-1/2 hidden rounded-lg lg:block relative">
          <img
            src="/Frame 26080130.png"
            alt="Signup"
            className="h-full w-full object-cover rounded-lg"
          />
          <div className="absolute bottom-20 left-20 text-white">
            <h2 className="font-['Open_Sans'] text-[67px]  tracking-normal font-bold">Sign up</h2>
            <p className="font-['Open_Sans'] text-[25px]  font-thin">Provide the required data and register your organisation</p>
          </div>
        </div>

        {/* Right Side Form */}
        <div className="w-full lg:w-1/2 pl-8 flex flex-col items-center justify-center">
          <div className="flex items-center justify-center space-x-4 mb-2">
            {/* Step 1 - Active */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#285D76] text-white">
                {/* Icon for Organisation Details  */}
                <i className="fas fa-building"><img src="/organisationLogo.svg" alt="icon" className="w-full h-full" /></i>
              </div>
              <span className="font-medium">Organisation details</span>
            </div>

            {/* Line */}
            <div className="w-12 h-[2px] bg-[#285D76]"></div>

            {/* Step 2 - Inactive */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-500">
                <i className="fas fa-user"><img src="/user.svg" alt="icon" className="w-full h-full" /> </i>
              </div>
              <span className="text-gray-500">Your details</span>
            </div>

            {/* Line */}
            <div className="w-12 h-[2px] bg-gray-300"></div>

            {/* Step 3 - Inactive */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-500">
                <i className="fas fa-check-circle"><img src="/verify.svg" alt="icon" className="w-full h-full" /></i>
              </div>
              <span className="text-gray-500">Verification</span>
            </div>
          </div>

          <h2 className="text-[26px] font-semibold leading-[54px] mt-12 text-center font-['Open_Sans']">
            Organisation details
          </h2>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4 w-[70%]">
            <div>
              <label className={`block text-[14px] ${errors.organizationName ? "text-[#F24141]" : "text-gray-400"}   leading-[16px] h-[20px] font-medium`}>Name<span className="text-[14px] text-[#F24141]">*</span></label>
              <input
                type="text"
                name="organizationName"
                className={`w-full gap-2 rounded-[4px] p-3 border ${errors.organizationName ? "border-2 border-[#F24141]" : "border-[#5F717B]"} placeholder:text-[16px] placeholder:leading-[16px]  placeholder: ${errors.organizationName ? "text-[#F24141]" : "text-[#7A8C96]"}`}
                onChange={handleChange}
                placeholder="Enter Organisation name"
              />
            </div>

            <div>
              <label className={`block text-[14px] ${errors.organizationEmail ? "text-[#F24141]" : "text-gray-400"} leading-[16px] h-[20px] font-medium`}>Email ID<span className="text-[14px] text-[#F24141]">*</span></label>
              <input type="email" name="organizationEmail"
                className={`w-full gap-2 rounded-[4px] p-3 border ${errors.organizationEmail ? "border-2 border-[#F24141]" : "border-[#5F717B]"} placeholder:text-[16px] placeholder:leading-[16px] placeholder: ${errors.organizationEmail ? "text-[#F24141]" : "text-[#7A8C96]"}`}
                placeholder="Enter Organisation email address"
                onChange={handleChange} />
            </div>

            <div>
              <label className={`block text-[14px]  ${errors.country ? "text-[#F24141]" : "text-gray-400"} leading-[16px] h-[20px] font-medium`}>Country<span className="text-[14px] text-[#F24141]">*</span></label>
              <select name="country" className={`w-full gap-2 text-[16px] text-[#7A8C96]  rounded-[4px] p-3 border ${errors.country ? "border-2 border-[#F24141] text-[#F24141]" : "border-[#5F717B] text-[#7A8C96]"}`} onChange={handleChange} >
                <option value="">Select</option>
                {countries.map((country, index) => (
                  <option className="text-[16px] leading-[16px] font-normal text-[#7A8C96] tracking-normal" key={index} value={country}>{country}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={`block text-[14px] ${errors.address ? "text-[#F24141]" : "text-gray-400"} leading-[16px] h-[20px] font-medium`}>Address<span className="text-[14px] text-[#F24141]">*</span></label>
              <input type="text" name="address"
                className={`w-full gap-2 rounded-[4px] p-3  border ${errors.address ? "border-2 border-[#F24141]" : "border-[#5F717B]"}  placeholder:text-[16px] placeholder:leading-[16px] placeholder: ${errors.address ? "text-[#F24141]" : "text-[#7A8C96]"}`}
                onChange={handleChange}
                placeholder="Enter Organisation Address" />
            </div>

            <button type="submit" className="w-full primary-btn opacity-90 text-white p-4 mt-4 text-[#F4F6F7] leading-[16px] text-[20px] rounded hover:opacity-100">Next</button>
          </form>

          <p className="text-center text-[16px] text-[#515F69] leading-[22px] mt-4">Already have an account? <a href="#" className="text-[16px] underline text-[#515F69] leading-[122px] hover:text-[17px]" >Sign In</a></p>
        </div>
      </div>
    </div>
  );
}


