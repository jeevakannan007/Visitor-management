"use client";

import { useState } from "react";
import validateForm from "../../utils/validations/organisation-details-validation";
import strings from "../../stringFiles/string-signup/organisation-details.json";
import toast from "react-hot-toast";
import Link from "next/link";
import React, { useEffect } from "react";
import Select from "react-select";
import Image from "next/image";
import SkeletonLoader from "../../../Loader/SkeletonLoader";
import { fetchCountries } from "../../utils/apiServices";





interface OrganisationDetailsProps {
  onNext: () => void;
  setIsLoading: (isLoading: boolean) => void;
}

export default function OrganisationDetails({
  onNext,
  setIsLoading,
}: OrganisationDetailsProps) {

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



  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [loading, setLoading] = useState(true);



  useEffect(() => {
    setIsLoading(true);  // ✅ Show Loader
    loadCountries();
  }, []);

  const loadCountries = async () => {
    const countryData = await fetchCountries();
    setCountries(countryData);
    setIsLoading(false);  // ✅ Hide Loader once loaded
    setLoading(false);
  };


  useEffect(() => {
    const storedData = localStorage.getItem("OrganisationFormData");
    if (storedData) {
      const parsedData = JSON.parse(storedData);
      setFormData(parsedData);
      setSelectedCountry(parsedData.country);
    }
  }, []);




  if (countries.length === 0) {
    return <SkeletonLoader />
  }

  if (loading) {
    return <SkeletonLoader />;
  }

  // Handle country selection
  const handleSelectChange = (selectedOption: any) => {
    setSelectedCountry(selectedOption);

    setFormData((prevFormData) => ({ ...prevFormData, country: selectedOption.value }));
  };



  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {

    setFormData({ ...formData, [e.target.name]: e.target.value.trimStart() });
  };


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {

    e.preventDefault();

    toast.dismiss();

    if (!formData.organizationName && !formData.organizationEmail && !formData.country && !formData.address) {
      toast.error("All fields are required!");
      return;
    }

    let toastErrors = [];

    if (!formData.organizationName) toastErrors.push(strings.organisationNameField);
    if (!formData.organizationEmail) toastErrors.push(strings.organisationEmailField);
    if (!formData.country) toastErrors.push(strings.organisationCountryField);
    if (!formData.address) toastErrors.push(strings.organisationAddressField);

    if (toastErrors.length > 0) {
      toast.error(`${toastErrors.join("\n")} ${strings.requiredFieldsMessage}`);
      return;
    }

    const validation = validateForm(formData);

    // Directly use `validation.errors` instead of outdated `errors`
    const { organizationName, organizationEmail, address } = validation.errors;

    setErrors({
      organizationName: organizationName || "",
      organizationEmail: organizationEmail || "",
      address: address || "",
    });

    let toastInvalids = [];

    if (organizationName) toastInvalids.push(organizationName);
    if (organizationEmail) toastInvalids.push(organizationEmail);
    if (address) toastInvalids.push(address);

    if (toastInvalids.length > 0) {
      toast.error(`${toastInvalids.join("\n")}\n${strings["Invalid fields"]}`);
      return;
    }

    if (validation.isValid) {

      localStorage.setItem("OrganisationFormData", JSON.stringify(formData));
      onNext();
    }
  };

  return (

    <div className="flex flex-col md:flex-row w-full h-full items-center justify-center ">

      {/* Right Side Form */}
      <div className="w-[100%]  h-[100%] flex flex-col items-center justify-center pt-4 xl:pr-8">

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
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-500">
              <i >
                <img
                  src="/user.svg"
                  alt="icon"
                  className="w-full h-full"
                />
              </i>
            </div>
            <span className="text-gray-500 hidden xl:block text-[14px]">{strings.userDetails}</span>
          </div>

          {/* Line */}
          <div className="w-35 sm:w-45 md:w-28 md:mr-4 lg:mx-1 xl:w-12 h-[2px] bg-gray-600"></div>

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
        <h2 className="text-[18px] lg:text-[26px] font-semibold leading-[54px] mt-4 lg:mt-10  text-center font-['Open_Sans']">
          {strings.organisationDetails}
        </h2>

        {/* Form */}
        <form
          onSubmit={handleSubmit} className="w-[85%] lg:w-[80%]  px-2  py-4 xl:px-1 md:py-10 space-y-5" >

          <div>
            <label className={`block text-[14px] text-[#465058] h-[20px] font-medium`}>{strings.name}<span className="text-[14px] text-[#F24141]">*</span></label>
            <input
              type="text"
              name="organizationName"
              value={formData.organizationName}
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
              value={formData.organizationEmail}
              autoComplete="off"
              className={`w-full rounded-[4px] h-[44px] p-3 border border-[#5F717B] focus:outline-none`}
              placeholder={strings.emailPlaceHolder}
              onChange={handleChange} />
          </div>


          {/* Countries */}

          <div>
            {/*  Label */}
            <label className="block text-[14px] font-medium ">
              {strings.country}<span className="text-[14px] text-[#F24141]">*</span>
            </label>



            <div className="relative">
              {/*  React-Select with Search */}
              {/* <Select
                options={countries}
                value={selectedCountry}
                onChange={handleSelectChange}
                placeholder={selectedCountry !== "" ? selectedCountry : "Search by country name"}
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
                    paddingLeft: "2px",
                    paddingRight: "8px",
                    boxShadow: "none",
                    backgroundColor: "white",
                    "&:hover": {
                      borderColor: "#5F717B",
                    },
                  }),
                  placeholder: (base) => ({
                    ...base,
                    color: "#515F69", // Updated placeholder text color
                    fontSize: "16px",
                  }),
                  input: (base) => ({
                    ...base,
                    color: "#333",
                  }),
                  option: (base, { isFocused }) => ({
                    ...base,
                    backgroundColor: isFocused ? "red" : "blue",
                    color: "#465058", // Updated option text color
                    cursor: "pointer",
                  }),
                  menu: (base) => ({
                    ...base,
                    maxHeight: "220px",
                    overflow: "hidden",
                    borderRadius: "4px",
                  }),
                }}
              /> */}
              <Select
                options={countries}
                value={selectedCountry}
                onChange={handleSelectChange}
                placeholder={selectedCountry !== "" ? selectedCountry : "Search by country name"}
                isSearchable
                formatOptionLabel={(e: any) => (
                  <div className="flex items-center gap-2">
                    <Image src={e.flag} alt={e.label} width={20} height={15} className="rounded-sm" />
                    {e.label}
                  </div>
                )}
                classNamePrefix="custom-select"
                className="w-full rounded-[4px] text-[16px] text-[#7A8C96] h-[44px] 
    focus:ring-2 focus:ring-[#5F717B] transition-all outline-none cursor-pointer"
                styles={{
                  control: (base) => ({
                    ...base,
                    borderColor: "#5F717B",
                    borderRadius: "4px",
                    height: "44px",
                    fontSize: "16px",
                    paddingLeft: "2px",
                    paddingRight: "8px",
                    boxShadow: "none",
                    backgroundColor: "white",
                    "&:hover": {
                      borderColor: "#5F717B",
                    },
                  }),
                  placeholder: (base) => ({
                    ...base,
                    color: "#515F69",
                    fontSize: "16px",
                  }),
                  input: (base) => ({
                    ...base,
                    color: "#333",
                  }),
                  menu: (base) => ({
                    ...base,
                    maxHeight: "220px",
                    overflow: "hidden",
                    borderRadius: "4px",
                  }),
                  option: (base, { isFocused, isSelected }) => ({
                    ...base,
                    backgroundColor: isSelected
                      ? "#5F717B !important"
                      : isFocused
                        ? "#E0E7EC !important"
                        : "white !important",
                  })
                }}
              />

            </div>

          </div>


          <div>
            <label className={`block text-[14px] text-[#465058]  h-[20px] font-medium`}>{strings.address}<span className="text-[14px] text-[#F24141]">*</span></label>
            <input
              type="text"
              name="address"
              value={formData.address}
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


      </div>

    </div>
  );


}


