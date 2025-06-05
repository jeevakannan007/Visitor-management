import React from "react";
import ContentLoader from "react-content-loader";

const RoleTableSkeletonLoader = () => {
 
  return (
    <tbody className="w-full">
      {Array(10)
        .fill(null)
        .map((_, rowIndex) => (
          <tr key={rowIndex} className="h-[44px]">
           <td className="px-[3px] py-2 border-b">
              <ContentLoader
                width={180}
                height={32}
                backgroundColor="#f3f3f3"
                foregroundColor="#ecebeb"
              >
                <rect x="10" y="2" rx="12" ry="12" width="150" height="24" />
              </ContentLoader>
            </td>
            <td className="px-[3px] py-2 border-b">
              <ContentLoader
                width={180}
                height={32}
                backgroundColor="#f3f3f3"
                foregroundColor="#ecebeb"
              >
                <rect x="10" y="2" rx="12" ry="12" width="150" height="24" />
              </ContentLoader>
            </td>
            <td className="px-[3px] py-2 border-b">
              <ContentLoader
                width={180}
                height={32}
                backgroundColor="#f3f3f3"
                foregroundColor="#ecebeb"
              >
                <rect x="10" y="2" rx="12" ry="12" width="150" height="24" />
              </ContentLoader>
            </td>
            <td className="px-[3px] py-2 border-b">
              <ContentLoader
                width={40}
                height={32}
                backgroundColor="#f3f3f3"
                foregroundColor="#ecebeb"
              >
                <rect x="5" y="4" rx="6" ry="6" width="30" height="24" />
              </ContentLoader>
            </td>
          </tr>
        ))}
    </tbody>
  );
};

export default RoleTableSkeletonLoader;
