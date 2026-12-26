import { Link } from "react-router";
import { ArrowLeft, SearchX } from "lucide-react";

function NotFound(){
    return(
        <>
            <title>404 · Página no encontrada</title>
            <section aria-labelledby="not-found-title" className="flex items-center justify-center px-4 py-12 md:py-20">
                <div className="w-full max-w-lg bg-white rounded-2xl border border-gray-100 shadow-sm p-8 md:p-10 text-center">
                    <div aria-hidden="true" className="mx-auto w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                        <SearchX className="size-8" />
                    </div>

                    <span className="block mt-5 text-[11px] uppercase font-semibold tracking-wider text-gray-400">
                        Error 404
                    </span>
                    <h1 id="not-found-title" className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-1">
                        Página no encontrada
                    </h1>
                    <p className="text-sm text-gray-500 mt-2">
                        La vista no existe o la URL está mal escrita.
                    </p>

                    <Link to="/dashboard" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors">
                        <ArrowLeft aria-hidden="true" className="w-4 h-4" />
                        Volver al panel
                    </Link>
                </div>
            </section>
        </>
    )
}

export default NotFound;
