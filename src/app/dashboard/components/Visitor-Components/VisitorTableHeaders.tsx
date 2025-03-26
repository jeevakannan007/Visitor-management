import React from "react";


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
  const getSortIcon = (key: string) => {
    if (sortKey === key) {
      return sortOrder === "asc" ? <div /> : <div />;
    }
  };

  return (
    <thead className="bg-gray-100 text-gray-700">
      <tr>
        {headers.map((header, index) => (
          <th
            key={index}
            className={`px-4 py-3 select-none cursor-pointer ${
              header.responsive ? "w-auto" : `w-[${header.width || "150px"}]`
            }`}
            onClick={() => onSort(header.label)}
          >
            <div className="flex items-center justify-between">
              {header.label}
              {getSortIcon(header.label)}
            </div>
          </th>
        ))}
      </tr>
    </thead>
  );
};

export default TableHeader;
