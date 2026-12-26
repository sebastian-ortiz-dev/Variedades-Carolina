import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useMutation } from '@tanstack/react-query';
import { RectangleEllipsis, UserRound, EyeClosed, Eye } from 'lucide-react';
import { PostUserByEmail } from '../services/userServices';
import type { AxiosError } from 'axios';
import type { ApiErrorBody } from '../../../types/errorBody';
import { type UserDataEntry } from '../types/interfaces';
import { ButtonForm } from './button';

export function FormLogin(){
    const loginMutation = useMutation({ mutationFn: PostUserByEmail });
    const navigate = useNavigate();
    const [type, setType] = useState("password");
    const [show, setShow] = useState(false);
    const [error, setError] = useState<string | null>(null);

    function changeInputType(){
        if(type == 'password'){
          setType("text");
          setShow(true);
        }else{
          setType("password");
          setShow(false);
        }
    }

    const validate = async(e: React.SubmitEvent) => {
      e.preventDefault();
      const form = e.target;
      const formData = new FormData(form);
      const email = formData.get("correo");
      const password = formData.get("password");

      if(email == "" || password == ""){
        setError("Complete todos los campos.")
        return;
      }

      const payload: UserDataEntry = {Email: email as string, Password: password as string};
      
      try{
        setError(null)
        const data = await loginMutation.mutateAsync(payload);
        localStorage.setItem("token", data.token); 
        localStorage.setItem("expireIn", data.expireIn.toString());
        navigate("/dashboard");
      } catch(error: any){
        const axiosError = error as AxiosError<ApiErrorBody>;
        const message = axiosError.response?.data?.detail ?? axiosError.response?.data?.message ?? "Credenciales erroneas.";
        setError(message);
      }
      
    }
    
    return(
        <>
        <form onSubmit={validate} method='POST' className='bg-white my-8 p-6 text-stone-800 w-[85%] lg:w-full max-w-md space-y-4 m-auto rounded-md shadow-sm hover:shadow-md' >
          <h2 className='text-xl text-center font-bold'>Acceso al Sistema</h2>
          <p className='text-center text-gray-600'>Ingresa tus credenciales para iniciar sessión</p>
          <div className='text-black'>
            <label htmlFor='correo'>Correo Electrónico: </label> <br/>
            <UserRound aria-hidden="true" className='absolute text-gray-400 mt-2 ml-1'/>
            <input type='email' id='correo' name='correo' autoComplete='email' className='w-full h-10 bg-gray-50 border border-gray-200 rounded-md px-8 focus:bg-white focus:outline-amber-200' placeholder='Correo Electronico' required/>
          </div>

          <div className='text-black'>
              <label htmlFor='password'>Contraseña: </label> <br/>
              <RectangleEllipsis aria-hidden="true" className='absolute text-gray-400 mt-2 ml-1'/>
              {show ? 
                <button type='button' onClick={changeInputType} aria-label='Ocultar contraseña' aria-pressed={show} className='absolute cursor-pointer text-gray-400 mt-2 ml-52 md:ml-90 lg:ml-90'>
                  <Eye aria-hidden="true" />
                </button> 
                : 
                <button type='button' onClick={changeInputType} aria-label='Mostrar contraseña' aria-pressed={show} className='absolute cursor-pointer text-gray-400 mt-2 ml-58 md:ml-90 lg:ml-90'>
                  <EyeClosed aria-hidden="true" />
                </button>
              }
              <input type={type} id='password' name='password' autoComplete='current-password' className='w-full h-10 bg-gray-50 border border-gray-200 rounded-md px-8 focus:bg-white focus:outline-amber-200' placeholder='Contraseña' required/>
          </div>
          <ButtonForm isLoading={loginMutation.isPending} />
          {error && 
            <div role="alert" className="bg-red-50 p-4 rounded-2xl border border-red-200 shadow-md flex flex-col md:flex-row items-center mb-5">
              <p className="text-md text-red-700 font-semibold flex">{error}</p>
            </div>
          }
          <div className='w-full flex p-1 bg-amber-100/95 border border-amber-400 rounded-md'>
            <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" enable-background="new 0 0 24 24" height="24" viewBox="0 0 24 24" width="24"><g><rect fill="none" height="24" width="24"/></g><g><g><path d="M21,12.22C21,6.73,16.74,3,12,3c-4.69,0-9,3.65-9,9.28C2.4,12.62,2,13.26,2,14v2c0,1.1,0.9,2,2,2h1v-6.1 c0-3.87,3.13-7,7-7s7,3.13,7,7V19h-8v2h8c1.1,0,2-0.9,2-2v-1.22c0.59-0.31,1-0.92,1-1.64v-2.3C22,13.14,21.59,12.53,21,12.22z"/><circle cx="9" cy="13" r="1"/><circle cx="15" cy="13" r="1"/><path d="M18,11.03C17.52,8.18,15.04,6,12.05,6c-3.03,0-6.29,2.51-6.03,6.45c2.47-1.01,4.33-3.21,4.86-5.89 C12.19,9.19,14.88,11,18,11.03z"/></g></g></svg>
            <p>
              <strong>¿Olvidaste tu contraseña?</strong> Solicita autorización al dueño.
            </p>
          </div>
        </form>
        </>
    )
}
