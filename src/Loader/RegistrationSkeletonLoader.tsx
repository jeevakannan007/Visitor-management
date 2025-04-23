import React from 'react';
import ContentLoader from 'react-content-loader';

const RegistrationSkeletonLoader = () => (
  <div className="flex flex-col md:flex-row w-full h-full items-center justify-center overflow-hidden">

    <div className="w-[100%]  h-[100%] flex flex-col items-center justify-center">

      <div className="flex items-center justify-center space-x-2 my-10 mb-20">
       
        <ContentLoader
          height={45}
          width={45}
          viewBox="0 0 40 40"
          className="rounded-full mr-22"
        >
          <circle cx="20" cy="20" r="20" />
        </ContentLoader>

        <ContentLoader
          height={45}
          width={45}
          viewBox="0 0 40 40"
          className="rounded-full mr-22"
        >
          <circle cx="20" cy="20" r="20" />
        </ContentLoader>

        <ContentLoader
          height={45}
          width={45}
          viewBox="0 0 40 40"
          className="rounded-full"
        >
          <circle cx="20" cy="20" r="20" />
        </ContentLoader>

      </div>

      <div className="w-[40%] mb-12">
        <ContentLoader
          height={44}
          width="100%"
          viewBox="0 0 100 44"
          backgroundColor="#f3f3f3"
          foregroundColor="#ecebeb"
        >
          <rect x="0" y="0" rx="4" ry="4" width="100%" height="44" />
        </ContentLoader>
      </div>

      <div className="space-y-8 w-[100%] flex flex-col justify-center items-center">
        {['Name', 'Email ID', 'Country', 'address', 'button'].map((field, index) => (

          <div key={index} className="w-[70%]">
            <ContentLoader
              height={44}
              width="100%"
              viewBox="0 0 100 44"
              backgroundColor="#f3f3f3"
              foregroundColor="#ecebeb"
            >
              <rect x="0" y="0" rx="4" ry="4" width="100%" height="44" />
            </ContentLoader>
          </div>

        ))}

      </div>

      <div className="text-center mt-4">
        <ContentLoader height={16} width={180} />
      </div>

    </div>
  </div>

);

export default RegistrationSkeletonLoader;


