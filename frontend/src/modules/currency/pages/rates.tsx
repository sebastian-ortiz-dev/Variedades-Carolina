import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { RefreshCw } from "lucide-react";
import type { ApiErrorBody } from "../../../types/errorBody";
import { GetLatestRate, PostUpdateRate } from "../services/servicesRates";
import Rate from "../components/rate";
import HistorialRates from "../components/historialRates";

export default function RatesPage() {
  const queryClient = useQueryClient();
  const [error, setError] = useState<string>()
  const [message, setMessage] = useState<string>()
  const rateData = useQuery({queryKey:['latestRate'], queryFn: () => GetLatestRate() })
  const updateRate = useMutation({mutationKey: ['UpdateRate'], mutationFn: PostUpdateRate})
  const latest = rateData.data

  const timeoutNotification = setTimeout(() => {
    setMessage("");
  }, 25000)

  useEffect(() => {
    if (message == "") return;
    const id = timeoutNotification;
    clearTimeout(id);
  }, [message])

  const handleRefresh = async () => {
    try{
      const response = await updateRate.mutateAsync()
      if(response.status == 200) setMessage(response.data.detail);
      else if(response.status == 201){
        setMessage("Balanza creada");
        await queryClient.invalidateQueries({queryKey:['latestRate']})
      }
      else setMessage("Balanza actualizada");
    }catch(error: any){
      const message = error as AxiosError<ApiErrorBody>;
      setError(message.response?.data.detail ?? "No se pudo actualizar el balance")
    }
  };

  return (
    <div className="p-6 bg-[#F7F6F3] min-h-screen text-gray-800">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Tasas de cambio</h1>
            <p className="text-sm text-gray-500 mt-1">
              Tasa oficial del dólar e histórico de actualizaciones.
            </p>
          </div>

          <button type="button" onClick={handleRefresh} className="cursor-pointer inline-flex items-center justify-center gap-2 self-start md:self-auto bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-colors">
            <RefreshCw aria-hidden="true" className={"w-4 h-4 " + (updateRate.isPending && "animate-spin")} />
            {updateRate.isPending ? "Actualizando tasa" : "Actualizar tasa"}
          </button>
        </div>

        {error ? (
          <div role="alert" className="bg-red-50 p-4 rounded-2xl border border-red-200 shadow-sm">
            <p className="text-sm text-red-700 font-semibold">Error: <span className="ml-0.5">{error}</span></p>
          </div>
        ) : null}

        {message ? (
          <div role="status" className="bg-green-50 p-4 rounded-2xl border border-green-200 shadow-sm">
            <p className="text-sm text-green-700 font-semibold"><span className="ml-0.5">{message}</span></p>
          </div>
        ) : null}

        <Rate rateData={rateData} latest={latest}/>

        <HistorialRates latest={latest} />
      </div>
    </div>
  );
}
