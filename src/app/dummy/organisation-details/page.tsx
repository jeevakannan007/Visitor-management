"use client";

import { useState } from "react";
import validateForm from "../../utils/validations/organisation-details-validation";
import strings from "../../stringFiles/string-signup/organisation-details.json";
import toast, { Toaster } from "react-hot-toast";
import styles from "./sign-up.module.css";
import axios from "axios";
import Link from "next/link";
import React, { useEffect } from "react";
import Select from "react-select";
import Image from "next/image";
import { Spinner } from "@nextui-org/react"; 

export default function OrganisationDetails({
  onNext,
}: {
  onNext: () => void;
}) {

  const [formData, setFormData] = useState({
    organizationName: "",
    organizationEmail: "",
    country: "",
    address: "",
  });

  const [errors, setErrors] = useState({
    organizationName: "",
    organizationEmail: "",
    address: "",
  });


  const [loading, setLoading] = useState(true);
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);

  useEffect(() => {
    const fetchCountries = async () => {
      try {

        const response = await axios.get("https://restcountries.com/v3.1/all");
        const countryOptions = response.data.map((country: any) => ({
          value: country.name.common,
          label: country.name.common,
          flag: country.flags.png,
        }));
        setCountries(countryOptions);
      } catch (error) {
        console.error("Error fetching countries:", error);
      }
      finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  if (loading) {

  }

  // Handle country selection
  const handleSelectChange = (selectedOption: any) => {
    setSelectedCountry(selectedOption);
    setFormData((prevFormData) => ({ ...prevFormData, country: selectedOption.value }));
  };

  if (countries.length === 0) {
    return <p>{strings.onLoadingCountries}</p>;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log("handleChange ::", e.target);
    setFormData({ ...formData, [e.target.name]: e.target.value.trim() });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();


    if (!formData.organizationName && !formData.organizationEmail && !formData.country && !formData.address) {
      toast.error("All fields are required!");
      return;
    }

    let toastErrors = [];

    if (!formData.organizationName) {
      toastErrors.push("Organization Name");
    }

    if (!formData.organizationEmail) {
      toastErrors.push("Organization Email");
    }

    if (!formData.country) {
      toastErrors.push("Organization Country");
    }

    if (!formData.address) {
      toastErrors.push("Organization Address");
    }

    if (toastErrors.length > 0) {
      toast.error(`${toastErrors.join(", ")} field(s) are required!`);
      return;
    }

    const validation = validateForm(formData);
    setErrors({
      organizationName: validation.errors.organizationName || "",
      organizationEmail: validation.errors.organizationEmail || "",
      address: validation.errors.address || "",
    });

    if (validation.isValid) {
      console.log("Submitted Data:", formData);

      // try {
      //   //  API POST request
      //   const response = await axios.post(
      //     "https://your-api-url.com/api/organisation", // <-- Replace with your API endpoint
      //     formData
      //   );
      // } catch (error: any) {
      //   console.error("Error:", error);
      //   toast.error(error.response?.data?.message || "Failed to create organisation.");
      // } finally {
      //   setLoading(false);
      // }


      onNext();
    }

  };


  return (

    <div className="flex flex-col md:flex-row w-full h-full items-center justify-center ">


      {/* Left Side Image */}
      <div className="w-1/2 h-screen flex">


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
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-500">
              <i >
                <img
                  src="/user.svg"
                  alt="icon"
                  className="w-full h-full"
                />
              </i>
            </div>
            <span className="text-gray-500 hidden xl:block">{strings.userDetails}</span>
          </div>

          {/* Line */}
          <div className="w-8 md:w-23 md:mr-4 xl:w-12 h-[2px] bg-gray-300"></div>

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
          {strings.organisationDetails}
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="w-[97%] lg:w-[80%] md:px-10 px-4 py-6 md:py-10 space-y-5">

          <div>
            <label className={`block text-[14px] ${errors.organizationName ? "text-[#F24141]" : "text-[#465058]"} h-[20px] font-medium`}>{strings.name}<span className="text-[14px] text-[#F24141]">*</span></label>
            <input
              type="text"
              name="organizationName"
              className={`w-full rounded-[4px] h-[44px] p-3 border ${errors.organizationName ? "border-2 border-[#F24141]" : "border-[#5F717B]"} 
                placeholder:text-[16px]    ${errors.organizationName ? "placeholder: text-[#F24141]" : "placeholder: text-[#7A8C96]"}`}
              onChange={handleChange}
              placeholder={strings.namePlaceHolder}
            />
          </div>

          <div>
            <label className={`block text-[14px] ${errors.organizationEmail ? "text-[#F24141]" : "text-[#465058]"} h-[20px] font-medium`}>{strings.email}<span className="text-[14px] text-[#F24141]">*</span></label>
            <input
              type="text"
              name="organizationEmail"
              className={`w-full rounded-[4px] h-[44px] p-3 border ${errors.organizationEmail ? "border-2 border-[#F24141]" : "border-[#5F717B]"} 
              placeholder:text-[16px]    ${errors.organizationEmail ? "placeholder: text-[#F24141]" : "placeholder: text-[#7A8C96]"}`}
              placeholder={strings.emailPlaceHolder}
              onChange={handleChange} />
          </div>


          {/* Countries */}

          <div>
            {/*  Label */}
            <label className="block text-[14px] font-medium ">
              {strings.country} <span className="text-[14px] text-[#F24141]">*</span>
            </label>

            {/*  Spinner while loading */}
            {loading ? (
              <div className="flex items-center justify-center my-5">
                <Spinner size="lg" color="primary" />
                <p className="text-[14px] text-gray-500 ml-2">
                  {strings.onLoadingCountries}
                </p>
              </div>
            ) : (
              <div className="relative">
                {/*  React-Select with Search */}
                <Select
                  options={countries}
                  value={selectedCountry}
                  onChange={handleSelectChange}
                  placeholder="Search by country name"
                  isSearchable
                  formatOptionLabel={(e: any) => (
                    <div className="flex items-center gap-2">
                      <Image
                        src={e.flag}
                        alt={e.label}
                        width={20}
                        height={15}
                        className="rounded-sm"
                      />
                      {e.label}
                    </div>
                  )}
                  classNamePrefix="custom-select"
                  className="w-full rounded-[4px] text-[16px] text-[#7A8C96] h-[44px] 
            focus:ring-2 focus:ring-[#5F717B]  transition-all
            outline-none cursor-pointer"
                  styles={{
                    control: (base) => ({
                      ...base,
                      borderColor: "#5F717B",
                      borderRadius: "4px",
                      height: "44px",
                      fontSize: "16px",
                      paddingLeft: "3px",
                      paddingRight: "8px",
                      boxShadow: "none",
                      backgroundColor: "white",
                      "&:hover": {
                        borderColor: "#5F717B",
                      },
                    }),
                    placeholder: (base) => ({
                      ...base,
                      color: "#7A8C96",
                      fontSize: "16px",
                    }),
                    input: (base) => ({
                      ...base,
                      color: "#333",
                    }),
                    option: (base, { isFocused }) => ({
                      ...base,
                      backgroundColor: isFocused ? "#e5f6fd" : "white",
                      color: "#000",
                      cursor: "pointer",
                    }),
                  }}
                />
              </div>
            )}
          </div>


          <div>
            <label className={`block text-[14px] ${errors.address ? "text-[#F24141]" : "text-[#465058]"}  h-[20px] font-medium`}>{strings.address}<span className="text-[14px] text-[#F24141]">*</span></label>
            <input
              type="text"
              name="address"
              className={`w-full rounded-[4px] h-[44px] p-3 border-[1px] ${errors.address ? "border-[#F24141]" : "border-[#5F717B]"}
                placeholder:text-[16px]  ${errors.address ? "placeholder: text-[#F24141]" : "placeholder: text-[#7A8C96]"
                }`}
              onChange={handleChange}
              placeholder={strings.addressPlaceHolder}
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


