import axios from "axios";

// ✅ API BASE URL
const API_BASE_URL = "http://localhost:8000/api/v1/registration/web";

const apiInstance = axios.create({
  baseURL: API_BASE_URL
})
// ✅ Function to handle signup API
export const signup = async (registrationData: any) => {
 
  try {
    // const response = await apiInstance.post(`/registration`,{
    //   headers:{
    //     'Access-Contol-Allow-Origin': 'http://localhost:3000',
    //     'Content-Type': 'application/json'
    //   }
    // },registrationData);
    // console.log('::res:::--->',response);
    console.log(registrationData)
    const response = await axios.post(`${API_BASE_URL}/registration/`, 
      registrationData
    );
    console.log(response.data );
    
    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Something went wrong!");
  }
};



export const fetchCountries = async () => {
  try {
    
    const response = await axios.get("https://restcountries.com/v3.1/all");
    const countryOptions = response.data.map((country: any) => ({
      value: country.name.common,
      label: country.name.common,
      flag: country.flags.png,
    }));
    return countryOptions.sort((a:any, b:any) => a.label.localeCompare(b.label));
  } catch (error) {
    console.error("Error fetching countries:", error);
    return [];
  }
  
};


// Replace with your actual API URL

// ✅ Function 1: Verify OTP
export const verifyOTP = async (otp: string) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/verify-otp`, {
      otp: otp
    });

    return response.data;
  } catch (error) {
    throw error;
  }
};

// ✅ Function 2: Resend OTP
export const resendOtp = async (email: string) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/resend-otp`, {
      email: email
    });

    return response.data;
  } catch (error) {
    throw error;
  }
};

