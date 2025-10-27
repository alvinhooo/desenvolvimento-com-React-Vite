import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { useState, type ReactElement } from "react";


export default function Singnin(){

    const {signin} = useAuth();
    const navigate = useNavigate();


    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [error, setError] = useState('')


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
        const {name, value} = e.target
        if (name === 'email') setEmail(value)
        if (name === 'password') setSenha(value)
    }


    const handleLogin = (e: React.FormEvent)=>{
        e.preventDefault()
        if(!email || !senha){
            setError('Preencha todos os campos!')
            return
        }
        const res = signin(email, senha)
        if(res){
            setError(res)
            setEmail('')
            setSenha('')
            return
        }
    }

    return(
        <div className="min-h-screen flex">
            <div className="bg-indigo-500 w-2/4 flex flex-col justify-center items-center">
                <img className="w-36" src="vite.svg" alt="logo vite" />
                <p className="m-2 text-3x1 text-white">Venha codar com React + Vite</p>
            </div>
            <div>
                <form>
                    <input type="text" />
                </form>
            </div>
        </div>
    )
}