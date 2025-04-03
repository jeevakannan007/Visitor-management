import axios from "axios";
import { ApiConstants } from "./apiConstants";

export const fetchCountries = async () => {
  try {

    const response = await axios.get("https://restcountries.com/v3.1/all");
    const countryOptions = response.data.map((country: any) => ({
      value: country.name.common,
      label: country.name.common,
      flag: country.flags.png,
    }));
    return countryOptions.sort((a: any, b: any) => a.label.localeCompare(b.label));
  } catch (error) {
    console.error("Error fetching countries:", error);
    return [];
  }

};

export const signup = async (registrationData: any) => {

  try {
    console.log(registrationData)
    const response = await axios.post(ApiConstants.registration.register, registrationData);
    console.log(response.data);

    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message);
  }
};

export const verifyOTP = async (otpVerifyData: any) => {
  try {
    const response = await axios.post(ApiConstants.registration.verifyOtp, otpVerifyData);

    return response.data;
  } catch (error) {
    throw error;
  }
};

export const signin = async (signInData: any) => {

  try {
    console.log(signInData)
    const response = await axios.post(ApiConstants.login.signIn, signInData);
    console.log(response.data);

    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message);
  }
};

const fetchHosts = async () => {
        try {
          const response = await axios.get("https://your-api.com/hosts");
          const hosts = response.data.map((item: any) => item.name);
          const uniqueHosts = [...new Set([...hosts, "Other"])];
          return uniqueHosts;
        } catch (error: any) {
          throw new Error(error.response?.data?.message);
        } 
      };