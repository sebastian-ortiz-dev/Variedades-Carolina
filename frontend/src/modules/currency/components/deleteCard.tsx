import { LoaderCircle } from "lucide-react";
import type { MobilePaymentItem } from "../types/mobilePayments";
import type { BankItem } from "../types/banks";

interface PropsDeactivateMobilePayment {
    movile: MobilePaymentItem | null;
    bank:  BankItem | null;
    onCancel: () => void;
    onConfirm: () => void;
    isPending?: boolean;
}

function DeleteCard({movile, bank, onCancel, onConfirm, isPending }: PropsDeactivateMobilePayment){
    return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl border border-gray-100 shadow-xl p-6">
        {movile != null ? (<>
            <h2 className="text-lg font-bold text-gray-900">Desactivar pago móvil</h2>
            <p className="text-sm text-gray-500 mt-2">
            ¿Seguro que quieres desactivar el pago móvil{" "}
            <span className="font-semibold text-gray-800">{movile?.telefono}</span>{" "}
            de <span className="font-semibold text-gray-800">{movile?.nombre_banco}</span>?
            </p>
        </>) : (<>
            <h2 className="text-lg font-bold text-gray-900">Eliminar banco</h2>
            <p className="text-sm text-gray-500 mt-2">
            ¿Seguro que quieres eliminar{" "}
            <span className="font-semibold text-gray-800">
                {bank?.nombre}
            </span>
            ?
            </p>
        </>)}

        <div className="mt-6 flex items-center justify-end gap-2">
          <button type="button" onClick={onCancel} className="cursor-pointer rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
            Cancelar
          </button>

          <button type="button" onClick={onConfirm} disabled={isPending} className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 transition-colors disabled:opacity-60">
            {isPending ? <LoaderCircle className="w-4 h-4 animate-spin" /> : null}
            {isPending ? "Eliminando..." : "Eliminar"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteCard;