import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="p-4 border bg-white shadow-lg mb-3 ">
      <div className="flex justify-evenly items-center">
        {/* Infor Cashier */}
        <div className="flex justify-center items-center">
          {/* Hinh anh */}
          <div className="mr-2">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoGi9HJrI0Bff9i02kkfYYLedH8EpmRQBumy4w08YQobGiyMK5_gdGcIOP&s=10"
              alt=""
              className="w-12 h-12 rounded-full over-cover"
            />
          </div>
          <p>Xin chào: Nguyen Van A</p>
        </div>

        {/* Navigation */}
        <div className="flex gap-6">
          <div>POS Terminal</div>
          <div>Lịch sử mua hàng</div>
          <div>Khách hàng</div>
          <div>Ca làm</div>
        </div>

        <div>
          <Button variant="destructive" className="px-4 text-md">Logout</Button>
        </div>
      </div>
    </header>
  );
};
export default Header;
