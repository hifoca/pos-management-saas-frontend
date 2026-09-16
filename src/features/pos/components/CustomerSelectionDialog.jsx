import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input";
import { getListCustomer } from "@/service/customerService";
import { useCustomerStore } from "@/store/customerStore";
import { Phone, Star } from "lucide-react";

import { useEffect, useState } from "react"



const CustomerSelectionDialog = () => {
    const [dataCustomer, setDataCustomer] = useState([]);
    const [open, setOpen] = useState(false)

    const [error, setError] = useState("")
    const {setSelectedCustomer} = useCustomerStore()


    useEffect(() => {
        if (open) {
            fetchData()

        }

    }, [open])


    async function fetchData() {
        const response = await getListCustomer()

        setDataCustomer(response.data.data)


    }

     const handleKeyDown = (event) => {
        if (event.key === "Enter") {
            const customer = dataCustomer.filter(item => item.phone === event.target.value);
            if(customer.length !== 0){
                setDataCustomer(customer)
                setError("")

            }else{
                setError("Không tồn tại khách hàng với SĐT này")
            }
                
            
        }
    };


    return (
        <>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger render={<Button className={"bg-green-500 mt-1.5 mb-1.5 "}/>}>
                    Chọn khách hàng
                </DialogTrigger>

                <DialogContent>
                    <DialogHeader>
                        <DialogTitle className={"text-center font-bold"}>Danh sách khách hàng</DialogTitle>

                    </DialogHeader>

                    {/* ND */}
                    {
                        dataCustomer.length > 0 &&

                        <>

                        <Input placeholder="Tìm kiếm bằng SĐT"  onKeyDown={handleKeyDown} />
                        {error.length == 0 ? "" : <span className="text-red-500">{error}</span>}

                        

                        <div className="h-90 overflow-y-auto space-y-2">

                            {

                                dataCustomer.map(item =>

                                    <div
                                        key={item.id}
                                        className="p-3 border rounded-xl bg-white hover:bg-accent/50 hover:border-primary/30 cursor-pointer transition-all"
                                        onClick={()=> {
                                            setSelectedCustomer(item)
                                            setOpen(false)
                                            
                                        }}
                                    >
                                        {/* Tên khách hàng */}
                                        <p className="font-semibold text-sm mb-2">
                                            {item.fullName}
                                        </p>

                                        {/* Số điện thoại */}
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                                            <Phone className="size-4" />
                                            <span>{item.phone}</span>
                                        </div>

                                        {/* Điểm */}
                                        <div className="flex items-center gap-2 text-sm">
                                            <Star className="size-4 fill-yellow-400 text-yellow-400" />
                                            <span className="font-medium">
                                                {item.points.toLocaleString()} điểm
                                            </span>
                                        </div>
                                    </div>


                                )
                            }
                        </div>



                        </>

                        

                    }

                    <DialogFooter>
                        <Button onClick={() => setOpen(false)}>
                            Đóng
                        </Button>
                    </DialogFooter>
                </DialogContent>

            </Dialog>

        </>
    )
}

export default CustomerSelectionDialog