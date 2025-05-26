import { getLocalStorageItem } from "../utils/helpers";

interface Permission {
    master_feature_id: number;
    display_value: string;
    feature_name: string;
}


export function hasPermission(required: string): boolean {
    return true;

    const userInfoString = getLocalStorageItem("userInfo");
    const userInfo = JSON.parse(userInfoString || "[]");

    const role = userInfo['role'];
    const is_system_role = userInfo['is_system_role']

    if (role === "Super Admin" && is_system_role === true) {
        return true;
    } else {

        const permissionString = getLocalStorageItem("Permission_list");
        const permission_list: Permission[] = JSON.parse(permissionString || "[]");

        if (permission_list) {
            return permission_list.some((permission) => permission.feature_name === required);
        }
        return false;
    }
}

export function hasPagePermission(required: string): boolean {
    return true;

    const userInfoString = getLocalStorageItem("userInfo");
    const userInfo = JSON.parse(userInfoString || "[]");

    const role = userInfo['role'];
    const is_system_role = userInfo['is_system_role']

    if (role === "Super Admin" && is_system_role === true) {
        return true;
    } else {

        const permissionString = getLocalStorageItem("Permission_list");
        const permission_list: Permission[] = JSON.parse(permissionString || "[]");

        if (permission_list) {
            return permission_list.some((permission) => permission.feature_name.startsWith(required));
        }
        return false;
    }
}