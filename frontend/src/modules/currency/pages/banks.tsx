import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import type { AxiosError } from "axios";
import { Plus } from "lucide-react";
import { useOutletContext } from 'react-router';
import type { UseQueryResult } from "@tanstack/react-query";
import type { userdata } from "../../../types/interfacesUser";
import type { BankItem, BankPayload, BankUpdate } from "../types/banks";
import type { ApiErrorBody } from "../../../types/errorBody";
import { GetBanks, PostBank, PatchBank, DeleteBank } from "../services/servicesBanks";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import FormBank from "../components/formBank";
import DeleteCard from "../components/deleteCard";
import ListBanks from "../components/listBanks";

export default function BanksPage() {
  const client = useQueryClient();
  const [formOpen, setFormOpen] = useState(false);
  const [error, setError] = useState<string>()
  const [message, setMessage] = useState<string>()
  const [editing, setEditing] = useState<BankItem | null>(null);
  const [deleting, setDeleting] = useState<BankItem | null>(null);
  const [nombre, setNombre] = useState("");
  const [codigo, setCodigo] = useState("");
  const bankData = useQuery({queryKey:["banks"], queryFn: GetBanks});
  const crearBank = useMutation({ mutationFn: PostBank});
  const updateBank = useMutation({ mutationFn: PatchBank});
  const deleteBank = useMutation({ mutationFn: DeleteBank});
  const size = bankData.data?.length ?? 0;
  const userData = useOutletContext<UseQueryResult<userdata, Error>>();
  const isAble = (userData.data?.rol ?? 'Trabajador') != "Trabajador";

  const timeoutNotification = setTimeout(() => {
    setMessage("");
  }, 25000)
  
  useEffect(() => {
    if (message == "") return;
    const id = timeoutNotification;
    clearTimeout(id);
  }, [message])

  const openCreate = () => {
    setEditing(null);
    setNombre("");
    setCodigo("");
    setFormOpen(true);
  };

  const openEdit = (bank: BankItem) => {
    setEditing(bank);
    setNombre(bank.nombre);
    setCodigo(bank.codigo_banco ?? "");
    setFormOpen(true);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    
    if(nombre == ""){
      setError("Llena todo los campos");
      return;
    }

    const createPayload: BankPayload = {nombre: nombre, codigo_banco: codigo};

    try{
      if(editing != null){
        const payload: BankUpdate = {id: editing.id, payload: createPayload};
        await updateBank.mutateAsync(payload);
        setEditing(null);
        setMessage(`Banco: ${createPayload.nombre} fue actualizado.`);
      } else{
        await crearBank.mutateAsync(createPayload);
        setMessage(`Banco: ${createPayload.nombre} fue creado exitosamente.`);
      }
      await client.invalidateQueries({queryKey:['banks']})
      setFormOpen(false);
    }catch(error: any){
      const axiosError = error as AxiosError<ApiErrorBody>;
      const message = axiosError.response?.data?.detail ?? axiosError.response?.data?.message ?? "Ocurrio un error.";
      setError(message);
      setFormOpen(false);
    }
  };

  const handleDelete = async () => {
    if(deleting == null){
      setError("No hay un banco al cual eliminar")
      return
    }

    try{
      await deleteBank.mutateAsync(deleting?.id);
      await client.invalidateQueries({queryKey:['banks']});
      setMessage(`Banco: ${deleting.nombre} fue eliminado del sistema.`);
    }catch(error: any){
      const axiosError = error as AxiosError<ApiErrorBody>;
      const message = axiosError.response?.data?.detail ?? axiosError.response?.data?.message ?? "Ocurrio un error.";
      setError(message);
    }
    setDeleting(null)
  };

  return (
    <div className="p-6 bg-[#F7F6F3] min-h-screen text-gray-800">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Bancos</h1>
            <p className="text-sm text-gray-500 mt-1">
              Bancos disponibles para registrar pagos móviles.
            </p>
          </div>

          {isAble && 
            <button type="button" onClick={openCreate} className="cursor-pointer inline-flex items-center justify-center gap-2 self-start md:self-auto bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-colors">
              <Plus aria-hidden="true" className="w-4 h-4" />
              Nuevo banco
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

        <ListBanks bankData={bankData} openEdit={openEdit} setDeleting={setDeleting} size={size} isAble={isAble} />
      </div>

      {formOpen ? (
        <FormBank editing={editing} nombre={nombre} codigo={codigo} setNombre={setNombre} setCodigo={setCodigo} onClose={() => setFormOpen(false)} onSubmit={handleSubmit} mutationCreate={crearBank} mutationUpdate={updateBank} />
      ) : null}

      {deleting ? (
        <DeleteCard movile={null} bank={deleting}  onCancel={() => setDeleting(null)} onConfirm={() => handleDelete()} isPending={deleteBank.isPending} />
        
      ) : null}
    </div>
  );
}
