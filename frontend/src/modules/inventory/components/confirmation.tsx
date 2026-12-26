import { Info } from "lucide-react"

interface propsConfirmation{
    confirmation: boolean;
    text: string;
    action: () => Promise<void>;
    setConfirmation: React.Dispatch<React.SetStateAction<boolean>>;
    isDelete?: boolean;
}

function Confirmation({confirmation, text, action, setConfirmation, isDelete = false}: propsConfirmation){
    return(
        <>
        {confirmation && (
                <div className="fixed h-screen inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 " >
                    <div role="dialog" aria-modal="true" aria-label="Confirmar acción" className="bg-white rounded-lg shadow-xl max-w-sm w-full p-5 space-y-4 border text-center items-center-safe">
                        <Info aria-hidden="true" className={'w-35 h-35 mx-auto ' + (isDelete ? "text-red-500" : "text-blue-400")}/>
                        <p className='text-slate-900'>{text}</p>
                        <div className='flex justify-center-safe gap-3'> 
                            <button type="button" onClick={action} className={"cursor-pointer ml-2 px-3 py-1.5 hover:duration-500 text-white text-md font-semibold rounded-xl transition-colors " + (isDelete ? "bg-red-600 hover:bg-red-700" : "bg-emerald-600 hover:bg-emerald-700")}>
                                Confirmar 
                            </button>
                            <button type="button" onClick={() => setConfirmation(false)} className="cursor-pointer  px-3 py-1.5 bg-gray-200 hover:bg-gray-300 hover:duration-500 text-gray-700 text-md font-semibold rounded-xl transition-colors">
                                Cancelar
                            </button>
                        </div>
                    </div>
                </div>
        )}
        </>
    )
}

export default Confirmation;