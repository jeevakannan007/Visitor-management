import React from 'react';
import strings from '../../stringFiles/dashboard/visitor.json'

function Visitor() {
    return (
        <div className="w-full bg-gray-100 h-full text-[#373D42] font-bold">
            {strings.visitorManagementTitle}
            <div className="my-2 mx-auto w-full h-[94%] rounded-md bg-white border border-[#A6B4BA]">
            </div>
        </div>
    )
}

export default Visitor;