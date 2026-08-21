import { getAllProducts } from "@/service/productService";
import { useEffect, useState } from "react";
import ProductElement from "./ProductElement";
import Form from "./Form";
import { getCategoryAll } from "@/service/categoryService";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useSearchParams } from "react-router-dom";
import Pagination from "@/components/Pagination";

const ProductList = () => {
  const [dataProduct, setDataProduct] = useState([]);
  const [dataCategory, setDataCategory] = useState([]);
  const [totalPage, setTotalPage] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const page = searchParams.get("page") || 0;
  const keyword = searchParams.get("keyword") || "";
  const category = searchParams.get("category") || "";
  useEffect(() => {
    const callAPIProduct = async () => {
      try {
        const response = await getAllProducts(keyword, page, category);
        setDataProduct(response.data.data.items);
        setTotalPage(Number(response.data.data.totalPage));
      } catch (error) {}
    };

    callAPIProduct();
  }, [keyword, page,category]);

  useEffect(() => {
    const callAPI = async () => {
      try {
        const responseCategory = await getCategoryAll();
        setDataCategory(responseCategory.data.data);
        console.log(responseCategory.data.data);
      } catch (error) {}
    };
    callAPI();
  }, []);

  const handleSubmit = (keyword) => {
    setSearchParams({
      keyword: keyword,
    });
  };

  const handlePageChange = (data) => {
    const page = data.selected;
    if (!keyword) {
      setSearchParams({
        page: page,
      });
    }else if(keyword && page){
        setSearchParams({
        keyword: keyword,
        page: page,
      });
    } 
    else if(category && page) {
      setSearchParams({
        category: category,
        page: page
      })
    }else{
      setSearchParams({
        category: category
      })
    }
  };

  const handleCategoryChange = (category)=> {
    if(category !== "All"){
       setSearchParams({
      category: category

    })

    }else{
      setSearchParams("")
    }
   

  }

  return (
    <>
      <div className="h-150 overflow-y-auto p-3">
        <Form functionHandleSubmit={handleSubmit} />
        <Swiper slidesPerView="auto" spaceBetween={8} className="mb-4">
          <SwiperSlide className="!w-auto">
              <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-blue-50" onClick={()=> {handleCategoryChange("All")}}>
                Tất cả
              </button>
            </SwiperSlide>


          {dataCategory.map((category) => (
            <SwiperSlide key={category.id} className="!w-auto">
              <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-blue-50" onClick={()=> {handleCategoryChange(category.name)}} >
                {category.name}
              </button>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="grid grid-cols-3 gap-4">
          {dataProduct.map((product) => (
            <ProductElement key={product.id} product={product} />
          ))}
        </div>

        {dataProduct.length > 0 && (
          <Pagination
            pageCount={totalPage}
            handlePageChange={handlePageChange}
          />
        )}
      </div>
    </>
  );
};

export default ProductList;
