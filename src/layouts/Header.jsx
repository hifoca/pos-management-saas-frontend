import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/authStore";
import { NavLink } from "react-router-dom";

const Header = () => {
  const { user } = useAuthStore();
  
  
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
          <p>Xin chào: {user.fullName}</p>
        </div>

        {/* Navigation */}
        <nav className="flex gap-6">
          <NavLink to="/cashier" className={({isActive})=> {return isActive ? "text-red-500": ""}}>POS Terminal</NavLink>
          <NavLink to="/purchase-history" className={({isActive})=> {return isActive ? "text-red-500": ""}}>Lịch sử mua hàng</NavLink>
          <NavLink to="/customer" className={({isActive})=> {return isActive ? "text-red-500": ""}}>Khách hàng</NavLink>
          <NavLink to="/shift" className={({isActive})=> {return isActive ? "text-red-500": ""}}>Ca làm</NavLink>
          

        </nav>

        <div>
          <Button variant="destructive" className="px-4 text-md">Logout</Button>
        </div>
      </div>
    </header>
  );
};
export default Header;
