"use client";

import { useState } from "react";
import validateForm from "../../utils/validations/organisation-details-validation";
import strings from "../../stringFiles/string-signup/organisation-details.json";
import toast, { Toaster } from "react-hot-toast";
import styles from "./sign-up.module.css";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function OrganisationSignup() {
  const router = useRouter();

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





  const countries = [
    "Afghanistan",
    "Albania",
    "Algeria",
    "Andorra",
    "Angola",
    "Antigua and Barbuda",
    "Argentina",
    "Armenia",
    "Australia",
    "Austria",
    "Azerbaijan",
    "Bahamas",
    "Bahrain",
    "Bangladesh",
    "Barbados",
    "Belarus",
    "Belgium",
    "Belize",
    "Benin",
    "Bhutan",
    "Bolivia",
    "Bosnia and Herzegovina",
    "Botswana",
    "Brazil",
    "Brunei",
    "Bulgaria",
    "Burkina Faso",
    "Burundi",
    "Cabo Verde",
    "Cambodia",
    "Cameroon",
    "Canada",
    "Central African Republic",
    "Chad",
    "Chile",
    "China",
    "Colombia",
    "Comoros",
    "Congo (Congo-Brazzaville)",
    "Costa Rica",
    "Croatia",
    "Cuba",
    "Cyprus",
    "Czechia (Czech Republic)",
    "Democratic Republic of the Congo",
    "Denmark",
    "Djibouti",
    "Dominica",
    "Dominican Republic",
    "Ecuador",
    "Egypt",
    "El Salvador",
    "Equatorial Guinea",
    "Eritrea",
    "Estonia",
    "Eswatini",
    "Ethiopia",
    "Fiji",
    "Finland",
    "France",
    "Gabon",
    "Gambia",
    "Georgia",
    "Germany",
    "Ghana",
    "Greece",
    "Grenada",
    "Guatemala",
    "Guinea",
    "Guinea-Bissau",
    "Guyana",
    "Haiti",
    "Holy See",
    "Honduras",
    "Hungary",
    "Iceland",
    "India",
    "Indonesia",
    "Iran",
    "Iraq",
    "Ireland",
    "Israel",
    "Italy",
    "Jamaica",
    "Japan",
    "Jordan",
    "Kazakhstan",
    "Kenya",
    "Kiribati",
    "Kuwait",
    "Kyrgyzstan",
    "Laos",
    "Latvia",
    "Lebanon",
    "Lesotho",
    "Liberia",
    "Libya",
    "Liechtenstein",
    "Lithuania",
    "Luxembourg",
    "Madagascar",
    "Malawi",
    "Malaysia",
    "Maldives",
    "Mali",
    "Malta",
    "Marshall Islands",
    "Mauritania",
    "Mauritius",
    "Mexico",
    "Micronesia",
    "Moldova",
    "Monaco",
    "Mongolia",
    "Montenegro",
    "Morocco",
    "Mozambique",
    "Myanmar (formerly Burma)",
    "Namibia",
    "Nauru",
    "Nepal",
    "Netherlands",
    "New Zealand",
    "Nicaragua",
    "Niger",
    "Nigeria",
    "North Korea",
    "North Macedonia",
    "Norway",
    "Oman",
    "Pakistan",
    "Palau",
    "Palestine State",
    "Panama",
    "Papua New Guinea",
    "Paraguay",
    "Peru",
    "Philippines",
    "Poland",
    "Portugal",
    "Qatar",
    "Romania",
    "Russia",
    "Rwanda",
    "Saint Kitts and Nevis",
    "Saint Lucia",
    "Saint Vincent and the Grenadines",
    "Samoa",
    "San Marino",
    "Sao Tome and Principe",
    "Saudi Arabia",
    "Senegal",
    "Serbia",
    "Seychelles",
    "Sierra Leone",
    "Singapore",
    "Slovakia",
    "Slovenia",
    "Solomon Islands",
    "Somalia",
    "South Africa",
    "South Korea",
    "South Sudan",
    "Spain",
    "Sri Lanka",
    "Sudan",
    "Suriname",
    "Sweden",
    "Switzerland",
    "Syria",
    "Tajikistan",
    "Tanzania",
    "Thailand",
    "Timor-Leste",
    "Togo",
    "Tonga",
    "Trinidad and Tobago",
    "Tunisia",
    "Turkey",
    "Turkmenistan",
    "Tuvalu",
    "Uganda",
    "Ukraine",
    "United Arab Emirates",
    "United Kingdom",
    "United States of America",
    "Uruguay",
    "Uzbekistan",
    "Vanuatu",
    "Venezuela",
    "Vietnam",
    "Yemen",
    "Zambia",
    "Zimbabwe"
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value.trim() });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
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
      router.push("./user-details");
    }

  };


  return (

    <div className="flex flex-col md:flex-row w-full h-full items-center justify-center ">


      {/* Left Side Image */}
      <div className="w-1/2 h-screen flex">


        {/* Laptop Image -  */}
        <div className=" hidden md:block relative rounded-lg p-5 h-screen banner-img">
{/* 
          <img
            src="/laptopScreenImage.png"
            alt="Signup"
            className="h-full w-full object-cover rounded-lg"
          /> */}

         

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
            src="/mobileScreenImage.svg"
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
                placeholder:text-[16px] ${errors.organizationEmail ? "placeholder: text-[#F24141]" : "placeholder: text-[#7A8C96]"}`}
              placeholder={strings.emailPlaceHolder}
              onChange={handleChange} />
          </div>

          <div className="relative max-h-[100px] overflow-y-auto">
            <label className={`block text-[14px] h-[20px] font-medium`}>
              {strings.country}<span className="text-[14px] text-[#F24141]">*</span>
            </label>

            <select
              name="country"
              className={`w-full text-[16px] h-[44pxpx] text-[#7A8C96] 
      rounded-[4px] px-3 py-2 border border-[#5F717B] bg-white
      pr-12 cursor-pointer ${styles.customSelectArrow}`}  // Add custom class for arrow
              onChange={handleChange}
            >
              <option value="">{strings.select}</option>
              {countries.map((country, index) => (
                <option className="text-[14px] font-normal text-[#7A8C96]" key={index} value={country}>
                  {country}
                </option>
              ))}
            </select>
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
            Next
          </button>
        </form>

        <p className="text-center text-[16px] text-[#515F69] leading-[22px] my-4">{strings.signInDescription}
          <Link href="#" className="text-[16px] underline text-[#515F69] leading-[22px] hover:text-[17px] cursor-pointer" >{strings.signIn}</Link>
          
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


