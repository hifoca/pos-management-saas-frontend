import CartSection from "../components/CartSection";
import ProductList from "../components/ProductList";

const PosTerminalPage = () => {
  return (
    <>
      <div className="grid grid-cols-8 h-screen gap-x-2">
        
        <div className="col-span-5 bg-[#F4F7FD]  rounded-lg  border p-2 border-gray-300">
          <ProductList />
        </div>
        <div className="bg-[#FEFEFF] col-span-3 border p-1 rounded-xl border-gray-300">
          <CartSection />
        </div>
      </div>
    </>
  );
};
export default PosTerminalPage;
