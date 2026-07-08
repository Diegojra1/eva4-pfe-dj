import { useState } from 'react'

export default function DataForm({ onGuardarDato, onCancelar }) {
  
  // 1. LOS ESTADOS DE SELECCIÓN:
  const [categoria, setCategoria] = useState('telefono') // Qué eligió en el select (teléfono, correo, dirección)
  const [tipo, setTipo] = useState('Personal') // (Personal, Trabajo, Casa)
  const [valor, setValor] = useState('') // Lo que escribió en la caja de texto
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const valorLimpio = valor.trim()

    if (!valorLimpio) {
      setError('Debes ingresar un valor.')
      return
    }

    // 2. EL CONTROL DE ADUANAS CON REGEX:
    
    if (categoria === 'correo') {
      // Esta secuencia de símbolos raros (/^[^\s@]+@[^\s@]+\.[^\s@]+$/) 
      // le dice a JavaScript: "Asegúrate de que haya letras, luego un @, luego letras, un punto, y más letras".
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      
      // .test() verifica si el texto que escribió el usuario cumple la regla.
      if (!emailRegex.test(valorLimpio)) {
        setError('Por favor, ingresa un correo electrónico válido.')
        return
      }
    }

    if (categoria === 'telefono') {
      // Esta regla (/^\+?[0-9\s\-]{7,15}$/) exige que:
      // Puede empezar con un '+', y luego solo acepta números, espacios o guiones, entre 7 y 15 caracteres.
      const phoneRegex = /^\+?[0-9\s\-]{7,15}$/
      if (!phoneRegex.test(valorLimpio)) {
        setError('Ingresa un número de teléfono válido (ej. +56 9 1234 5678).')
        return
      }
    }

    // 3. ARMANDO EL PAQUETE FLEXIBLE:
    // Dependiendo de lo que el usuario eligió en el select, guardamos el dato en la columna correspondiente
    // y dejamos las otras dos como 'null' (vacías).
    const nuevoDato = {
      tipo: tipo,
      telefono: categoria === 'telefono' ? valorLimpio : null,
      correo: categoria === 'correo' ? valorLimpio : null,
      direccion: categoria === 'direccion' ? valorLimpio : null
    }

    // Le entregamos el paquete a ContactCard
    onGuardarDato(nuevoDato)
    setValor('') // Limpiamos la caja
  }

  return (
    <div style={{ border: '1px dashed #6c757d', padding: '1rem', marginTop: '1rem', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
      <h4 style={{ color: '#08060d' }}>Agregar Nuevo Dato</h4>
      
      {error && (
        <div style={{ backgroundColor: '#f8d7da', color: '#721c24', padding: '0.5rem', marginBottom: '1rem', borderRadius: '3px' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        
        {/* SELECT DE CATEGORÍA:
            Al cambiar este menú, se limpia la caja de texto y los errores,
            para que el usuario no envíe un correo en formato de teléfono por accidente. */}
        <div style={{ marginBottom: '0.5rem' }}>
          <label style={{ color: '#08060d' }}>Categoría: </label>
          <select value={categoria} onChange={(e) => {
            setCategoria(e.target.value)
            setValor('') 
            setError('')
          }}>
            <option value="telefono">Teléfono</option>
            <option value="correo">Correo Electrónico</option>
            <option value="direccion">Dirección Postal</option>
          </select>
        </div>

        <div style={{ marginBottom: '0.5rem' }}>
          <label style={{ color: '#08060d' }}>Tipo: </label>
          <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
            <option value="Personal">Personal</option>
            <option value="Trabajo">Trabajo</option>
            <option value="Casa">Casa</option>
          </select>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ color: '#000000' }}>Valor: </label>
          <input 
            // Si la categoría es 'correo', el HTML ayuda poniendo el teclado con el '@' en celulares.
            type={categoria === 'correo' ? 'email' : 'text'} 
            placeholder={`Ej. ${categoria === 'correo' ? 'juan@mail.com' : '+569...'}`} 
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            style={{ width: '100%', padding: '0.3rem', color: '#ffffff' }}
          />
        </div>

        <button type="submit" style={{ marginRight: '0.5rem', backgroundColor: '#28a745', color: 'white', border: 'none', padding: '0.5rem 1rem', cursor: 'pointer' }}>
          Guardar Dato
        </button>
        <button type="button" onClick={onCancelar} style={{ backgroundColor: '#6c757d', color: 'white', border: 'none', padding: '0.5rem 1rem', cursor: 'pointer' }}>
          Cancelar
        </button>
      </form>
    </div>
  )
}