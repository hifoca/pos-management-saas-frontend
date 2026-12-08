import { useProductStore } from "@/store/productStore";

const ProductElement = ({ product }) => {

  const {  setSelectedProduct, selectedProducts }  = useProductStore()

  const existingCartItem = selectedProducts.find((item)=> item.id === product.id)
  const cartItemQuantity = existingCartItem !== undefined ? existingCartItem.quantity : 0;

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm transition hover:cursor-pointer hover:border-green-800 hover:shadow-md" onClick={()=> {setSelectedProduct(product)}}>
      {/* Image */}
      <div className="relative flex h-65 items-center justify-center bg-gray-50 p-4">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain "
        />

        {product.stockQuantity != null && (
          product.stockQuantity > 10 ? (
            <div className="absolute top-2 left-2 rounded-full bg-orange-400 px-2 py-1 text-xs font-medium text-white">
              Còn {product.stockQuantity - cartItemQuantity} sản phẩm
            </div>
          ) : (
            <div className="absolute top-2 left-2 rounded-full bg-red-400 px-2 py-1 text-xs font-medium text-white">
              Còn {product.stockQuantity - cartItemQuantity} sản phẩm
            </div>
          )
        )}
      </div>

      {/* Information */}
      <div className="p-4">
        <p className="mb-2 line-clamp-2 text-sm font-medium text-gray-800">
          {product.name}
        </p>

        {/* MRP */}
        <div className="text-sm text-gray-400 line-through">
          {product.mrp.toLocaleString()} ₫
        </div>

        {/* Selling price */}
        <div className="mt-1 text-lg font-bold text-red-500">
          {product.sellingPrice.toLocaleString()} đ
        </div>
      </div>
    </div>
  );
};

export default ProductElement;
