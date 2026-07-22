const HeroSection = () => {
  return (
    <div className="my-3 bg-[rgb(234,238,237)] p-10">
      <div className="w-310 mx-auto ">
        <h3 className="bg-[#008B5D] border text-white rounded-xl text-center w-100 mx-auto">
          Tính năng mới: Quản lý đa chi nhánh đã có mặt
        </h3>
        <h1 className="text-4xl my-6 text-center font-medium text-[#067a54] capitalize">
          Hệ thống POS mạnh mẽ dành cho trung tâm thương mại,<br/> siêu thị và chuỗi
          bán lẻ.
        </h1>
        <p className="text-xl text-center">
          Quản lý bán hàng, tồn kho, nhân viên và báo cáo — tất cả trong một hệ
          thống. <br/> Đơn giản hóa quy trình vận hành và thúc đẩy tăng trưởng cho
          doanh nghiệp
        </p>
        <div className="flex justify-center gap-x-6 my-6">
          <div className="bg-white px-4 flex  justify-center items-center rounded">
            <div>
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
            <div className="text-sm">Thanh toán nhanh</div>
          </div>
          <div className="bg-white px-4 flex justify-center items-center rounded">
            <div>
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
                  d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0 0 20.25 18V6A2.25 2.25 0 0 0 18 3.75H6A2.25 2.25 0 0 0 3.75 6v12A2.25 2.25 0 0 0 6 20.25Z"
                />
              </svg>
            </div>
            <div className="text-sm">Phân tích thời gian thực</div>
          </div>
          <div className="bg-white px-4 flex justify-center items-center rounded">
            <div>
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
            <div className="text-sm">Truy cập an toàn</div>
          </div>
          <div className="flex bg-white justify-center items-center rounded px-4">
            <div>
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
                  d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
            </div>
            <div className="text-sm">Quản lý đa chi nhánh</div>
          </div>
        </div>

        <video width="640" height="360" controls className="mx-auto">
          <source
            src="https://res.cloudinary.com/dbrdxdsq0/video/upload/v1783963776/Untitled_video_jt89cv.mp4"
            type="video/mp4"
          />
        </video>
      </div>
    </div>
  );
};

export default HeroSection;
