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
        <tr className="border-b hover:bg-gray-50 transition text-[14px] font-['Open_Sans'] h-[55.7px]">
            
            {/* Fixed width */}
            <td className="px-4 py-3 w-[144px]">{visitorData.entryId}</td>

            <td className="px-4 py-3 w-auto flex items-center">
                <img src={visitorData.avatar ? visitorData.avatar : "/defaultUserPic"} alt="visitor" className="w-8 h-8 rounded-full mr-3" />
                <span className=" truncate whitespace-nowrap overflow-hidden">{visitorData.name}</span>
            </td>

            <td className="px-4 py-3 w-auto truncate whitespace-nowrap overflow-hidden">{visitorData.host}</td>

            <td className="px-4 py-3 w-[204px]">{visitorData.checkInTime}</td>
            <td className="px-4 py-3 w-[204px]">{visitorData.checkOutTime || "-- -- -- --"}</td>

            <td className="px-4 py-3 w-[160px]">
                <span
                    className={`
                        px-3 py-1 rounded-md text-sm 
                        ${visitorData.status === "Checked-In" ? "bg-green-100 text-green-600 border border-green-600" : "bg-blue-100 text-blue-600 border border-blue-600"}
                    `}
                >
                    {visitorData.status}
                </span>
            </td>

            {/* Actions */}
            <td className="px-4 py-3 w-[72px] text-blue-500 cursor-pointer">
            <img src="/visitorDetailsIcon.svg" alt="visitor" className="w-5 h-5" />
            </td>
            <td className="px-4 py-3 w-[72px] text-blue-500 cursor-pointer">
            <img src="/optionsVisitorIcon.svg" alt="visitor" className="w-8 h-8" />
            </td>

        </tr>
    );
};

export default VisitorRowComponent;
