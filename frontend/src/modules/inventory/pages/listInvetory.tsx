import { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query"
import type { ListParameters, GetInventoryCatalog }  from "../types/inventoryInterfaces";
import { GetCategories } from "../services/categories";
import HeaderListInventory from "../components/headerListInventory";
import ListProducts from "../components/listProducts";

function inventory(){
    const location = useLocation();
    const navigate = useNavigate();
    const [message, setMessage] = useState(location.state?.message ?? "");
    const [lowStock, setLowStock] = useState(false)
    const [listProducts, setListProducts] = useState<GetInventoryCatalog[]>([]);
    const [payload, setPayload] = useState<ListParameters>({q: "", cursor: "", limit: 16, categoria: "", lowStock: lowStock});
    const listCategories = useQuery({ queryKey: ['categoriesList'], queryFn: GetCategories});
    const categories = listCategories.data;

    const timeoutNotification = setTimeout(() => {
        setMessage("");
    }, 25000)

    useEffect(() => {
        if (message == "") return;
        const id = timeoutNotification;
        clearTimeout(id);
        setListProducts([]);
        navigate(location.pathname, {replace: true, state: null});
    }, [])

    const changePayload = (field: keyof ListParameters, value: string | boolean) => {
        setPayload((prev) => ({ ...prev, [field]: value }));
    };

    return(
        <>
        <title>Inventario</title>
        <div className="space-y-6">
            <HeaderListInventory lowStock={lowStock} setLowStock={setLowStock} categories={categories} setListProducts={setListProducts} payload={payload} changePayload={changePayload} />
            {message && 
                <div role="status" className="bg-green-50 p-4 rounded-2xl border border-green-200 shadow-md flex flex-col md:flex-row items-center mb-5">
                    <p className="text-md text-green-700 font-semibold flex">{message}</p>
                </div>
            }

            <ListProducts listProducts={listProducts} setListProducts={setListProducts} payload={payload} changePayload={changePayload} />
        </div>
        </>
    )
}

export default inventory;