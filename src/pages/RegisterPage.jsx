import { Link, useNavigate } from 'react-router'
import {jwtDecode} from 'jwt-decode'

export const RegisterPage = () => {
  const navigate = useNavigate()

  const handleSubmit = async (ev) => {
    ev.preventDefault()

    const nombre = ev.target.elements.nombre.value
    const email = ev.target.elements.email.value
    const password = ev.target.elements.password.value
    const confirmar = ev.target.elements.confirmar.value

    if (password !== confirmar) {
      alert('Las contraseñas no coinciden')
      return
    }

    const url = 'http://localhost:4001/signup'
    const options = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, email, contrasenia: password }),
    }

    try {
      const res = await fetch(url, options)
      if (!res.ok) throw new Error('Error en la petición')
      const data = await res.json()

      const token = data.token
      localStorage.setItem('token', token)
      //const decoded = jwtDecode(token)
      navigate('/user/dashboard')
    } catch (err) {
      console.error('Error registro:', err)
      alert('Error al registrarse')
    }
  }

  return (
    <>
      <h2 className="tituloApp">MovieApp - Registro</h2>

      <form className="formRegistro" onSubmit={handleSubmit}>
        <label htmlFor="nombre">Nombre:</label>
        <input type="text" id="nombre" required />

        <label htmlFor="email">Email:</label>
        <input type="email" id="email" required />

        <label htmlFor="password">Contraseña:</label>
        <input type="password" id="password" required />

        <label htmlFor="confirmar">Confirmar contraseña:</label>
        <input type="password" id="confirmar" required />

        <button type="submit" className="btn">
          Sign up
        </button>
      </form>

      <Link to="/login" className="btn btnLogin">
        Log in
      </Link>
    </>
  )
}
