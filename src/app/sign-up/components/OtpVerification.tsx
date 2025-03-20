"use client";

import { useState, useEffect, useRef } from "react";
import strings from "../../stringFiles/string-signup/otp-verification.json";
import Link from "next/link";
import { verifyOTP, signup } from "../../utils/apiServices";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { storeToken } from "../../utils/CookiesManagement";

interface RegistrationData {
    organization_name: string;
    organization_email: string;
    organization_country: string;
    organization_address: string;
    employee_first_name: string;
    employee_last_name: string;
    employee_email: string;
    employee_username: string;
    employee_password: string;
}

export default function OtpVerification({ onBack }: { onBack: () => void }) {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [registrationData, setRegistrationData] = useState<RegistrationData[]>([]);

    useEffect(() => {
        const storedEmail = localStorage.getItem(strings.label_email);
        if (storedEmail) {
            setEmail(storedEmail);
        }
    }, []);

    useEffect(() => {
        const storedRegistrationData = localStorage.getItem(strings.registration_data);
        if (storedRegistrationData) {
            try {
                const parsedData = JSON.parse(storedRegistrationData);
                if (Array.isArray(parsedData)) {
                    setRegistrationData(parsedData);
                } else {
                    setRegistrationData([parsedData]);
                }
            } catch (error) {
                toast.error(strings.invalid_message);
            }
        }
    }, []);

    const [otp, setOtp] = useState(Array(6).fill(""));
    const [resendDisabled, setResendDisabled] = useState(false);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    const handleChange = (index: number, value: string) => {
        if (!/^\d*$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value.slice(-1);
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

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData("text").trim();
        if (/^\d{6}$/.test(pastedData)) {
            const newOtp = pastedData.split("").slice(0, 6);
            setOtp(newOtp);

            inputRefs.current[5]?.focus();
        }
    };

    const handleVerify = async () => {

        const otpVerifyData = {
            otp: parseInt(otp.join(""), 10),
            email: email,
        }
        const response = await verifyOTP(otpVerifyData)

        if (response.status_code === 200) {
            storeToken(JSON.stringify(response.body.token));

            localStorage.removeItem(strings.organisation_form_data);
            localStorage.removeItem(strings.label_email);
            localStorage.removeItem(strings.user_form_data);
            localStorage.removeItem(strings.registration_data);
            router.push("/dashboard");
        }
        else {
            toast.error(response.message);
        }

    };

    const handleResendOTP = async () => {
        setResendDisabled(true);

        const response = await signup(registrationData);

        if (response.status_code === 200) {
            toast.error("OTP sent successful");
        }
        else {
            toast.error("Error in signup");
        }

        setTimeout(() => {
            setResendDisabled(false);
        }, 30000);
    };

    return (
        <div className="flex flex-col md:flex-row w-full h-full items-center justify-center">

            <div className="w-[100%] h-[100%] flex flex-col items-center justify-center mx-auto">

                <div className="flex items-center justify-center">

                    <div className="flex items-center space-x-1">
                        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#285D76] text-white">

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

                    <div className="w-20 sm:w-28 md:w-25 xl:w-8 mx-1  h-[2px] bg-[#285D76]"></div>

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

                    <div className="w-20 sm:w-28 md:w-25 xl:w-8 mx-1  h-[2px] bg-[#285D76]"></div>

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
                                onPaste={handlePaste}
                                className="w-12 h-12 text-center text-xl border border-gray-400 rounded focus:outline-none "
                                maxLength={1}
                            />
                        ))}
                    </div>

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
