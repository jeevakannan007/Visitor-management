import React from "react";
import strings from "../stringFiles/dashboard/role.json";

interface Header {
  label: string;
  width?: string;
  responsive?: boolean;
  sortKey?: string;
}

interface Props {
  headers: Header[];
  sortKey: string;
  sortOrder: "asc" | "desc";
  onSort: (key: string) => void;
}

const TableHeader: React.FC<Props> = ({ headers, sortKey, sortOrder, onSort }) => {
  const handleColumnClick = (key: string) => {
    onSort(key);
  };

  const getSortIcon = (key: string) => {
    if (sortKey === key) {
      return sortOrder === strings.asc_order ? (
        <img src="/sortAscIcon.svg" alt="Asc" className="w-[12px] h-[12px] ml-2" />
      ) : (
        <img src="/sortDescIcon.svg" alt="Desc" className="w-[12px] h-[12px] ml-2" />
      );
    }
    return  <img src="/sortAscIcon.svg" alt="Asc" className="w-[12px] h-[12px] ml-2" />
  };

  return (
    <thead className="sticky -top-[0.5px] bg-white z-5 text-gray/50 font-inter text-[12px] font-medium">
      <tr>
        {headers.map((header, index) => {
          const isSortable = !!header.sortKey;

          return (
            <th
              key={index}
              className={`pl-3 pr-2 py-3 select-none box-border ${
                header.responsive ? "w-auto" : `w-[${header.width}]`
              } ${isSortable ? "cursor-pointer" : ""} ${
                sortKey === header.sortKey ? "bg-[#E3E7EA]" : "bg-[#F4F6F7]"
              }`}
              onClick={isSortable ? () => handleColumnClick(header.sortKey!) : undefined}
              title={
                isSortable
                  ? sortKey === header.sortKey
                    ? sortOrder !== strings.asc_order
                      ? strings.desc_arrangable_tooltip
                      : strings.asc_arrangable_tooltip
                    : strings.sortable_column_tooltip
                  : ""
              }
            >
              <div className="flex items-center mr-[50px] justify-start truncate whitespace-nowrap overflow-hidden">
                {header.label}
                {isSortable && getSortIcon(header.sortKey!)}
              </div>
            </th>
          );
        })}
      </tr>
    </thead>
  );
};

export default TableHeader;
