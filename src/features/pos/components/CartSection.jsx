import { useProductStore } from "@/store/productStore";
import CartItem from "./CartItem";
import CustomerSelectionDialog from "./CustomerSelectionDialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCustomerStore } from "@/store/customerStore";
import { useState } from "react";
import orderService from "@/service/orderService";
import { data } from "react-router-dom";


function calculateTotal(arrayProducts) {
  return arrayProducts.reduce((sum, item) => { return sum + item.sellingPrice * item.quantity }, 0)
}

function submitSePayForm(url, fields) {
  const form = document.createElement("form");
  form.method = "POST";
  form.action = url;

  Object.entries(fields).forEach(([name, value]) => {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value ?? "";
    form.appendChild(input);
  });

  document.body.appendChild(form);
  form.submit();
}

const CartSection = () => {
  const { selectedProducts, clearCart } = useProductStore();

  const { selectedCustomer } = useCustomerStore()

  const [points, setPoints] = useState(null)
  const [appliedPoints, setAppliedPoints] = useState(null)
  const [paymentType, setPaymentType] = useState("QR")

  const [error, setError] = useState(false)

  const handleChange = (event) => {
    setPoints(event.target.value)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (points <= selectedCustomer.points) {
      setAppliedPoints(points)
      setError(true)
    } else {
      setError(false)
      setAppliedPoints(null)
    }
  }

  const handlePayment = async() => {
    const orderData = {
      customerId: selectedCustomer?.id || null,
      items: selectedProducts.map(p => ({
        productId: p.id,      
        quantity: p.quantity  
      })),
      pointsUsed: appliedPoints ?? 0,
      paymentType
    };
    try {
      const response = await orderService(orderData)
      const checkout = response.data.data
      submitSePayForm(checkout.checkoutUrl, checkout.signedFields)
      
      
    } catch (error) {
      console.log(error);
      
      
    }

  }

  



  return (
    <div className="p-2 relative">
      {selectedProducts.length === 0 ? (
        <>
          <div className="border p-4 border-black rounded text-gray-500 bg-white text-center font-medium">
            Chưa có sản phẩm nào được thêm vào
          </div>
          <div className="flex justify-center items-center">
            <img
              src="https://bayannomedimart.com/assets/empty-cart-53ab4414.png"
              alt=""
            />
          </div>
        </>
      ) : (
        <>



          <div className="flex justify-between items-center bg-white  mt-2 border-b-2">
            <p className="font-bold text-lg">Thanh toán</p>

            <div className="flex gap-1 border p-1 bg-red-100 rounded mb-0.5">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 text-red-500">
                <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
              </svg>
              <button className="hover:cursor-pointer text-md font-medium text-red-400" onClick={clearCart}>Xóa tất cả</button>
            </div>
          </div>

          <CustomerSelectionDialog />





          <div className="h-110 overflow-y-auto p-0.5 border-b-2">
            <h1 className="font-bold text-lg text-gray-900 tracking-tight">Danh sách sản phẩm</h1>
            {selectedProducts.map((item) => (
              <CartItem item={item} key={item.id} />
            ))}
          </div>

          <div className="bg-[#e9f8f4] p-2 mt-4 mb-2 rounded">
            <div className="grid grid-cols-7 items-center">
              <div className="col-span-1">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 text-yellow-500">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>

              </div>

              <div className="col-span-3">
                <div className="flex flex-col">
                  <p className="text-green-500 font-medium">Sử dụng điểm</p>
                  {
                    selectedCustomer !== null ? <>
                      <p>{selectedCustomer.fullName}</p>
                      <p>{`Points: ` + selectedCustomer.points + ` điểm`}</p>
                    </> : ""
                  }

                </div>

              </div>

              <div className="col-span-3">

                <form action="post" className="flex gap-1" onSubmit={handleSubmit}>
                  <Input className="w-full border-2 border-gray-600 focus:border-blue-600 rounded-lg py-2 px-4" onChange={handleChange} />
                  <Button className={"bg-blue-600 hover:bg-blue-500"} type="submit">Áp dụng</Button>
                </form>

              </div>

              {
                error.length > 0 ?
                  <>
                    <div>{error}</div>
                  </> : ""
              }



            </div>

          </div>

          <div className="border p-2 rounded space-y-4 mt-4">
            <div className="border-b-2 space-y-2">
              <div className="flex justify-between">
                <p>Tạm tính: </p>
                <p className="font-medium">{calculateTotal(selectedProducts) + ` đ`}</p>
              </div>

              {
                appliedPoints == null && error == false ? "" :
                  <>
                    <div className="flex justify-between">
                      <p>Giảm giá từ điểm: </p>
                      <p className="font-medium">{points * 100 + `đ`}</p>
                    </div>

                    <div className="flex justify-between">
                      <p>Thành tiền: </p>
                      <p className="font-medium">{calculateTotal(selectedProducts) - (points * 100) + `đ`}</p>
                    </div>
                  </>
              }


            </div>

            <div className="space-y-2 border-b-2 pb-3">
              <p className="font-medium text-gray-900">Phương thức thanh toán</p>
              <div className="grid grid-cols-2 gap-2">
                <label className={`flex cursor-pointer items-center gap-2 rounded-lg border p-3 transition ${paymentType === "QR" ? "border-blue-600 bg-blue-50 ring-1 ring-blue-600" : "border-gray-200 hover:border-blue-300"}`}>
                  <input
                    type="radio"
                    name="paymentType"
                    value="QR"
                    checked={paymentType === "QR"}
                    onChange={(event) => setPaymentType(event.target.value)}
                    className="accent-blue-600"
                  />
                  <span className="flex flex-col">
                    <span className="font-medium text-gray-900">Quét mã QR</span>
                    <span className="text-xs text-gray-500">Thanh toán qua ngân hàng</span>
                  </span>
                </label>

                <div aria-disabled="true" className="flex cursor-not-allowed items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 p-3 opacity-60">
                  <input type="radio" name="paymentType" value="CASH" disabled className="accent-blue-600" />
                  <span className="flex flex-col">
                    <span className="font-medium text-gray-700">Tiền mặt</span>
                    <span className="text-xs text-gray-500">Chưa được hỗ trợ</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="">
              <Button className={"w-full"} onClick={handlePayment}>Thanh toán</Button>
            </div>

          </div>




        </>
      )}
    </div>
  );
};



export default CartSection;
