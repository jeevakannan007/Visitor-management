import React from 'react'
import DoorwayLayout from '../DoorwaySideMenu'
import strings from '../stringFiles/string-utils/validation.json'

function NoPageAccess() {
    return (
        <DoorwayLayout>
            <div className='w-full h-full flex flex-col justify-center items-center'>
                <h4 className="text-[29px] mb-5">{strings.no_page_access_header}</h4>
                <p>{strings.no_page_access_body}</p>
            </div>
        </DoorwayLayout>

    )
}

export default NoPageAccess