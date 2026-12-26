import { Search, TriangleAlert, ArrowLeft } from "lucide-react"
import { useState } from "react";
import type { ListCategories } from "../types/categories";
import type { ListParameters } from "../types/inventoryInterfaces";
import type { GetInventoryCatalog } from "../types/inventoryInterfaces";

interface propsHeaderListInventory{
    lowStock: boolean;
    setLowStock: React.Dispatch<React.SetStateAction<boolean>>;
    categories: ListCategories[] | undefined;
    setListProducts: React.Dispatch<React.SetStateAction<GetInventoryCatalog[]>>;
    payload: ListParameters;
    changePayload: (field: keyof ListParameters, value: string | boolean) => void;
}

function HeaderListInventory({lowStock, setLowStock, categories, setListProducts, payload, changePayload}: propsHeaderListInventory){
    const [categorie, setCategorie] = useState(false)
    const [q, setQ] = useState("");

    const ChangeSearch = (q: string) => {
        setListProducts([]);
        changePayload("q", q);
        changePayload("cursor", "");
    }

    const ChangeCategorie = (selectCategorie: string) => {
        if(selectCategorie != payload.categoria){
            setListProducts([]);
            changePayload("categoria", selectCategorie);
            changePayload("cursor", "");
        }
    }

    const ChangeLowStock = () => {
        setListProducts([]);
        setLowStock(!lowStock);
        changePayload("lowStock", !lowStock);
        changePayload("cursor", "");
    }
    
    return(
        <>
            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
                
                <div className="relative w-full md:w-80">
                    <button type="button" onClick={() => ChangeSearch(q)} aria-label="Buscar productos" className="cursor-pointer absolute inset-y-0 left-0 flex items-center pl-2 text-gray-400 hover:text-gray-700 hover:duration-500">
                        <Search aria-hidden="true" className="size-5.5" />
                    </button>
                    <input id="q" type="search" aria-label="Buscar por nombre o código" placeholder="Buscar por nombre o código..." onChange={(e) => setQ(e.target.value)} className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:border-amber-500 transition-all" />
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                    <button type="button" onClick={() => setCategorie(!categorie)} aria-expanded={categorie} aria-controls="category-options" className="cursor-pointer inline-flex items-center-safe py-2 px-3 text-sm bg-gray-50 border border-gray-200 rounded-xl font-medium text-gray-700 focus:outline-none hover:bg-gray-100">
                        <span>Categorías</span>
                        <ArrowLeft aria-hidden="true" className={"size-4.5 ml-1 mt-0.5 " + (categorie ? "-rotate-90 duration-250" : "-rotate-0 duration-250")}/>
                    </button>
                    <div id="category-options" className={"absolute z-20 rounded-md w-50 bg-white max-h-45 mt-54.5 mr-32 overflow-y-auto " + (categorie ? "block" : "hidden")}>
                        <button type="button" onClick={() => ChangeCategorie("")} className="cursor-pointer w-full text-left px-2 py-1 hover:bg-gray-100 hover:duration-350">Todos los productos</button>
                        {categories?.map((categorie: ListCategories) => (
                            <button type="button" key={categorie.id} onClick={() => ChangeCategorie(categorie.id)} className="cursor-pointer w-full text-left px-2 py-1 hover:bg-gray-100 hover:duration-350">{categorie.nombre}</button>
                        ))}
                    </div>

                    <button type="button" onClick={() => ChangeLowStock()} aria-pressed={lowStock} className={"cursor-pointer px-3 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-all " + (lowStock ? "bg-yellow-100 border-yellow-300 text-black hover:bg-yellow-200" : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100")}>
                        <TriangleAlert aria-hidden="true" className={"" + (lowStock ? "text-red-500" : "text-yellow-500")}/>
                        <span>Stock Bajo</span>
                    </button>
                </div>
            </div>
        </>
    )
}

export default HeaderListInventory;
