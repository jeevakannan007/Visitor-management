"use client";

import { useState } from "react";
import { toast } from "react-hot-toast";
import strings from "../../stringFiles/string-signin/forgot-password.json";

export default function ForgotPassword() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");


  const handleClose = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
   
    if (e.target === e.currentTarget) {
      setOpen(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      toast.error(strings.emailInvalidMessage);
      return;
    }

    //resend otp api
  };

  return (
    <>
      {/* Forgot Password Link */}
      <p className="text-sm text-[#285D76] cursor-pointer hover:underline text-right inline mb-0" onClick={() => setOpen(true)}>
        {strings.forgotPasswordLink}
      </p>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 " onClick={handleClose}>
          <div className="bg-white rounded-lg shadow-lg w-96 p-6 w-[90%] md:w-[55%] lg:w-[35%]">
            <h2 className="text-lg font-semibold text-center">{strings.forgotPasswordTitle}</h2>
            <p className="text-sm text-gray-600 text-center mb-4">{strings.forgotPasswordSubTitle}</p>
            <label className={`text-[12px] font-medium`}>{strings.email}</label>
            <input
              type="email"
              className="w-full border border-[#5F717B] rounded-md p-2"
              placeholder={strings.emailPlaceHolder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <div className="flex justify-center space-x-2 mt-4">
              <button
                className="px-4 w-[49%] py-2 border rounded-md text-[#5F717B] hover:bg-gray-100"
                onClick={() => setOpen(false)}
              >
                {strings.cancel}
              </button>
              <button
                className="px-4 w-[49%] py-2 primary-btn text-white rounded-md hover:bg-blue-700"
                onClick={handleForgotPassword}
              >
                {strings.submit}
              </button>
            </div>
          </div>
        </div>
      )}

    </>
  );
}
