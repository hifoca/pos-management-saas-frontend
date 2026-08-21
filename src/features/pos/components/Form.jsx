import { useState } from "react";

const Form = ({functionHandleSubmit}) => {
  const [keyword, setKeyword] = useState("");

  return (
    <div className="mb-4 flex items-center rounded-lg border border-gray-300 bg-white px-3 py-2 shadow-sm transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
        className="mr-2 h-5 w-5 text-gray-400"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m21 21-4.35-4.35m0 0A7.5 7.5 0 1 0 6.04 6.04a7.5 7.5 0 0 0 10.61 10.61Z"
        />
      </svg>

      <form className="w-full" method="post" onSubmit={(e)=> {
        e.preventDefault();
        functionHandleSubmit(keyword)


      }}>
        <input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          type="text"
          placeholder="Tìm kiếm sản phẩm..."
          className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
        />
      </form>
    </div>
  );
};

export default Form;
