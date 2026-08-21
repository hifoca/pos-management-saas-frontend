const ProductElement = ({ product }) => {
  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm ">
      {/* Image */}
      <div className="flex h-48 items-center justify-center bg-gray-50 p-4">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain"
        />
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
