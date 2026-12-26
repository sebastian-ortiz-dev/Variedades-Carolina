import { X, LayoutDashboard, Package, ReceiptText, UserRoundMinusIcon, Coins, Cog, ArrowLeft, LogOut, TriangleAlert } from 'lucide-react';
import React, { useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Link, useNavigate } from "react-router";
import { LogOutSession } from "../services/logout";
import type { UseQueryResult } from '@tanstack/react-query';
import type { userdata } from '../types/interfacesUser';
import { GetCountInventory } from '../services/inventory';

interface propHidden{
    hidden: boolean;
    setHidden: React.Dispatch<React.SetStateAction<boolean>>;
    userData: UseQueryResult<userdata, Error>;
}

function NavBarComponent({ hidden, setHidden, userData }: propHidden){
    const logoutMutation = useMutation({mutationFn: LogOutSession})
    const [inventory, setInventory] = useState<boolean>(false);
    const [currency, setCurrency] = useState<boolean>(false);
    const navigate = useNavigate();
    const countData = useQuery({queryKey: ['count'], queryFn: () => GetCountInventory()})
    const count = countData.data?.alert ?? 0;
    const user = userData.data
    const rolUser = userData.data?.rol ?? 'Trabajador'

    const clearSession = async() => {
        const data = await logoutMutation.mutateAsync();
        data.message
        localStorage.clear();
        navigate("/login"); 
    }

    return(
        <>
            <nav id="main-navigation" aria-label="Navegación principal" className={'fixed h-full w-90 z-40 bg-white shadow-md ' + (hidden ? "block" : "hidden" )}>
                <div className='w-full items-center-safe border-b-2 border-slate-300'>
                    <button type="button" onClick={() => setHidden(!hidden)} aria-label="Cerrar menú" className='absolute ml-80 mt-2 md:hidden lg:hidden cursor-pointer'>
                        <X aria-hidden="true" />
                    </button>
                    { userData.isError ? (
                        <div className='bg-red-300 border border-red-600 ml-10 mt-2' role="alert">
                            <p className='text-center'>Error al cargar los datos de sesion</p> 
                        </div>
                        ) : 
                        userData.isLoading ? (
                            <>
                                <div className='ml-36 mt-2 animate-spin text-amber-200' aria-hidden="true"></div>
                                <p className='text-center'>Cargando datos...</p>
                            </>
                        )
                        :
                        (
                            <>
                                <div className='ml-36 mt-2'>
                                    <img src={ user?.imagen != "usuario_defecto.jpg" ? import.meta.env.VITE_IMAGES + "/users/" + user?.imagen : import.meta.env.VITE_IMAGES + "/" + user?.imagen} alt={`Foto de ${user?.name ?? 'usuario'}`} className='w-19 h-19 border border-amber-200 rounded-[50%] text-[12px]'/>
                                </div>
                                <p className='text-center'>{user?.name ?? 'usuario'}</p>
                                <p className='text-center mb-2'>{user?.rol ?? 'Trabajador'}</p>
                            </>
                        )
                    }
                </div>
                <ul>
                    <li>
                        <Link to="/dashboard" className='block cursor-pointer w-full h-15 items-center-safe boder-t-2 border-slate-500 duration-200 hover:duration-250 hover:bg-amber-300 hover:text-white hover:pl-2'>
                            <span className='inline-flex pt-4.5'>
                                <span className='mr-5 ml-2'>Vista General</span>
                                <LayoutDashboard aria-hidden="true" />
                            </span>
                        </Link>
                    </li>
                    <li>
                        <button type="button" onClick={() => setInventory(!inventory)} aria-expanded={inventory} aria-controls="inventory-menu" className='block text-left cursor-pointer w-full h-15 items-center-safe boder-t-2 border-slate-500 duration-250 hover:duration-200 hover:bg-amber-300 hover:text-white hover:pl-2'>
                            <span className='inline-flex pt-4.5'>
                                <span className='mr-5 ml-2'>Inventario</span>
                                <Package aria-hidden="true" className='mr-2' />
                                <ArrowLeft aria-hidden="true" className={(inventory ? "-rotate-90 duration-250 ml-45" : "-rotate-0 duration-250 ml-45")} />
                            </span>
                        </button>
                        <ul id="inventory-menu" className={inventory ? "block" : "hidden"}>
                            <li>
                                <Link to="/inventory/list" className='flex justify-between h-10 cursor-pointer pt-2 duration-200 hover:duration-250 hover:bg-amber-300 hover:text-white hover:pl-6'>
                                    <span className='ml-4'>Listado de productos</span>
                                    <TriangleAlert aria-hidden="true" className={`mr-4 ` + (count > 5 ? 'text-red-500' : count < 5 && count > 0 ? 'text-yellow-500' : 'hidden')} />
                                </Link>
                            </li>
                            <li>
                                <Link to="/inventory/moviments" className='block h-10 cursor-pointer pt-2 duration-200 hover:duration-250 hover:bg-amber-300 hover:text-white hover:pl-6'>
                                    <span className='ml-4'>Movimientos</span>
                                </Link>
                            </li>
                            <li>
                                <Link to="/inventory/historial" className='block h-10 cursor-pointer pt-2 duration-200 hover:duration-250 hover:bg-amber-300 hover:text-white hover:pl-6'>
                                    <span className='ml-4'>Historial de movimientos</span>
                                </Link>
                            </li>
                            <li>
                                <Link to="/inventory/categories-measurement" className='block h-10 cursor-pointer pt-2 duration-200 hover:duration-250 hover:bg-amber-300 hover:text-white hover:pl-6'>
                                    <span className='ml-4'>Categorias y Medidas</span>
                                </Link>
                            </li>
                        </ul>
                    </li>
                    <li>
                        <span className='block cursor-pointer w-full h-15 items-center-safe boder-t-2 border-slate-500 duration-200 hover:duration-250 hover:bg-amber-300 hover:text-white hover:pl-2'>
                            <span className='inline-flex pt-4.5'>
                                <span className='mr-5 ml-2'>Ventas</span>
                                <ReceiptText aria-hidden="true" />
                            </span>
                        </span>
                    </li>
                    <li>
                        <span className='block cursor-pointer w-full h-15 items-center-safe boder-t-2 border-slate-500 duration-200 hover:duration-250 hover:bg-amber-300 hover:text-white hover:pl-2'>
                            <span className='inline-flex pt-4.5'>
                                <span className='mr-5 ml-2'>Deudas</span>
                                <UserRoundMinusIcon aria-hidden="true" />
                            </span>
                        </span>
                    </li>
                    <li>
                        <button type="button" onClick={() => setCurrency(!currency)} aria-expanded={currency} aria-controls="currency-menu" className='block text-left cursor-pointer w-full h-15 items-center-safe boder-t-2 border-slate-500 duration-250 hover:duration-200 hover:bg-amber-300 hover:text-white hover:pl-2'>
                            <span className='inline-flex pt-4.5'>
                                <span className='mr-5 ml-2'>Moneda y Tasas</span>
                                <Coins aria-hidden="true" />
                                <ArrowLeft aria-hidden="true" className={(currency ? "-rotate-90 duration-250 ml-37.5" : "-rotate-0 duration-250 ml-37.5")} />
                            </span>
                        </button>
                        <ul id="currency-menu" className={currency ? "block" : "hidden"}>
                            <li>
                                <Link to="/currency/rates" className='block h-10 cursor-pointer pt-2 duration-200 hover:duration-250 hover:bg-amber-300 hover:text-white hover:pl-6'>
                                    <span className='ml-4'>Tasas</span>
                                </Link>
                            </li>
                            <li>
                                <Link to="/currency/banks" className='block h-10 cursor-pointer pt-2 duration-200 hover:duration-250 hover:bg-amber-300 hover:text-white hover:pl-6'>
                                    <span className='ml-4'>Bancos</span>
                                </Link>
                            </li>
                            <li>
                                <Link to="/currency/mobile-payments" className='block h-10 cursor-pointer pt-2 duration-200 hover:duration-250 hover:bg-amber-300 hover:text-white hover:pl-6'>
                                    <span className='ml-4'>Pago móvil</span>
                                </Link>
                            </li>
                            <li>
                                <Link to="/currency/operator-tariffs" className='block h-10 cursor-pointer pt-2 duration-200 hover:duration-250 hover:bg-amber-300 hover:text-white hover:pl-6'>
                                    <span className='ml-4'>Tarifas de operadoras</span>
                                </Link>
                            </li>
                        </ul>
                    </li>
                    {rolUser.toLowerCase() !== 'trabajador' && (
                        <li>
                            <span className='block cursor-pointer w-full h-15 items-center-safe boder-t-2 border-slate-500 duration-200 hover:duration-250 hover:bg-amber-300 hover:text-white hover:pl-2'>
                                <span className='inline-flex pt-4.5'>
                                    <span className='mr-5 ml-2'>Administración</span>
                                    <Cog aria-hidden="true" />
                                </span>
                            </span>
                        </li>
                    )}
                    <li>
                        <button type="button" onClick={clearSession} className='block text-left cursor-pointer w-full h-15 items-center-safe boder-t-2 border-slate-500 duration-250 hover:bg-red-500 hover:text-white hover:duration-200 hover:pl-2'>
                            <span className='inline-flex pt-4.5'>
                                <span className='mr-5 ml-2'>Cerrar Sesion</span>
                                <LogOut aria-hidden="true" />
                            </span>
                        </button>
                    </li>
                </ul>
            </nav>
        </>
    )
}

export default NavBarComponent;
