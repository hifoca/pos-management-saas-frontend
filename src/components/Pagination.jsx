import * as ReactPaginateModule from "react-paginate";

const ReactPaginate =
  ReactPaginateModule.default?.default || ReactPaginateModule.default;

const Pagination = ({ pageCount, handlePageChange }) => {
  return (
    <div className="flex justify-center mt-8">
      <ReactPaginate
        pageCount={pageCount}
        onPageChange={handlePageChange}
        previousLabel="Trước"
        nextLabel="Sau"
        breakLabel="..."
        marginPagesDisplayed={1}
        pageRangeDisplayed={3}
        containerClassName="flex items-center gap-2"
        pageClassName="rounded-lg"
        pageLinkClassName="
          flex items-center justify-center
          min-w-10 h-10 px-3
          border border-gray-300
          rounded-lg
          text-gray-700
          font-medium
          hover:bg-gray-100
          transition
          cursor-pointer
        "
        
      activeLinkClassName="
          !bg-blue-500
          !text-white
          !border-blue-500"
        



        previousClassName="rounded-lg"
        previousLinkClassName="
          flex items-center justify-center
          h-10 px-4
          border border-gray-300
          rounded-lg
          text-gray-700
          font-medium
          hover:bg-gray-100
          transition
          cursor-pointer
        "
        nextClassName="rounded-lg"
        nextLinkClassName="
          flex items-center justify-center
          h-10 px-4
          border border-gray-300
          rounded-lg
          text-gray-700
          font-medium
          hover:bg-gray-100
          transition
          cursor-pointer
        "
        breakClassName="px-2 text-gray-500"
      />
    </div>
  );
};

export default Pagination;