"use client";

import { useState } from "react";
import { toast } from "react-hot-toast";
import strings from "../../stringFiles/string-signin/forgot-password.json";
import validateForgotPassword from "../../utils/validations/forgot-password-validation";
import { forgotPassword} from "../../utils/apiServices";



export default function ForgotPassword() {
   const [isClickedOutOfModal, setIsClickedOutOfModal] = useState(false);
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  

 const handleClose = (e: React.MouseEvent<HTMLElement>) => {
  if (e.target === e.currentTarget) {
    setEmail("");
    setOpen(false);
  }
};
 const handleOutModal = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    e.stopPropagation();
    if (e.target === e.currentTarget) {
      setIsClickedOutOfModal(true);
      setTimeout(() => {
        setIsClickedOutOfModal(false);
      }, 300);
    }
  };



  const handleForgotPassword = async () => {
    const validationResult = validateForgotPassword({ email });

    if (validationResult.isValid) {
      setIsLoading(true);

      try {
          const response =await forgotPassword({email});
           setOpen(false);
        setEmail("");
          if(response.status_code === 200){
            toast.dismiss();
            toast.success(response.body.message);
          }
        else {
          toast.dismiss();
          toast.error(response.message);
        }

      
        setOpen(false);
        setEmail("");
      } catch (error) {
        
        toast.dismiss();
        toast.error(strings.emailSendError);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <>
      <p
        className="text-sm text-[#285D76] cursor-pointer hover:underline text-right inline mb-0"
        onClick={() => setOpen(true)}
      >
        {strings.forgotPasswordLink}
      </p>

      {open && (
        <div
          className="fixed inset-0 z-50 h-full flex items-center justify-center bg-black/50"
          onClick={handleOutModal}
        >
          <div
            className={`bg-white rounded-lg shadow-lg  p-6 w-[70%] md:w-[445px]  transition-all duration-300 ${
          isClickedOutOfModal ? "scale-105" : "scale-100"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
            <h2 className="text-lg font-semibold text-center">
              {strings.forgotPasswordTitle}
            </h2>
            <p className="text-sm text-gray-600 text-center mb-4">
              {strings.forgotPasswordSubTitle}
            </p>
            <label className={`text-[12px] font-medium`}>
              {strings.email} <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              className="w-full border border-[#5F717B] rounded-md p-2 text-ellipsis"
              placeholder={strings.emailPlaceHolder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === " " && email === "") e.preventDefault();
              }}
              style={{
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
              disabled={isLoading}
            />

            <div className="flex justify-between space-x-2 mt-6">
              <button
                className="px-4 w-[47%] py-2 border rounded-md text-[#5F717B] hover:bg-gray-100 disabled:opacity-50"
                 onClick={handleClose}
                disabled={isLoading}
              >
                {strings.cancel}
              </button>
              <button
                className="px-4 w-[47%] py-2 primary-btn text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleForgotPassword();
                }}
                disabled={isLoading}
              >
                {isLoading ? (
                  <svg
                    className="animate-spin h-4 w-4 text-white mx-auto"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    ></path>
                  </svg>
                ) : (
                  strings.submit
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
