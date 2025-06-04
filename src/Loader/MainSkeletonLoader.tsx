import React from 'react';
import ContentLoader from 'react-content-loader';

const MainSkeletonLoader = () => (
    <div className='flex flex-row h-screen bg-gray-200'>
        <div className='w-[262px] h-full  hidden  md:block'>
            <ContentLoader
                height="100%"
                width="100%"
                viewBox="0 0 100% 100%"
                backgroundColor="rgba(20, 42, 56, 0.7)"
                foregroundColor="rgba(20, 42, 56, 0.6)"
            >
                <rect x="0" y="0" rx="0" ry="0" width="100%" height="100%" >
                </rect>
            </ContentLoader>
        </div>
        <div className='flex mx-4 my-5 h-[97%] w-full flex-col '>
            <div className='flex mb-7 flex-row justify-between h-[35px]'>
                <ContentLoader
                    height="100%"
                    width="50%"
                    viewBox="0 0 50% 100%"
                    backgroundColor="rgb(255, 255, 255)"
                    foregroundColor="rgba(240, 243, 245, 0.6)"
                >
                    <rect x="0" y="0" rx="5" ry="5" width="50%" height="100%" />
                </ContentLoader>
                    <div className="h-full w-[25%] flex flex-row justify-end gap-2">
                        <div className="w-[70%] h-full">
                            <ContentLoader
                                width="100%"
                                height="100%"
                                viewBox="0 0 100 100"
                                backgroundColor="rgb(255, 255, 255)"
                                foregroundColor="rgba(240, 243, 245, 0.6)"
                            >
                                <rect x="0" y="0" rx="5" ry="5" width="100" height="100" />
                            </ContentLoader>
                        </div>
                        <div className="w-[30%] h-full">
                            <ContentLoader
                                width="100%"
                                height="100%"
                                viewBox="0 0 100 100"
                                backgroundColor="rgb(255, 255, 255)"
                                foregroundColor="rgba(240, 243, 245, 0.6)"
                            >
                                <rect x="0" y="0" rx="5" ry="5" width="100" height="100" />
                            </ContentLoader>
                        </div>

                </div>
            </div>
            <ContentLoader
                height="97%"
                width="100%"
                viewBox="0 0 100% 97%"
                backgroundColor="rgb(255, 253, 253)"
                foregroundColor="rgba(240, 243, 245, 0.6)"
            >
                <rect x="0" y="0" rx="5" ry="5" width="100%" height="97%" />
            </ContentLoader>
        </div>

    </div>
);

export default MainSkeletonLoader;


