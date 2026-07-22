const TrustedSection = () => {
  return (
    <div className="w-310 mx-auto my-10 bg-[#FCFCFC]">
      <h1 className="mx-auto w-150 font-medium text-3xl text-[#067a54] my-10 text-center">
        Được tin dùng bởi các nhà bán lẻ hàng đầu
      </h1>
      <div className="grid grid-cols-4 gap-4">
        <div className="border rounded-lg py-4 text-center border-[#067a54] shadow-md shadow-green-100 hover:cursor-pointer hover:scale-105 duration-300">
          <div className="flex gap-2 justify-center items-center">
            <div className="w-fit border p-1 bg-[#067a54] rounded">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 text-white"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205 3 1m1.5.5-1.5-.5M6.75 7.364V3h-3v18m3-13.636 10.5-3.819"
                />
              </svg>
            </div>
            <span className="text-[#067a54]">RESTAURANT</span>
          </div>
        </div>
        <div className="border rounded-lg py-4 text-center">
          <div className="flex gap-2 justify-center"></div>
          <span>CAFE</span>
        </div>
        <div className="border rounded-lg py-4 text-center">FASHION</div>
        <div className="border rounded-lg py-4 text-center">SUPERMARKET</div>
        <div className="border rounded-lg py-4 text-center">PHARMACY</div>
        <div className="border rounded-lg py-4 text-center">BOOKSTORE</div>
        <div className="border rounded-lg py-4 text-center">SALON</div>
      </div>

      <h1 className="w-195 mx-auto my-15 font-medium text-[#71719E] capitalize text-xl text-center">
        Hệ thống POS toàn diện với đầy đủ tính năng dành cho các nhà bán lẻ hiện
        đại
      </h1>

      <div className="grid grid-cols-3 gap-4">
        <div className="border p-6 rounded-lg bg-white shadow-lg">
          <div className="p-4 border border-slate-300 w-fit bg-gray-200 rounded">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
              />
            </svg>
          </div>
          <p className="my-2 font-medium capitalize">
            Quét mã vạch & Lập hóa đơn
          </p>
          <p>
            Quét mã vạch nhanh chóng với tính năng tra cứu sản phẩm và lập hóa
            đơn tức thì.
          </p>
        </div>
        <div className="border p-6 rounded-lg bg-white shadow-lg">
          <div className="p-4 border border-slate-300 w-fit bg-gray-200 rounded">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"
              />
            </svg>
          </div>
          <p className="my-2 font-medium capitalize">
            Quản lý Kho hàng & Tồn kho
          </p>
          <p>
            Theo dõi tồn kho theo thời gian thực và cập nhật số lượng sản phẩm
            chính xác.
          </p>
        </div>
        <div className="border p-6 rounded-lg bg-white shadow-lg">
          <div className="p-4 border border-slate-300 w-fit bg-gray-200 rounded">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
              />
            </svg>
          </div>

          <p className="my-2 font-medium capitalize">
            Hồ sơ Khách hàng & Nhân viên
          </p>
          <p>
            Hồ sơ toàn diện cho khách hàng và quản lý nhân viên dựa trên vai trò
          </p>
        </div>
        <div className="border p-6 rounded-lg bg-white shadow-lg">
          <div className="p-4 border border-slate-300 w-fit bg-gray-200 rounded">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
              />
            </svg>
          </div>
          <p className="my-2 font-medium capitalize">
            Kiểm soát Truy cập theo Vai trò
          </p>
          <p>
            Kiểm soát truy cập an toàn với các quyền hạn tùy chỉnh cho các vai
            trò nhân viên khác nhau
          </p>
        </div>
        <div className="border p-6 rounded-lg bg-white shadow-lg">
          <div className="p-4 border border-slate-300 w-fit bg-gray-200 rounded">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
              />
            </svg>
          </div>
          <p className="my-2 font-medium capitalize">Báo cáo Doanh số</p>
          <p>
            Phân tích và báo cáo chi tiết để theo dõi hiệu suất và sự tăng
            trưởng
          </p>
        </div>
        <div className="border p-6 rounded-lg bg-white shadow-lg">
          <div className="p-4 border border-slate-300 w-fit bg-gray-200 rounded">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 5.378 3h13.243a1.5 1.5 0 0 1 1.06.44l1.19 1.189a3 3 0 0 1-.621 4.72M6.75 18h3.75a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H6.75a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75Z"
              />
            </svg>
          </div>
          <p className="my-2 font-medium capitalize">Quản lý Chuỗi cửa hàng</p>
          <p>
            Quản lý nhiều chi nhánh từ một bảng điều khiển duy nhất với sự kiểm soát tập trung.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TrustedSection;
