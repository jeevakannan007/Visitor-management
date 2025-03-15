"use client";

import { useState, useEffect, useRef } from "react";
import strings from "../../stringFiles/string-signup/otp-verification.json";
import Link from "next/link";
// import {verifyOTP, resendOtp} from "../../utils/apiServices"

export default function OtpVerification({ onBack }: { onBack: () => void }) {

    const [email, setEmail] = useState("");


    useEffect(() => {
        const storedEmail = localStorage.getItem("email");
        if (storedEmail) {
            setEmail(storedEmail);
        }
    }, []);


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
        //  verifyOTP(otp.join(""))
        localStorage.removeItem("OrganisationFormData");
        localStorage.removeItem("email");
        localStorage.removeItem("userFormData");
    };

    const handleResendOTP = () => {
        setResendDisabled(true);
        console.log("Resend OTP clicked");
        // resendOtp
        setTimeout(() => {
            setResendDisabled(false);
        }, 30000); // 30 seconds cooldown
    };

    return (
        <div className="flex flex-col md:flex-row w-full h-full items-center justify-center">

            {/* Right Side Form */}
            <div className="w-[100%] h-[100%] flex flex-col items-center justify-center">

                {/* Form page indicator */}
                <div className="flex items-center justify-center">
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
                    <div className="w-20 sm:w-28 md:w-25 xl:w-8 mx-1  h-[2px] bg-[#285D76]"></div>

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
                        <span className="text-gray-500 hidden xl:block text-[14px]">{strings.userDetails}</span>
                    </div>

                    {/* Line */}
                    <div className="w-20 sm:w-28 md:w-25 xl:w-8 mx-1  h-[2px] bg-[#285D76]"></div>

                    {/* Icon 3  */}
                    <div className="flex items-center pl-2 md:pl-0 space-x-1">
                        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#285D76] text-gray-500">
                            <i >
                                <img
                                    src="/activeVerify.svg"
                                    alt="icon"
                                    className="w-full h-full"
                                />
                            </i>
                        </div>
                        <span className="text-gray-500 hidden xl:block text-[14px]">{strings.verification}</span>
                    </div>
                </div>

                {/* Form - Title */}
                <h2 className="text-[18px] lg:text-[26px] font-semibold leading-[54px] mt-4 lg:mt-12 text-center font-['Open_Sans']">
                    {strings.verification}
                </h2>

                <div className="text-[16px] text-center flex flex-col justify-center items-center py-6 px-3">
                    <p >
                        {strings.subtitle}{email}
                    </p>
                    <p>
                        {strings.pleaseVerify}
                    </p>
                </div>

                {/* OTP Input Section */}
                <div className="flex flex-col items-center space-y-6">
                    <div className="flex space-x-2 sm:space-x-4 xl:space-x-9">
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
                                className="w-12 h-12 text-center text-xl border border-gray-400 rounded focus:outline-none "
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
                        {strings.verifyBtn}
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
            </div>
        </div>
    );
}
