# POS Management SaaS - Frontend

Giao diện web cho hệ thống quản lý bán hàng (POS) dạng SaaS: trang giới thiệu, đăng nhập và màn hình bán hàng cho thu ngân.

Backend: [pos-management-saas-backend](https://github.com/hifoca/pos-management-saas-backend)

## Công nghệ

| Thành phần | Thư viện |
|---|---|
| UI | React 19, Vite 8 |
| Routing | React Router 7 |
| Style | Tailwind CSS 4, shadcn/ui (Base UI), lucide-react |
| State | Zustand (có `persist`) |
| Form | Formik |
| HTTP | Axios |
| Thông báo | Sonner |
| Lint | ESLint 10 |

## Chức năng hiện có

- **Landing page** (`/`): giới thiệu sản phẩm, bảng giá các gói
- **Đăng nhập** (`/login`)
- **Màn hình thu ngân** (`/cashier`): chọn sản phẩm, giỏ hàng, chọn khách hàng, tạo đơn và thanh toán

## Cấu trúc thư mục

```text
src/
├── components/ui/   # Component dùng chung (shadcn/ui)
├── config/          # Cấu hình, gồm BASE_URL của API
├── features/        # Chia theo tính năng
│   ├── auth/        # Đăng nhập
│   ├── landing/     # Trang giới thiệu
│   └── pos/         # Màn hình bán hàng
├── layouts/         # Layout chung
├── lib/             # Hàm tiện ích
├── routes/          # Định nghĩa route
├── service/         # Gọi API (axios)
└── store/           # Zustand store (auth, product, customer)
```

Alias `@` trỏ tới thư mục `src` (cấu hình trong `vite.config.js`).

## Yêu cầu

- Node.js 20 trở lên (đã chạy thử với Node 24)
- Backend đang chạy tại `http://localhost:8080`

## Chạy dự án

```bash
npm install
npm run dev
```

Mở http://localhost:5173.

| Lệnh | Mô tả |
|---|---|
| `npm run dev` | Chạy dev server có HMR |
| `npm run build` | Build production ra thư mục `dist/` |
| `npm run preview` | Chạy thử bản build |
| `npm run lint` | Kiểm tra ESLint |

## Kết nối backend

- Địa chỉ API đang đặt cố định trong `src/config/api.js`:

  ```js
  export const BASE_URL = "http://localhost:8080/api/v1";
  ```

  Khi triển khai, đổi giá trị này sang URL của backend.
- Backend xác thực bằng **cookie** (JWT). Mọi request axios đều cần `withCredentials: true`, các service hiện tại đã bật sẵn.
- Backend chỉ cho phép CORS từ `http://localhost:5173`, vì vậy cần chạy dev server đúng cổng này.

## Lưu ý

- Các store (`auth`, `product`, `customer`) lưu vào `localStorage` qua Zustand `persist`.
- `dist/` và `node_modules/` đã nằm trong `.gitignore`.
