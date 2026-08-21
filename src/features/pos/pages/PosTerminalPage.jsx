import ProductList from "../components/ProductList"

const PosTerminalPage = () => {
  return (
    <>
        <div className="grid grid-cols-4">
        <div className="col-span-2 bg-[#F4F7FD] p-4 border-r border-black">
          <ProductList/>
        </div>
        <div className="bg-green-100 p-4">Product Section</div>
        <div className="bg-green-800 p-4">Product Section</div>


        </div>

    </>
  )
}
export default PosTerminalPage