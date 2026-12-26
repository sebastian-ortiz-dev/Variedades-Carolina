import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import type { AxiosError } from "axios";
import { Plus } from "lucide-react";
import { useOutletContext } from 'react-router';
import type { UseQueryResult } from "@tanstack/react-query";
import type { userdata } from "../../../types/interfacesUser";
import type { OperatorTariffItem, OperatorTariffPayload, OperatorTariffUpdatePayload } from "../types/operatorTariffs";
import type { ApiErrorBody } from "../../../types/errorBody";
import { GetOperatorTariffs, PostOperatorTariff, PatchOperatorTariff, DeleteOperatorTariff } from "../services/servicesOperatorTariffs";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import FormOperatorTariff from "../components/formOperatorTariff";
import DeleteCard from "../components/deleteCard";
import ListOperatorTariffs from "../components/listOperatorTariffs";

export default function OperatorTariffsPage() {
  const client = useQueryClient();
  const [formOpen, setFormOpen] = useState<boolean>(false);
  const [error, setError] = useState<string>();
  const [message, setMessage] = useState<string>();
  const [editing, setEditing] = useState<OperatorTariffItem | null>(null);
  const [deleting, setDeleting] = useState<OperatorTariffItem | null>(null);
  const [operadora, setOperadora] = useState("");
  const [tarifas, setTarifas] = useState("");
  const tariffData = useQuery({queryKey:["operator-tariffs"], queryFn: GetOperatorTariffs});
  const crearTariff = useMutation({ mutationFn: PostOperatorTariff});
  const updateTariff = useMutation({ mutationFn: PatchOperatorTariff});
  const deleteTariff = useMutation({ mutationFn: DeleteOperatorTariff});
  const size = tariffData.data?.length ?? 0;
  const userData = useOutletContext<UseQueryResult<userdata, Error>>();
  const isAble = (userData.data?.rol ?? 'Trabajador') != "Trabajador";

  useEffect(() => {
    if (message == "") return;
    const timeout = setTimeout(() => setMessage(""), 25000);
    return () => clearTimeout(timeout);
  }, [message]);

  const openCreate = () => {
    setEditing(null);
    setOperadora("");
    setTarifas("");
    setFormOpen(true);
  };

  const openEdit = (tariff: OperatorTariffItem) => {
    setEditing(tariff);
    setOperadora(tariff.operadora);
    setTarifas(JSON.stringify(tariff.tarifas, null, 2));
    setFormOpen(true);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (operadora.trim() == "") {
      setError("Llena todos los campos.");
      return;
    }

    let parsedTarifas: unknown;
    try {
      parsedTarifas = JSON.parse(tarifas);
    } catch {
      setError("Las tarifas no son un JSON válido.");
      return;
    }

    if (parsedTarifas === null) {
      setError("Las tarifas no son un JSON válido.");
      return;
    }

    try {
      if (editing != null) {
        const payload: OperatorTariffUpdatePayload = {id: editing.id, operadora: operadora, tarifas: parsedTarifas};
        await updateTariff.mutateAsync(payload);
        setEditing(null);
        setMessage(`Operadora: ${payload.operadora} fue actualizada.`);
      } else {
        const createPayload: OperatorTariffPayload = {operadora: operadora, tarifas: parsedTarifas};
        await crearTariff.mutateAsync(createPayload);
        setMessage(`Operadora: ${createPayload.operadora} fue creada exitosamente.`);
      }
      await client.invalidateQueries({queryKey:['operator-tariffs']});
      setFormOpen(false);
    } catch (error: any) {
      const axiosError = error as AxiosError<ApiErrorBody>;
      const message = axiosError.response?.data?.detail ?? axiosError.response?.data?.message ?? "Ocurrio un error.";
      setError(message);
      setFormOpen(false);
    }
  };

  const handleDelete = async () => {
    if (deleting == null) {
      setError("No hay una operadora a la cual eliminar");
      return;
    }

    try {
      await deleteTariff.mutateAsync(deleting.id);
      await client.invalidateQueries({queryKey:['operator-tariffs']});
      setMessage(`Operadora: ${deleting.operadora} fue eliminada del sistema.`);
    } catch (error: any) {
      const axiosError = error as AxiosError<ApiErrorBody>;
      const message = axiosError.response?.data?.detail ?? axiosError.response?.data?.message ?? "Ocurrio un error.";
      setError(message);
    }
    setDeleting(null);
  };

  return (
    <div className="p-6 bg-[#F7F6F3] min-h-screen text-gray-800">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Tarifas de operadoras</h1>
            <p className="text-sm text-gray-500 mt-1">
              Operadoras y tarifas vigentes para los pagos móviles.
            </p>
          </div>

          {isAble && 
            <button type="button" onClick={openCreate} className="cursor-pointer inline-flex items-center justify-center gap-2 self-start md:self-auto bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-colors">
              <Plus aria-hidden="true" className="w-4 h-4" />
              Nueva operadora
            </button>
          }
        </div>

        {message ? (
          <div role="status" className="bg-green-50 p-4 rounded-2xl border border-green-200 shadow-sm">
            <p className="text-sm text-green-700 font-semibold"><span className="ml-0.5">{message}</span></p>
          </div>
        ) : null}

        {error ? (
          <div role="alert" className="bg-red-50 p-4 rounded-2xl border border-red-200 shadow-sm">
            <p className="text-sm text-red-700 font-semibold">Error: <span className="ml-0.5">{error}</span></p>
          </div>
        ) : null}

        <ListOperatorTariffs tariffData={tariffData} openEdit={openEdit} setDeleting={setDeleting} size={size} isAble={isAble} />
      </div>

      {formOpen ? (
        <FormOperatorTariff editing={editing} operadora={operadora} tarifas={tarifas} setOperadora={setOperadora} setTarifas={setTarifas} onClose={() => setFormOpen(false)} onSubmit={handleSubmit} mutationCreate={crearTariff} mutationUpdate={updateTariff} />
      ) : null}

      {deleting ? (
        <DeleteCard movile={null} bank={null} tariff={deleting} onCancel={() => setDeleting(null)} onConfirm={() => handleDelete()} isPending={deleteTariff.isPending} />
      ) : null}
    </div>
  );
}
