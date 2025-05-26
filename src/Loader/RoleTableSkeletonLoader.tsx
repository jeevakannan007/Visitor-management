import React from "react";
import ContentLoader from "react-content-loader";

const RoleTableSkeletonLoader = () => {
  const columnConfigs = [
    { width: "124px" },
    { width: "164px" },
    { width: "180px" },
    
    { width: "52px" },
  ];
  return (
    <tbody className="w-full">
      {Array(10)
        .fill("")
        .map((_, rowIndex) => (
          <tr key={rowIndex} className="h-[44px]">
            {columnConfigs.map((config, colIndex) => {
              const width = config.width ? parseInt(config.width) : 100;
              return (
                <td key={colIndex} className="px-[3px] py-2 border-b">
                  <div className="flex justify-center items-center h-full w-full">
                    <ContentLoader
                      width={width}
                      viewBox={`0 0 ${width} 32`}
                      backgroundColor="#f3f3f3"
                      foregroundColor="#ecebeb"
                    >
                      <rect
                        x="10"
                        y="2"
                        rx={width > 70 ? "12" : "6"}
                        ry={width > 70 ? "12" : "6"}
                        width={width - 30}
                        height="24"
                      />
                    </ContentLoader>
                  </div>
                </td>
              );
            })}
          </tr>
        ))}
    </tbody>
  );
};

export default RoleTableSkeletonLoader;
