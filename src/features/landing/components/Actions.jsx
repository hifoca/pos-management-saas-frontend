import { Button } from "@/components/ui/button";

const Actions = () => {
  return (
    <div className="flex gap-4">
          <Button
            variant="outline"
            className="h-12 rounded-xl border-[#183F36] px-6 text-[#183F36] hover:bg-[#183F36] hover:text-white transition-colors duration-300"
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