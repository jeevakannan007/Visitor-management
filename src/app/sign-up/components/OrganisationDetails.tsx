"use client";

import { useState } from "react";
import validateForm from "../../utils/validations/organisation-details-validation";
import strings from "../../stringFiles/string-signup/organisation-details.json";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";
import Link from "next/link";
import React, { useEffect } from "react";
import Select from "react-select";
import Image from "next/image";

import ContentLoader from "react-content-loader";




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
    fetchCountries();
  }, []);


  const fetchCountries = async () => {
    try {
      const response = await axios.get("https://restcountries.com/v3.1/all");
      const countryOptions = response.data.map((country: any) => ({
        value: country.name.common,
        label: country.name.common,
        flag: country.flags.png,
      }));
      setCountries(countryOptions.sort());
    } catch (error) {
      console.error("Error fetching countries:", error);
    }
    finally {
      setLoading(false);
    }
  };

  if (loading) {

  }

  // Handle country selection
  const handleSelectChange = (selectedOption: any) => {
    setSelectedCountry(selectedOption);
    setFormData((prevFormData) => ({ ...prevFormData, country: selectedOption.value }));
  };

  if (countries.length === 0) {
    return  <div>
      <ContentLoader
            height={40}
            width={40}
            viewBox="0 0 40 40"
            className="rounded-full"
          >
            <circle cx="20" cy="20" r="20" />
          </ContentLoader>
      <ContentLoader
    height={40}
    width={400}
    backgroundColor="#f3f3f3"
    foregroundColor="#ecebeb"
  >
    <rect x="0" y="0" rx="5" ry="5" width="100%" height="100%" />
  </ContentLoader>
  </div>;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log("handleChange ::", e.target);
    setFormData({ ...formData, [e.target.name]: e.target.value.trim() });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    console.log("handleSubmit:::::",e);


    // toast.dismiss();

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
      toast.error(`${toastErrors.join("\n")} field(s) are required!`);
      return;
    }

    const validation = validateForm(formData);
    setErrors({
      organizationName: validation.errors.organizationName || "",
      organizationEmail: validation.errors.organizationEmail || "",
      address: validation.errors.address || "",
    });

    let toastInvalids = [];
    
    if (errors.organizationName !== "") {
      toastInvalids.push(errors.organizationName);
    }

    if (errors.organizationEmail !== "") {
      toastInvalids.push(errors.organizationEmail);
    }

    if (errors.address !== "") {
      toastInvalids.push(errors.address);
    }

    if (toastInvalids.length > 0) {
      toast.error(`${toastInvalids.join("\n")} \nplease fill in the correct information!`);
      return;
    }

    if (validation.isValid) {
      console.log("Submitted Data:", formData);
      localStorage.setItem("formData", JSON.stringify(formData));
      onNext();
    }
    e.preventDefault();

  };


  return (

    <div className="flex flex-col md:flex-row w-full h-full items-center justify-center ">     

      {/* Right Side Form */}
      <div className="w-[100%]  h-[100%] flex flex-col items-center justify-center">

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
            <label className={`block text-[14px] text-[#465058] h-[20px] font-medium`}>{strings.name}<span className="text-[14px] text-[#F24141]">*</span></label>
            <input
              type="text"
              name="organizationName"
              autoComplete="off"
              className={`w-full rounded-[4px] h-[44px] p-3 border border-[#5F717B]  focus:outline-none`}
              onChange={handleChange}
              placeholder={strings.namePlaceHolder}
            />
          </div>

          <div>
            <label className={`block text-[14px] text-[#465058] h-[20px] font-medium`}>{strings.email}<span className="text-[14px] text-[#F24141]">*</span></label>
            <input
              type="text"
              name="organizationEmail"
              autoComplete="off"
              className={`w-full rounded-[4px] h-[44px] p-3 border border-[#5F717B] focus:outline-none`}
              placeholder={strings.emailPlaceHolder}
              onChange={handleChange} />
          </div>


          {/* Countries */}

          <div>
            {/*  Label */}
            <label className="block text-[14px] font-medium ">
              {strings.country} <span className="text-[14px] text-[#F24141]">*</span>
            </label>

           
            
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
            
          </div>


          <div>
            <label className={`block text-[14px] text-[#465058]  h-[20px] font-medium`}>{strings.address}<span className="text-[14px] text-[#F24141]">*</span></label>
            <input
              type="text"
              name="address"
              autoComplete="off"
              className={`w-full rounded-[4px] h-[44px] p-3 border-[1px] border-[#5F717B] focus:outline-none`}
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



      

    </div>
  );


}


