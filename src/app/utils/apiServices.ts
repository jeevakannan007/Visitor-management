import { ApiConstants } from "./apiConstants";
import apiClient from "./apiClient";
import { handleError } from "./helpers";
import axios from "axios";

export const fetchCountries = async () => {
  try {
    const response = await axios.get(ApiConstants.Countries);
    const countryOptions = response.data.map((country: any) => ({
      value: country.name.common,
      label: country.name.common,
      flag: country.flags.png,
    }));
    return countryOptions.sort((a: any, b: any) => a.label.localeCompare(b.label));
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const signup = async (registrationData: any) => {

  try {
    const response = await axios.post(ApiConstants.registration.register, registrationData);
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
    const response = await axios.post(ApiConstants.login.signIn, signInData);

    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message);
  }
};

export const fetchHosts = async () => {
  try {
    const response = await apiClient.get(ApiConstants.visitors.getHosts);
    return response.data.body;
  } catch (error: any) {
    handleError(error);
  }
};


export const fetchPurposes = async () => {
  try {
    const response = await apiClient.get(ApiConstants.visitors.Purpose);
    return response.data.body;
  } catch (error: any) {
    handleError(error);
  }
};

export const addPurposes = async (purpose: any) => {
  try {
    const response = await apiClient.post(ApiConstants.visitors.Purpose, purpose);
    return response.data;
  } catch (error: any) {
    handleError(error);
  }
};

export const addVisitor = async (visitorData: any) => {
  try {
    const response = await apiClient.post(ApiConstants.visitors.Visitors, visitorData);
    return response.data;
  } catch (error: any) {
    handleError(error);
  }
};

export const verifyVisitor = async (otpVerifyData: FormData) => {
  try {
    const response = await apiClient.post(ApiConstants.visitors.verifyVisitor, otpVerifyData);
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const fetchVisitorDetails = async (visitor_phone_no: string) => {
  try {
    const response = await apiClient.get(ApiConstants.visitors.getVisitorDetailsByPhone, {
      params: {
        phone_no: visitor_phone_no,
      },
    });

    return response.data;
  } catch (error: any) {
    handleError(error);
  }
};

export const getVisitors = async (getVisitorData: any) => {
  try {
     const response = await apiClient.get(ApiConstants.visitors.Visitors, {
      params: {
        page: getVisitorData.page,
        per_page: getVisitorData.per_page,
        sort: getVisitorData.sort_param ,
        search:  getVisitorData.search ,
        start_date: getVisitorData.start_date,
        end_date: getVisitorData.end_date,
      },
    });
    return response.data;
  } catch (error: any) {
    handleError(error);
  }
};

export const updateCheckOutVisitorById = async (data: any) => {
  try {
    const response = await apiClient.patch(ApiConstants.visitors.updateCheckOut, data);
    return response.data;
  } catch (error: any) {
    handleError(error);
  }
}


export const getFeaturePermissionList = async () => {
  try{
    const response = await apiClient.get(ApiConstants.visitors.getPermissionList);
    return response.data;
  } catch (error: any) {
    handleError(error);
  }
}

export const getEmployees = async (getEmployeeData: any) => {
  try {
     const response = await apiClient.get(ApiConstants.employees.getEmployeees, {
      params: {
        page: getEmployeeData.page,
        per_page: getEmployeeData.per_page,
        sort: getEmployeeData.sort_param ,
        search: getEmployeeData.search ,
      },
    });
    return response.data;
  } catch (error: any) {
    handleError(error);
  }
};

export const fetchRoles = async () => {
  try {
    const response = await apiClient.get(ApiConstants.employees.getRoles);
    return response.data.body;
  } catch (error: any) {
    handleError(error);
  }
};


export const fetchDesignations = async () => {
  try {
    const response = await apiClient.get(ApiConstants.employees.getDesignations);
    return response.data.body;
  } catch (error: any) {
    handleError(error);
  }
};

export const addDesignation = async (designation: any) => {
  try {
    const response = await apiClient.post(ApiConstants.employees.addDesignation, designation);
    return response.data;
  } catch (error: any) {
    handleError(error);
  }
};

export const addEmployee = async (employeeFormData: FormData) => {
  try {
    const response = await apiClient.post(ApiConstants.employees.addEmployee, employeeFormData);
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const editEmployee = async (employeeFormData: FormData) => {
  try {
    const response = await apiClient.patch(ApiConstants.employees.editEmployee, employeeFormData);
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const deleteEmployee = async (employee_id: any) => {
  try {
    const response = await apiClient.delete(ApiConstants.employees.deleteEmployee, {
      data: { employee_id },
  });
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const forgotPassword = async (email: any) => {
  try {
    const response =await axios.patch(ApiConstants.login.forgotPassword,email);
    return response.data;
  }
  catch (error:any) {
    handleError(error);
  }
}

export const changePassword = async (changePassword: any) => {
  try {
    const response = await apiClient.patch(ApiConstants.login.changePassword, changePassword);
    return response.data;
  }
  catch (error: any) {
    handleError(error); 
    
  }
}
