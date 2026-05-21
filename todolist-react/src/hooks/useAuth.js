import { useState } from "react";

export function useAuth (){
    const [usuario, setUsuario] = useState(() =>{
        try{
             return JSON.perse(localStorage.getItem("usuario"));

        }catch{
            return null;

        }
             

    });

    function login(date){
        //salva o token e os dados do usuario no localstrorage
        localStorage.setItem("token", data.token);
        localStorage.setItem("usuario", JSON.stringify(data.usuario))
        setUsuario(data.usuario);
    }

    function logout(date){
        //salva o token e os dados do usuario no localstrorage
        localStorage.removeItem("token");
        localStorage.removeItem("usuario");
        setUsuario(null);
    }

    return { usuario, login, logout }
}