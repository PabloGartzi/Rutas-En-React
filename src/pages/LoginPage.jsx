import { Link, useNavigate } from 'react-router';
import React, { useContext } from 'react'
import { UserContext } from '../context/UserContext'
import {useFetch} from "../hooks/useFetch"
import { jwtDecode } from "jwt-decode";
import { useCookies } from 'react-cookie';

export const LoginPage = () => {
    const navigate = useNavigate();
    const { mensaje, user, setUser } = useContext(UserContext)
    const [cookies, setCookie] = useCookies(['token', 'rol']);
    const handleSubmit = async (ev) => {
        ev.preventDefault()
        const email = ev.target.elements.email.value
        const password = ev.target.elements.password.value
        console.log("<================================>",email,password)
        
        const url = 'http://localhost:4001/login'
        const options = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, contrasenia: password })
        }
        try {
            const res = await fetch(url, options);
            if (!res.ok) throw new Error("Error en la petición");
            const data = await res.json();

            const token = data.token;
            //localStorage.setItem('token', token);

            const decoded = jwtDecode(token);
            console.log(decoded, "=============decoded=============")
            const rol = decoded.rol;

            setCookie('token', token, {
                path: '/',
                maxAge: 60 * 60 * 24, // 1 día
                sameSite: 'strict'
            });

            setCookie('rol', rol, {
                path: '/',
                maxAge: 60 * 60 * 24,
                sameSite: 'strict'
            });
            //setUser({ token, rol, email })


            if (rol === 2) navigate('/admin/dashboard');
            else navigate('/user/dashboard');

        } catch (err) {
            console.error("Error login:", err);
            alert("Error al iniciar sesión");
        }
    }
  return (
    <>
        <h2 className="tituloApp">MovieApp - Login</h2>
        
        <form className="formLogin" onSubmit={handleSubmit}>
            <label htmlFor="email">Email:</label>
            <input type="email" id="email" required/>
            
            <label htmlFor="password">Contraseña:</label>
            <input type="password" id="password" required/>
            
            <button type="submit" className="btn">Log in</button>
        </form>
        <Link to="/register" className="btn btnRegistro">Sign up</Link>
    </>
  )
}

