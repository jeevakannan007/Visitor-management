"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "react-hot-toast";
import strings from "../../stringFiles/string-signin/forgot-password.json";

export default function ForgotPassword() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");

  const handleForgotPassword = async () => {
    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    //resend otp api
  };

  return (
    <>
      {/* Forgot Password Link */}
      <p className="text-sm text-blue-600 cursor-pointer hover:underline text-right" onClick={() => setOpen(true)}>
        {strings.forgotPasswordLink}
      </p>

     {/* Modal */}
     {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg shadow-lg w-96 p-6">
            <h2 className="text-lg font-semibold">{strings.forgotPasswordTitle}</h2>
            <p className="text-sm text-gray-600">{}</p>

            <input
              type="email"
              className="w-full border rounded-md p-2 mt-3"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <div className="flex justify-end space-x-2 mt-4">
              <button
                className="px-4 py-2 border rounded-md text-gray-700 hover:bg-gray-100"
                onClick={() => setOpen(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                onClick={handleForgotPassword}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
     
    </>
  );
}
