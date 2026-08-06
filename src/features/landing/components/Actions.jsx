import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Actions = () => {
  const navigate = useNavigate();
  return (
    <div className="flex gap-4">
          <Button
            variant="outline"
            className="h-12 rounded-xl border-[#183F36] px-6 text-[#183F36] hover:bg-[#183F36] hover:text-white transition-colors duration-300"
            onClick = {()=> {navigate("/login")}}
          >
            Đăng nhập
          </Button>

          <Button className="h-12 rounded-xl bg-[#183F36] px-6 text-white hover:bg-[#24584c] transition-colors duration-300 shadow-lg hover:shadow-xl">
            Đăng ký
          </Button>
        </div>
  )
}

export default Actions