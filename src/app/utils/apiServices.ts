import axios from "axios";

// ✅ API BASE URL
const API_BASE_URL = "https://your-api-url.com/api";

// ✅ Function to handle signup API
export const signup = async (finalMergedData: any) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/sign-up`,
      finalMergedData
    );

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