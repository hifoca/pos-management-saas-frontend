import { useProductStore } from "@/store/productStore";
import AlerDialog from "./AlerDialog";

const CartItem = ({ item }) => {
  const { increaseQuantity, decreaseQuantity, deleteProduct } = useProductStore()
  return (
    <div className="border border-gray-300 p-1 my-1.5 rounded-lg shadow-sm 
                    hover:shadow-md hover:border-gray-300 transition-all duration-200
                    bg-white hover:bg-gray-50">
      <div className="grid grid-cols-5">
        <div className="h-20 flex justify-center items-center">
          <img
            src={item.image}
            alt=""
            className="h-full w-full object-contain "
          />
        </div>

        <div className="flex items-center justify-center col-span-2 flex-col">
          <p className="font-medium">{item.name}</p>
          <p className="text-green-700">{item.sellingPrice.toLocaleString()} đ</p>
        </div>

        <div className="flex justify-center items-center gap-3">
          <button onClick={() => { increaseQuantity(item.id) }}
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-full 
               border border-gray-300 bg-white text-lg font-medium 
               text-gray-700 shadow-sm transition 
               hover:bg-gray-100 active:scale-95 hover:cursor-pointer"
          >
            +
          </button>
          <div>{item.quantity}</div>
          <button onClick={() => { decreaseQuantity(item.id) }}
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-full 
               bg-white text-lg font-medium text-gray-700 shadow-sm 
               transitionactive:scale-95 hover:cursor-pointer"
          >
            -
          </button>
        </div>

        <div className="flex items-center ml-6 hover:cursor-pointer">
          <AlerDialog onDeleteItem = {deleteProduct} item = {item}/>

        </div>
      </div>
    </div>
  );
};

export default CartItem;
