"use client";

import { useState, useRef } from "react";
import strings from "../../stringFiles/string-signup/user-details.json";
import Link from "next/link";
import axios from "axios";


export default function OtpVerification() {
    const [loading, setLoading] = useState(false);


    const [otp, setOtp] = useState(Array(6).fill(""));
    const [resendDisabled, setResendDisabled] = useState(false);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    const handleChange = (index: number, value: string) => {
        if (!/^\d*$/.test(value)) return; // Allow only digits

        const newOtp = [...otp];
        newOtp[index] = value.slice(-1); // Only take last digit
        setOtp(newOtp);

        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleVerify = async () => {
        console.log("Entered OTP:", otp.join(""));
        // try {
        //     //  API POST request
        //     const response = await axios.post(
        //       "https://your-api-url.com/api/organisation", // <-- Replace with your API endpoint
        //       otp.join("")
        //     );
        //   } catch (error: any) {
        //     console.error("Error:", error);
        //   } finally {
        //     setLoading(false);
        //   }
    };

    const handleResendOTP = () => {
        setResendDisabled(true);
        console.log("Resend OTP clicked");

        setTimeout(() => {
            setResendDisabled(false);
        }, 30000); // 30 seconds cooldown
    };

    return (
        <div className="flex flex-col md:flex-row w-full min-h-screen items-center justify-center">
            {/* Left Side Image */}
            <div className="w-1/2 h-[100%] flex items-stretch">
                {/* Laptop Image */}
                <div className="hidden md:block relative rounded-lg p-5 h-[100%]">
                    <img
                        src="/laptopBanner.png"
                        alt="Signup"
                        className="h-[100%] w-full object-cover rounded-lg"
                    />
                    <div className="absolute bottom-20 left-20 text-white">
                        <h2 className="font-['Open_Sans'] text-[67px] font-bold">
                            {strings.signup}
                        </h2>
                        <p className="font-['Open_Sans'] text-[25px] font-thin">
                            {strings.subTitle}
                        </p>
                    </div>
                </div>

                {/* Mobile Image */}
                <div className="w-full block md:hidden text-center">
                    <img
                        src="/mobileBanner.svg"
                        alt="Mobile View"
                        className="w-[15%] mx-auto mt-[60px]"
                    />
                    <h2 className="font-['Open_Sans'] text-[36px] mt-2 mb-1 font-bold">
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
                        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#285D76] text-white">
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
                <h2 className="text-[18px] lg:text-[26px] font-semibold leading-[54px] mt-4 lg:mt-12 text-center font-['Open_Sans']">
                    OTP verification
                </h2>

                <div className="text-[16px] flex flex-col justify-center items-center py-6">
                    <p >
                    An 6 digit OTP has been sent to brianlara@gmail.com
                    </p>
                    <p>
                    Please verify.
                    </p>
                </div>

                {/* OTP Input Section */}
                <div className="flex flex-col items-center space-y-6">
                    <div className="flex space-x-3">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                ref={(el) => {
                                    inputRefs.current[index] = el;
                                }}
                                type="text"
                                value={digit}
                                onChange={(e) => handleChange(index, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                className="w-12 h-12 text-center text-xl border border-gray-400 rounded focus:outline-none focus:ring-2 focus:ring-[#285D76]"
                                maxLength={1}
                            />
                        ))}
                    </div>

                    {/* Verify OTP Button */}
                    <button
                        onClick={handleVerify}
                        disabled={otp.includes("")}
                        className={`w-full py-2 text-[20px] mb-1 text-white font-bold rounded-lg transition ${otp.includes("")
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-[#285D76] hover:opacity-90 active:translate-y-1"
                            }`}
                    >
                        Verify
                    </button>

                    {/* Resend OTP Button */}
                    <button
                        onClick={handleResendOTP}
                        disabled={resendDisabled}
                        className="text-[#285D76] hover:underline text-[16px] font-thin mb-5"
                    >
                        {resendDisabled ? "Resend OTP in 30s" : "Resend OTP"}
                    </button>
                </div>



                <div className="flex items-center pr-1">
                    <div className="w-7 h-7 flex items-center justify-center">
                        <i>
                            <img src="/leftArrow.svg" alt="icon" className="w-full h-full" />
                        </i>
                    </div>
                    <Link
                        href="/sign-up/organisation-details"
                        className="text-[16px] text-[#515F69] leading-[22px] hover:text-[17px] cursor-pointer"
                    >
                        {strings.goBack}
                    </Link>
                </div>
            </div>
        </div>
    );
}
