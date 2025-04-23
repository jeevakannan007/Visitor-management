import React from 'react';
import ContentLoader from 'react-content-loader';
function NavigationSkeletonLoader() {
    return (
        <div className='flex  my-3 h-[97%] w-full flex flex-col '>
            <div className='flex my-2 mb-6 flex-row justify-between h-[35px]'>
                <ContentLoader
                    height="100%"
                    width="50%"
                    preserveAspectRatio="none"
                    viewBox="0 0 50 100"
                    backgroundColor="rgb(255, 255, 255)"
                    foregroundColor="rgba(240, 243, 245, 0.6)"
                >
                    <rect x="0" y="0" rx="5" ry="5" width="50%" height="100%" />
                </ContentLoader>

                <ContentLoader
                    height="100%"
                    width="50%"
                    preserveAspectRatio="none"
                    viewBox="0 0 50 100"
                    backgroundColor="rgb(255, 255, 255)"
                    foregroundColor="rgba(240, 243, 245, 0.6)"
                >
                    <rect x="49%" y="0" rx="5" ry="5" width="50%" height="100%" />
                </ContentLoader>
            </div>
            <ContentLoader
                height="97%"
                width="100%"
                preserveAspectRatio="none"
                viewBox="0 0 100 97"
                backgroundColor="rgb(255, 253, 253)"
                foregroundColor="rgba(240, 243, 245, 0.6)"
            >
                <rect x="0" y="0" rx="1" ry="1" width="100%" height="98%" />
            </ContentLoader>
        </div>
    )
}

export default NavigationSkeletonLoader