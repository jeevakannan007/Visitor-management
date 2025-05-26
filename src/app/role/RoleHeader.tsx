import React, { useState } from "react";

interface Header {
  label: string;
  width?: string;
  responsive?: boolean;
  hasDropdownIcon?: boolean;
}

interface Props {
  headers: Header[];
}

const TableHeader: React.FC<Props> = ({ headers }) => {
  const [toggledIcons, setToggledIcons] = useState<Record<number, boolean>>({});
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  const handleIconToggle = (index: number) => {
    setActiveIndex((prev) => (prev === index ? null : index));
    setToggledIcons((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <thead className="sticky top-0 bg-white z-10 text-gray/50 font-inter text-[12px] font-medium">
      <tr>
        {headers.map((header, index) => (
          <th
            key={index}
            className={`pl-3 pr-2 py-3 select-none box-border ${
              header.responsive ? "w-auto" : `w-[${header.width}]`
            } bg-[#F4F6F7] cursor-pointer ${
              header.label
                ? activeIndex === index
                  ? "bg-gray-200"
                  : "hover:bg-gray-200"
                : ""
            }`}
            onClick={() => header.label && handleIconToggle(index)} // Only allow click if label present
          >
            <div className="flex items-center justify-start truncate whitespace-nowrap overflow-hidden">
              {header.label}
              {header.hasDropdownIcon && (
                <img
                  src={
                    toggledIcons[index]
                      ? "/sortAscIcon.svg"
                      : "/sortDescIcon.svg"
                  }
                  alt="Toggle Icon"
                  className="w-[12px] h-[12px] ml-2 mr-4 cursor-pointer"
                />
              )}
            </div>
          </th>
        ))}
      </tr>
    </thead>
  );
};

export default TableHeader;
