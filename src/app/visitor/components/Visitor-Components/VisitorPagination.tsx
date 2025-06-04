import React, { useEffect, useState } from "react";
import ReactPaginate from "react-paginate";

interface Props {
  currentPage: number;
  totalPages: number;
  totalCount: number;
  onPageChange: (page: number) => void;
  pageComponent: string;
}

const Pagination: React.FC<Props> = ({
  currentPage,
  totalPages,
  totalCount,
  onPageChange,
  pageComponent,
}) => {

  const [pageInfo, setPageInfo] = useState({
    offSet: 1,
    limit: 10,
  });

  useEffect(() => {
    const calculatePageInfo = () => {
      let offSet = (currentPage - 1) * 10 + 1;
      if (!totalCount) offSet = 0;
      const limit = Math.min(totalCount, currentPage * 10);
      setPageInfo({ offSet, limit });
    };
    calculatePageInfo();
  }, [currentPage, totalCount]);

  const handlePageChange = (selectedItem: { selected: number }) => {
    onPageChange(selectedItem.selected + 1);
  };

  return (
    <div className="flex justify-between items-center h-[59px] w-full border-t border-gray/80 px-6 py-1">
      <div className=" flex-1 h-full text-[12px] font-inter flex items-center ">
        <span>{`Showing ${pageInfo.offSet}-${pageInfo.limit} of ${totalCount} ${pageComponent.charAt(0).toUpperCase() + pageComponent.slice(1)}s`}</span>
      </div>
      <div className="flex justify-end items-center h-[20px] w-[144px]">
        <ReactPaginate
          previousLabel={
            <img
              src="/previousPageIcon.svg"
              alt="Prev"
              className="w-[8px] h-[10px]"
            />
          }
          nextLabel={
            <img
              src="/nextPageIcon.svg"
              alt="Next"
              className="w-[8px] h-[10px]"
            />
          }
          breakLabel={"..."}
          pageCount={totalPages}
          marginPagesDisplayed={1}
          pageRangeDisplayed={1}
          onPageChange={handlePageChange}
          forcePage={currentPage - 1}
          containerClassName={"flex space-x-1 items-center text-[12px]"}
          activeClassName={"px-[5px] primary-btn rounded-full"}
          pageClassName={"rounded-full cursor-pointer px-[5px]"}
          previousClassName={`cursor-pointer ${
            currentPage === 1 && "opacity-40"
          }`}
          nextClassName={`cursor-pointer ${
            currentPage === totalPages && "opacity-40"
          }`}
          disabledClassName={"opacity-40 pointer-events-none"}
        />
      </div>
    </div>
  );
};

export default Pagination;
