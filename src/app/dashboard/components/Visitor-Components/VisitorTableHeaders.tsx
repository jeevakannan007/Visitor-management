import React, { useState, useEffect } from "react";

interface Header {
  label: string;
  width?: string;       
  responsive?: boolean;  
}

interface Props {
  headers: Header[];
  sortKey: string;
  sortOrder: "asc" | "desc";
  onSort: (key: string) => void;
}

const TableHeader: React.FC<Props> = ({ headers, sortKey, sortOrder, onSort }) => {
  const [activeColumn, setActiveColumn] = useState<string | null>("Check-In Time");
  

  useEffect(() => {
    if (sortKey === "") {
      onSort("Check-In Time");
    }
  }, []); 

  useEffect(() => {
    setActiveColumn(sortKey);
  }, [sortKey])

  const handleColumnClick = (key: string) => {
    if (key === "Status" || key === "") return; 
    onSort(key);
  };

  const getSortIcon = (key: string) => {
    if (sortKey === key) {
      return sortOrder === "asc" 
        ? <img src="/sortAscIcon.svg" alt="Asc" className="w-[12px] h-[12px] ml-2" />
        : <img src="/sortDescIcon.svg" alt="Desc" className="w-[12px] h-[12px] ml-2" />;
    }
    return null; 
  };

  return (
    <thead className="sticky top-0 z-5 text-gray/50 font-inter text-[12px] font-medium">
      <tr>
        {headers.map((header, index) => {
          const isSortable = header.label !== "Status" && header.label !== "";

          return (
            <th
              key={index}
              className={`pl-3 pr-2 py-3 select-none box-border ${
                header.responsive ? "w-auto" : `w-[${header.width}]`}
                ${isSortable ? "cursor-pointer" : ""} 
                ${sortKey === header.label ? "bg-[#E3E7EA]" : "bg-[#F4F6F7]"}`
              }
              onClick={isSortable ? () => handleColumnClick(header.label) : undefined}
            >
              <div className="flex items-center justify-start">
                {header.label}
                {isSortable && getSortIcon(header.label)}
              </div>
            </th>
          );
        })}
      </tr>
    </thead>
  );
};

export default TableHeader;
