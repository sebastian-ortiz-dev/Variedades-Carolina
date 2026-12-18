import { createBrowserRouter, redirect} from "react-router";
import { authMiddleware } from "../middleware/authVerification";
import { tokenValidation } from "../middleware/validationToken";
import NavbarNavegation from "../layouts/mainLayout"
import Login from "../modules/auth/pages/LoginPage";
import dashboard from "../pages/dashboard";
import inventory from "../modules/inventory/pages/listInvetory"
import editProductPage from "../modules/inventory/pages/editProduct";
import categoriesAndMeasuresPage from "../modules/inventory/pages/categoriesMeasurementUnits";
import historialMovimientosView from "../modules/inventory/pages/historialMoviments";
import MovementsPage from "../modules/inventory/pages/movements";
import RatesPage from "../modules/currency/pages/rates";
import BanksPage from "../modules/currency/pages/banks";
import MobilePaymentsPage from "../modules/currency/pages/mobilePayments";
import OperatorTariffsPage from "../modules/currency/pages/operatorTariffs";
import NotFound from "../pages/notFound";

export const router = createBrowserRouter([
    {
        path: "/",
        middleware: [authMiddleware, tokenValidation],
        element: <NavbarNavegation />,
        children:[
            { index: true, loader: () => redirect("/dashboard")},
            { path: "*", element: <NotFound />},
            { path:"dashboard", Component: dashboard },
            { 
                path:"inventory", 
                children:[
                    { index: true, path:"list", Component: inventory},
                    { path: "edit/:id", Component: editProductPage, 
                    loader: async({params}) => {
                        const { id } = params;

                        if(!id){
                            return redirect("/inventory/list");
                        }
                        return {id};
                    }},
                    { path: "categories-measurement", Component: categoriesAndMeasuresPage},
                    { path: "historial", Component: historialMovimientosView},
                    { path: "moviments", Component: MovementsPage}
                ] 
            },
            {
                path:"currency",
                children:[
                    {index: true, path:"rates", Component: RatesPage},
                    { path: "banks", Component: BanksPage },
                    { path: "mobile-payments", Component: MobilePaymentsPage },
                    { path: "operator-tariffs", Component: OperatorTariffsPage },
                ]
            },
        ]
    },
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "*",
        element: <NotFound />
    },
]);