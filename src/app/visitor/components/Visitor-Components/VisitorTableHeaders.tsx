import React, { useState, useEffect } from "react";
import strings from "../../../stringFiles/dashboard/visitor.json";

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
  
  const handleColumnClick = (key: string) => {
    if (key === strings.status_column || key === "") return; 
    onSort(key);
  };

  const getSortIcon = (key: string) => {
    if (sortKey === key) {
      return sortOrder === strings.asc_order 
        ? <img src="/sortAscIcon.svg" alt="Asc" className="w-[12px] h-[12px] ml-2" />
        : <img src="/sortDescIcon.svg" alt="Desc" className="w-[12px] h-[12px] ml-2" />;
    }
    return <img src="/sortDescIcon.svg" alt="Desc" className="w-[12px] h-[12px] ml-2" />; 
  };

  return (
    <thead className="sticky -top-[0.5px] bg-white z-5 text-gray/50 font-inter text-[12px] font-medium">
      <tr>
        {headers.map((header, index) => {
          const isSortable = header.label !== strings.status_column && header.label !== "";

          return (
            <th
              key={index}
              className={`pl-3 pr-2 py-3 select-none box-border ${
                header.responsive ? "w-auto" : `w-[${header.width}]`}
                ${isSortable ? "cursor-pointer" : ""} 
                ${sortKey === header.label ? "bg-[#E3E7EA]" : "bg-[#F4F6F7]"}`
                
              }
              onClick={isSortable ? () => handleColumnClick(header.label) : undefined}
              title={
                isSortable
                  ? sortKey === header.label
                    ? sortOrder !== strings.asc_order
                      ? strings.desc_arrangable_tooltip
                      : strings.asc_arrangable_tooltip
                    : strings.sortable_column_tooltip
                  : ""
              }
            >
              <div className="flex items-center justify-start truncate whitespace-nowrap overflow-hidden">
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
