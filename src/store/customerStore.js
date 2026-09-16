import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useCustomerStore = create(
  persist(
    (set) => ({
      selectedCustomer: null, 

      
      setSelectedCustomer: (customer) => {
        set({ selectedCustomer: customer });
      },

      
      clearCustomer: () => {
        set({ selectedCustomer: null });
      },
    }),
    {
      name: "customer-storage", 
    }
  )
);