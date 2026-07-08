import { useState } from 'react'

export default function ContactForm({ onAgregar }) {
// 1. LA MEMORIA LOCAL DEL RECOLECTOR: 
  // Estas variables solo existen aquí. Son como un borrador temporal 
  // que el formulario usa mientras el usuario está tecleando.
  const [nombre, setNombre] = useState('')
  const [apellido, setApellido] = useState('')
  // Estado para manejar los mensajes de error en pantalla
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    // nos permite ctualizar sin oaparpadeos molestos
    e.preventDefault()
    
    // Limpiamos errores previos
    setError('')

    // 1. Validación de campos vacíos
    //.trim() es una tijera: corta los espacios en blanco inútiles al principio o final.
    if (!nombre.trim() || !apellido.trim()) {
      setError('Ambos campos (nombre y apellido) son obligatorios.')
      return
    }

    // 2. Validación de longitud (asumiendo un límite típico para varchar)
    if (nombre.length > 50 || apellido.length > 50) {
      setError('El nombre y apellido no pueden superar los 50 caracteres.')
      return
    }

    // Creamos el objeto exactamente como debe ir a la base de datos
    const nuevoContacto = {
      nombre: nombre.trim(),
      apellido: apellido.trim()
    }

    // RASTREADOR: Verificamos qué se está enviando a App.jsx en la consola
    console.log("1. ContactForm dice: Enviando este contacto ->", nuevoContacto)

    // Enviamos el dato a la función padre
    onAgregar(nuevoContacto)
    
    // Limpiamos los inputs
    setNombre('')
    setApellido('')
  }

  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', marginBottom: '1rem', borderRadius: '5px' }}>
      <h2>Agregar Nuevo Contacto</h2>
      
      {/* Renderizado condicional del mensaje de error  */}
      {error && (
        <div style={{ backgroundColor: '#f8d7da', color: '#721c24', padding: '0.5rem', marginBottom: '1rem', borderRadius: '3px' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '0.5rem' }}>
          <label>Nombre: </label>
          <input 
            type="text" 
            placeholder="Ej. Juan" 
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>
        <div style={{ marginBottom: '0.5rem' }}>
          <label>Apellido: </label>
          <input 
            type="text" 
            placeholder="Ej. Pérez" 
            value={apellido}
            onChange={(e) => setApellido(e.target.value)}
          />
        </div>
        <button type="submit" style={{ backgroundColor: '#007bff', color: 'white', border: 'none', padding: '0.5rem 1rem', cursor: 'pointer' }}>
          Guardar Contacto
        </button>
      </form>
    </div>
  )
}