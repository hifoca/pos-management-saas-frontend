import { Button } from "@/components/ui/button";
import { login } from "@/service/authService";
import { useAuthStore } from "@/store/authStore";
import { useFormik } from "formik";
import { Lock, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { toast } from "sonner";

const LoginForm = () => {
  const { setUser } = useAuthStore();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validate: (values) => {
      const errors = {};

      if (!values.email) {
        errors.email = "Email không được để trống";
      } else if (!/\S+@\S+\.\S+/.test(values.email)) {
        errors.email = "Email không hợp lệ";
      }

      if (!values.password) {
        errors.password = "Mật khẩu không được để trống";
      } else if (values.password.length < 6) {
        errors.password = "Mật khẩu phải có ít nhất 6 ký tự";
      }

      return errors;
    },

    onSubmit: async (values) => {
      try {
        const response = await login(values);
        if (response.status == 200) {
          toast.success("Đăng nhập thành công!");
          
          
          setUser(response.data.data.user);
          setTimeout(() => navigate("/cashier"), 1000);
        }
      } catch (error) {
        const status = error.response.data.status;
        const message = error.response.data.message;
        switch (status) {
          case 401:
            toast.error(message);
            break;
          case 403:
            toast.error(message);
            break;
          case 429:
            toast.error(message);
            break;
          case 400:
            toast.error(message);
            break;
          default:
            toast.error("Lỗi đăng nhập");
        }
      }
    },
  });

  return (
    <>
      
      <div className="p-6 border bg-white rounded-lg w-md">
        <form onSubmit={formik.handleSubmit} className="space-y-6">
          {/* Email */}
          <div>
            <label className="font-medium">Email</label>

            <div className="relative mt-2">
              <Mail
                size={20}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />

              <input
                type="email"
                name="email"
                placeholder="Nhập email"
                className="border-2 w-full p-2 rounded-md pl-11"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>

            {formik.touched.email && formik.errors.email && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="font-medium">Mật khẩu</label>

            <div className="relative mt-2">
              <Lock
                size={20}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />

              <input
                type="password"
                name="password"
                placeholder="Nhập mật khẩu"
                className="border-2 w-full p-2 rounded-md pl-11"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>

            {formik.touched.password && formik.errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.password}
              </p>
            )}
          </div>

          <Button
            type="submit"
            className="h-12 rounded-xl bg-[#183F36] w-full hover:bg-[#24584c]"
          >
            Đăng nhập
          </Button>

          <div className="text-center">Or continue with</div>
        </form>
      </div>
    </>
  );
};

export default LoginForm;
