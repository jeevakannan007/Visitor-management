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
  const visitorColumnName: Record<string, string> = {
    "Entry ID" : "entryId",
    "Visitor Name": "name",
    "Host": "host",
    "Check-In Time": "checkInTime",
    "Check-Out Time": "checkOutTime"
  }

  useEffect(() => {
    if (sortKey === "") {
      onSort("Check-In Time");
    }
  }, []); 

  const handleColumnClick = (key: string) => {
    if (key === "Status" || key === "") return; // No sorting for Status and empty headers
    setActiveColumn(key);
    const sortKey = visitorColumnName[key];
    onSort(sortKey);
  };

  const getSortIcon = (key: string) => {
    if (sortKey === key) {
      return sortOrder === "asc" 
        ? <img src="/sortAscIcon.svg" alt="Asc" className="w-[12px] h-[12px]" />
        : <img src="/sortDescIcon.svg" alt="Desc" className="w-[12px] h-[12px]" />;
    }
    return null; 
  };

  return (
    <thead className="sticky top-0 z-5 bg-gray-100 text-gray/50 font-inter text-[12px] font-medium">
      <tr>
        {headers.map((header, index) => {
          const isSortable = header.label !== "Status" && header.label !== "";

          return (
            <th
              key={index}
              className={`px-4 py-3 bg-gray-100 select-none box-border ${
                header.responsive ? "w-auto" : `w-[${header.width}]`}
                ${isSortable ? "cursor-pointer" : ""} 
                ${activeColumn === header.label ? "bg-[#E3E7EA]" : "bg-[#F4F6F7]"}`
              }
              onClick={isSortable ? () => handleColumnClick(header.label) : undefined}
            >
              <div className="flex items-center justify-between">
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
