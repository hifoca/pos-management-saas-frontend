import { create } from "zustand";
import { toast } from "sonner";
import { persist } from "zustand/middleware";



export const useProductStore = create(
    persist((set) => {
    return {
        selectedProducts: [],
        

        setSelectedProduct: (product) => {
            set((state) => {
                const existingProduct = findProductById(state, product.id)
                if (existingProduct) {
                    toast.error("Sản phẩm đã có trong giỏ hàng")
                    return state
                }
                else {

                    if (existingProduct !== undefined && existingProduct.stockQuantity < 1) {
                        toast.error("Sản phẩm đã hết hàng")
                        return state;
                    } else {
                        toast.success("Đã thêm sản phẩm vào giỏ hàng")
                        return { selectedProducts: [...state.selectedProducts, { ...product, quantity: 1 }] }
                    }
                }
            })
        },
        increaseQuantity: (productId) => {
            set((state) => {
                const existingProduct = findProductById(state, productId);
                if (existingProduct.stockQuantity === existingProduct.quantity) {
                    toast.error("Số lượng sản phẩm đã đạt giới hạn tồn kho");
                    return state;
                }
                const updatedProducts = state.selectedProducts.map((product) => {
                    if (product.id === productId) {
                        const updatedProduct = {
                            ...product,
                            quantity: product.quantity + 1,
                        };
                        return updatedProduct;
                    }
                    return product;
                });
                return {
                    selectedProducts: updatedProducts,
                };
            })
        },

        decreaseQuantity: (productId)=> {
            set((state)=> {
                let updateProducts;
                const existingProduct = findProductById(state, productId);
                if(existingProduct.quantity === 1){
                    updateProducts = state.selectedProducts.filter(item => item.id !== productId)
                    return {selectedProducts: updateProducts}
                }
                updateProducts = state.selectedProducts.map((item)=> {
                    if(item.id === productId){
                        return {...item, quantity: item.quantity - 1}
                    }
                    return item;
                })

                return {selectedProducts: updateProducts}
            }
        )
            
        },

        deleteProduct: (productId)=> {
            set((state)=> {
                const updateProducts = state.selectedProducts.filter(item => item.id !== productId)
                return {
                    selectedProducts: updateProducts
                }

            })
        },

        clearCart: ()=>{
            set({selectedProducts: []})
        },

        

        
    }
}, {
    name: "product-storage"

})

)

function findProductById(state, id) {
    return state.selectedProducts.find(item => item.id === id);

}

