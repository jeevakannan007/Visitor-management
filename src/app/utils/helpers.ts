
export function setLocalStorageItem(key: string, value: any): void {
    if (typeof window !== "undefined") {
        localStorage.setItem(key, value);
    }
}

export function getLocalStorageItem(localStorageKey: string) {
    return localStorage.getItem(localStorageKey);
}

export function removeLocalStorageItem(localStorageKey: string) {
    localStorage.getItem(localStorageKey);
}