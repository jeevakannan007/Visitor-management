import React from "react";
import { useState } from "react";
import RoleHierarchyView from "./RoleHeirarchyView";

interface RoleHeirarchyProps{
  onClose: () => void;
}

const dummyRoles = [
      
            {
                "roleId": 1,
                "roleSlug": "organization-super-admin-doorway",
                "roleName": "Organization Super Admin",
                "roleDescription": null,
                "roleParentId": null,
                "parentRoleName": null,
                "parentRoleDescription": null,
                "isSystemRole": 1,
                "isAllowedToEdit": 0,
                "isOrganizationSuperAdmin": 1,
                "permissions": [
                    {
                        "masterFeatureGroupId": 11,
                        "groupName": "Visitor Management",
                        "featureGroupSlug": "visitor-management-doorway",
                        "groupDescription": null,
                        "groupOrder": 1,
                        "features": [
                            {
                                "masterFeatureId": 7,
                                "featureName": "visitor.create",
                                "featureSlug": "visitor-create-doorway",
                                "featureDescription": null,
                                "featureOrder": 1
                            },
                            {
                                "masterFeatureId": 8,
                                "featureName": "visitor.view",
                                "featureSlug": "visitor-view-doorway",
                                "featureDescription": null,
                                "featureOrder": 2
                            }
                        ]
                    },
                    {
                        "masterFeatureGroupId": 12,
                        "groupName": "Employee Management",
                        "featureGroupSlug": "employee-management-doorway",
                        "groupDescription": null,
                        "groupOrder": 2,
                        "features": [
                            {
                                "masterFeatureId": 9,
                                "featureName": "employee.create",
                                "featureSlug": "employee-create-doorway",
                                "featureDescription": null,
                                "featureOrder": 1
                            },
                            {
                                "masterFeatureId": 10,
                                "featureName": "employee.view",
                                "featureSlug": "employee-view-doorway",
                                "featureDescription": null,
                                "featureOrder": 2
                            }
                        ]
                    }
                ],
                "numberOfUserAssociatedWithRole": 1,
                "userAssociatedWithRoleInfo": [
                    {
                        "userId": 1,
                        "firstName": "Ritwik",
                        "lastName": "Sinha",
                        "emailId": "ritwik.sinh@synclovis.com"
                    }
                ]
            },
            {
                "roleId": 2,
                "roleSlug": "admin-doorway",
                "roleName": "Admin",
                "roleDescription": null,
                "roleParentId": 1,
                "parentRoleName": "Organization Super Admin",
                "parentRoleDescription": null,
                "isSystemRole": 0,
                "isAllowedToEdit": 1,
                "isOrganizationSuperAdmin": 0,
                "permissions": [
                    {
                        "masterFeatureGroupId": 11,
                        "groupName": "Visitor Management",
                        "featureGroupSlug": "visitor-management-doorway",
                        "groupDescription": null,
                        "groupOrder": 1,
                        "features": [
                            {
                                "masterFeatureId": 7,
                                "featureName": "visitor.create",
                                "featureSlug": "visitor-create-doorway",
                                "featureDescription": null,
                                "featureOrder": 1
                            },
                            {
                                "masterFeatureId": 8,
                                "featureName": "visitor.view",
                                "featureSlug": "visitor-view-doorway",
                                "featureDescription": null,
                                "featureOrder": 2
                            }
                        ]
                    },
                    {
                        "masterFeatureGroupId": 12,
                        "groupName": "Employee Management",
                        "featureGroupSlug": "employee-management-doorway",
                        "groupDescription": null,
                        "groupOrder": 2,
                        "features": [
                            {
                                "masterFeatureId": 9,
                                "featureName": "employee.create",
                                "featureSlug": "employee-create-doorway",
                                "featureDescription": null,
                                "featureOrder": 1
                            }
                        ]
                    }
                ],
                "numberOfUserAssociatedWithRole": 2,
                "userAssociatedWithRoleInfo": [
                    {
                        "userId": 2,
                        "firstName": "Rishabh",
                        "lastName": "Mishra",
                        "emailId": "rishabh.mishra@synclovis.com"
                    },
                    {
                        "userId": 11,
                        "firstName": "Sujal",
                        "lastName": "Srivastava",
                        "emailId": "ritwik.sinha@synclovis.com"
                    }
                ]
            },
            {
                "roleId": 12,
                "roleSlug": "developer-doorway",
                "roleName": "Developer",
                "roleDescription": null,
                "roleParentId": 2,
                "parentRoleName": "Admin",
                "parentRoleDescription": null,
                "isSystemRole": 0,
                "isAllowedToEdit": 1,
                "isOrganizationSuperAdmin": 0,
                "permissions": [
                    {
                        "masterFeatureGroupId": 11,
                        "groupName": "Visitor Management",
                        "featureGroupSlug": "visitor-management-doorway",
                        "groupDescription": null,
                        "groupOrder": 1,
                        "features": [
                            {
                                "masterFeatureId": 7,
                                "featureName": "visitor.create",
                                "featureSlug": "visitor-create-doorway",
                                "featureDescription": null,
                                "featureOrder": 1
                            },
                            {
                                "masterFeatureId": 8,
                                "featureName": "visitor.view",
                                "featureSlug": "visitor-view-doorway",
                                "featureDescription": null,
                                "featureOrder": 2
                            }
                        ]
                    },
                    {
                        "masterFeatureGroupId": 12,
                        "groupName": "Employee Management",
                        "featureGroupSlug": "employee-management-doorway",
                        "groupDescription": null,
                        "groupOrder": 2,
                        "features": [
                            {
                                "masterFeatureId": 9,
                                "featureName": "employee.create",
                                "featureSlug": "employee-create-doorway",
                                "featureDescription": null,
                                "featureOrder": 1
                            },
                            {
                                "masterFeatureId": 10,
                                "featureName": "employee.view",
                                "featureSlug": "employee-view-doorway",
                                "featureDescription": null,
                                "featureOrder": 2
                            }
                        ]
                    }
                ],
                "numberOfUserAssociatedWithRole": 0,
                "userAssociatedWithRoleInfo": []
            },
            {
                "roleId": 20,
                "roleSlug": "tester-doorway",
                "roleName": "Tester",
                "roleDescription": null,
                "roleParentId": 12,
                "parentRoleName": "Developer",
                "parentRoleDescription": null,
                "isSystemRole": 0,
                "isAllowedToEdit": 1,
                "isOrganizationSuperAdmin": 0,
                "permissions": [
                    {
                        "masterFeatureGroupId": 11,
                        "groupName": "Visitor Management",
                        "featureGroupSlug": "visitor-management-doorway",
                        "groupDescription": null,
                        "groupOrder": 1,
                        "features": [
                            {
                                "masterFeatureId": 7,
                                "featureName": "visitor.create",
                                "featureSlug": "visitor-create-doorway",
                                "featureDescription": null,
                                "featureOrder": 1
                            }
                        ]
                    },
                    {
                        "masterFeatureGroupId": 12,
                        "groupName": "Employee Management",
                        "featureGroupSlug": "employee-management-doorway",
                        "groupDescription": null,
                        "groupOrder": 2,
                        "features": [
                            {
                                "masterFeatureId": 9,
                                "featureName": "employee.create",
                                "featureSlug": "employee-create-doorway",
                                "featureDescription": null,
                                "featureOrder": 1
                            },
                            {
                                "masterFeatureId": 10,
                                "featureName": "employee.view",
                                "featureSlug": "employee-view-doorway",
                                "featureDescription": null,
                                "featureOrder": 2
                            }
                        ]
                    }
                ],
                "numberOfUserAssociatedWithRole": 0,
                "userAssociatedWithRoleInfo": []
            }
    
    
];


const RoleHeirarchy :React.FC<RoleHeirarchyProps> = ({onClose}) => {
    const [open, setOpen] = useState(true);
    return (
        <RoleHierarchyView
            isOpen={open}
            onClose={onClose}
            roles={dummyRoles}
        />
    );

}
export default RoleHeirarchy;
