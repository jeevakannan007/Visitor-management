'use client';
import { toast } from 'react-hot-toast';

export function setLocalStorageItem(key: string, value: any): void {
    if (typeof window !== "undefined") {
       localStorage.setItem(key, value);
    }
}

export function getLocalStorageItem(localStorageKey: string) {
  if (typeof window !== "undefined") {
    return localStorage.getItem(localStorageKey);
  }
}

export function removeLocalStorageItem(localStorageKey: string) {
  if (typeof window !== "undefined") {
  localStorage.removeItem(localStorageKey);
  }
}

export function removeAllLocalStorageItem() {
  if (typeof window !== "undefined") {
  localStorage.clear();
  }
}

export const toastWarn = (message: string) => {
    toast(message, {
      icon: '⚠️',
      style: {
        background: '#fef3c7',
        color: '#92400e',
      },
    });
  };


  export const handleError = (error: any) => {
    throw new Error(error?.response?.data?.message || "Something went wrong");
  };