import React from "react";

interface VisitorData {
    entryId: string;
    avatar: string;
    name: string;
    host: string;
    checkInTime: string;
    checkOutTime?: string;
    status: "Checked-In" | "Checked-Out";
}

interface Props {
    visitorData: VisitorData;
}

const VisitorRowComponent: React.FC<Props> = ({ visitorData }) => {
    return (
        <tr className="border-b hover:bg-gray-50 transition">
            
            {/* Fixed width */}
            <td className="px-4 py-3 w-[120px]">{visitorData.entryId}</td>

            {/* Responsive column */}
            <td className="px-4 py-3 min-w-[200px] max-w-[300px] flex items-center">
                <img src={visitorData.avatar} alt="visitor" className="w-8 h-8 rounded-full mr-3" />
                {visitorData.name}
            </td>

            {/* Responsive column */}
            <td className="px-4 py-3 w-auto">{visitorData.host}</td>

            {/* Fixed width columns */}
            <td className="px-4 py-3 w-[180px]">{visitorData.checkInTime}</td>
            <td className="px-4 py-3 w-[180px]">{visitorData.checkOutTime || "-- -- -- --"}</td>

            {/* Status */}
            <td className="px-4 py-3 w-[150px]">
                <span
                    className={`
                        px-3 py-1 rounded-full text-sm 
                        ${visitorData.status === "Checked-In" ? "bg-green-100 text-green-600" : "bg-blue-100 text-blue-600"}
                    `}
                >
                    {visitorData.status}
                </span>
            </td>

            {/* Actions */}
            <td className="px-4 py-3 w-[80px] text-blue-500 cursor-pointer">
                {/* <div /> */}
            </td>

        </tr>
    );
};

export default VisitorRowComponent;
