const PricingPlan = () => {
  return (
    <div className="w-280 mx-auto my-16">
      <h1 className="mx-auto w-80 font-medium text-xl capitalize shadow-sm p-6 border text-center rounded-lg shadow-green-500">
        Chọn gói dịch vụ của bạn
      </h1>

      <div className="grid grid-cols-3 gap-4 my-12">
        {/* Khối báo giá thứ nhất */}
        <div className="border p-6 rounded-lg shadow-lg">
          <h2 className="text-center text-green-900 font-bold text-lg whitespace-nowrap">
            Gói 1: (Cơ bản) - ₹999 / tháng
          </h2>
          <div className="my-4 space-y-4">
            <div className="flex gap-2 mx-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 text-green-300"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>

              <p className="text-md">Một cửa hàng</p>
            </div>

            <div className="flex gap-2 mx-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 text-green-300"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>

              <p className="text-md">Báo cáo cơ bản</p>
            </div>

            <div className="flex gap-2 mx-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 text-green-300"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>

              <p className="text-md">Không giới hạn sản phẩm</p>
            </div>
            <div className="flex gap-2 mx-4 my-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 text-green-300"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>

              <p className="text-md">Hỗ trợ qua email</p>
            </div>
          </div>

          <div class="text-center border px-4 py-2 rounded-lg bg-[#1A4138] text-white cursor-pointer my-10 hover:scale-105 duration-300">
            Bắt đầu ngay
          </div>
        </div>

        {/* Khối báo giá thứ 2 */}
        <div className="border-2 p-6 rounded-lg shadow-lg border-[#1A4138] ">
          <h2 className="text-center text-green-900 font-bold text-lg whitespace-nowrap">
            Gói Pro - ₹1,999 / tháng
          </h2>
          <div className="my-4 space-y-4">
            <div className="flex gap-2 mx-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 text-green-300"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>

              <p className="text-md">Nhiều cửa hàng</p>
            </div>

            <div className="flex gap-2 mx-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 text-green-300"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>

              <p className="text-md">Phân tích nâng cao</p>
            </div>

            <div className="flex gap-2 mx-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 text-green-300"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>

              <p className="text-md">Tích hợp tùy chỉnh</p>
            </div>
            <div className="flex gap-2 mx-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 text-green-300"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>

              <p className="text-md">Quản lý nhân viên</p>
            </div>

            <div class="text-center border px-4 py-2 rounded-lg bg-[#1A4138] text-white cursor-pointer my-10 hover:scale-105 duration-300">
              Bắt đầu ngay
            </div>
          </div>
        </div>

        {/* Khối báo giá thứ 3 */}
        <div className="border p-6 rounded-lg shadow-lg">
          <h2 className="text-center text-green-900 font-bold text-lg whitespace-nowrap">
            Gói 1: (Cơ bản) - ₹999 / tháng
          </h2>
          <div className="my-4 space-y-4">
            <div className="flex gap-2 mx-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 text-green-300"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>

              <p className="text-md">Không giới hạn số lượng cửa hàng</p>
            </div>

            <div className="flex gap-2 mx-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 text-green-300"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>

              <p className="text-md">Phân tích nâng cao</p>
            </div>

            <div className="flex gap-2 mx-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 text-green-300"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>

              <p className="text-md">Tùy chọn thương hiệu riêng</p>
            </div>
            <div className="flex gap-2 mx-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 text-green-300"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>

              <p className="text-md">Hỗ trợ chuyên biệt</p>
            </div>

            <div class="text-center border px-4 py-2 rounded-lg bg-[#1A4138] text-white cursor-pointer my-10 hover:scale-105 duration-300">
              Bắt đầu ngay
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingPlan;
