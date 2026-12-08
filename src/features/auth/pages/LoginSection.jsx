import Logo from "@/features/landing/components/Logo";
import LoginForm from "../components/LoginForm";
import { Toaster } from "sonner";

const LoginSection = () => {
  return (
    <>
      <div className="flex flex-col justify-center items-center bg-[#EEF1F0] h-screen">
        <Toaster position="top-right" />
        <Logo />
        <p className="text-gray-500 mt-2 text-lg mb-6">
          Quản lý bán hàng chuyên nghiệp
        </p>
        <LoginForm />
      </div>
    </>
  );
};

export default LoginSection;
