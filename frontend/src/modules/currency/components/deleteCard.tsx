import { LoaderCircle } from "lucide-react";
import type { MobilePaymentItem } from "../types/mobilePayments";
import type { BankItem } from "../types/banks";
import type { OperatorTariffItem } from "../types/operatorTariffs";

interface PropsDeleteCard {
    movile: MobilePaymentItem | null;
    bank:  BankItem | null;
    tariff?: OperatorTariffItem | null;
    onCancel: () => void;
    onConfirm: () => void;
    isPending?: boolean;
}

function DeleteCard({movile, bank, tariff = null, onCancel, onConfirm, isPending }: PropsDeleteCard){
    return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div role="dialog" aria-modal="true" aria-labelledby="delete-dialog-title" className="w-full max-w-sm bg-white rounded-2xl border border-gray-100 shadow-xl p-6">
        {movile != null ? (<>
            <h2 id="delete-dialog-title" className="text-lg font-bold text-gray-900">Desactivar pago móvil</h2>
            <p className="text-sm text-gray-500 mt-2">
            ¿Seguro que quieres desactivar el pago móvil{" "}
            <span className="font-semibold text-gray-800">{movile?.telefono}</span>{" "}
            de <span className="font-semibold text-gray-800">{movile?.nombre_banco}</span>?
            </p>
        </>) : bank != null ? (<>
            <h2 id="delete-dialog-title" className="text-lg font-bold text-gray-900">Eliminar banco</h2>
            <p className="text-sm text-gray-500 mt-2">
            ¿Seguro que quieres eliminar{" "}
            <span className="font-semibold text-gray-800">
                {bank?.nombre}
            </span>
            ?
            </p>
        </>) : tariff != null ? (<>
            <h2 id="delete-dialog-title" className="text-lg font-bold text-gray-900">Eliminar operadora</h2>
            <p className="text-sm text-gray-500 mt-2">
            ¿Seguro que quieres eliminar{" "}
            <span className="font-semibold text-gray-800">
                {tariff?.operadora}
            </span>{" "}
            y sus tarifas?
            </p>
        </>) : null}

        <div className="mt-6 flex items-center justify-end gap-2">
          <button type="button" onClick={onCancel} className="cursor-pointer rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
            Cancelar
          </button>

          <button type="button" onClick={onConfirm} disabled={isPending} className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 transition-colors disabled:opacity-60">
            {isPending ? <LoaderCircle aria-hidden="true" className="w-4 h-4 animate-spin" /> : null}
            {isPending ? "Eliminando..." : "Eliminar"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteCard;
