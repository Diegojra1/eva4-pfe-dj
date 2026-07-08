import { useState } from 'react'
import DataForm from './DataForm'
// Ajusta la ruta de importación de la API si es necesario, asumiendo que api.js está un nivel arriba en src/
import { obtenerDatosPorContacto, guardarDatoContacto, eliminarDatoContactoBD } from '../api' 

export default function ContactCard({ contacto, onEliminar }) {
  // Estados para manejar la visualización y los datos extra
  const [datosExtras, setDatosExtras] = useState([])
  const [mostrarDatos, setMostrarDatos] = useState(false)
  const [mostrarFormulario, setMostrarFormulario] = useState(false)

  // Función para cargar los datos extras de la BD solo cuando el usuario haga clic
  const toggleDatos = async () => {
    if (!mostrarDatos) {
      // Si vamos a abrir la sección, consultamos a Supabase
      const datos = await obtenerDatosPorContacto(contacto.id_contacto)
      setDatosExtras(datos)
    }
    setMostrarDatos(!mostrarDatos) // Alternar entre abrir y cerrar
  }

  // Eliminar el contacto principal (Nombre y Apellido)
  const handleDeleteContacto = () => {
    if (window.confirm(`¿Estás seguro de eliminar a ${contacto.nombre} ${contacto.apellido}?`)) {
      onEliminar(contacto.id_contacto)
    }
  }

  // Guardar un nuevo dato extra (Teléfono, Correo, Dirección)
  const handleGuardarDato = async (nuevoDato) => {
    // Le inyectamos el ID del contacto principal al objeto antes de enviarlo a la BD
    const datoParaBd = { ...nuevoDato, id_contacto: contacto.id_contacto }
    
    const datoGuardado = await guardarDatoContacto(datoParaBd)
    
    if (datoGuardado) {
      // Actualizamos la lista local y cerramos el formulario
      setDatosExtras([...datosExtras, datoGuardado])
      setMostrarFormulario(false)
    } else {
      alert("Error al guardar el dato en la base de datos.")
    }
  }

  // Eliminar un dato extra específico
  const handleDeleteDato = async (id_dato_contacto) => {
    if (window.confirm('¿Estás seguro de eliminar este dato de contacto?')) {
      const eliminado = await eliminarDatoContactoBD(id_dato_contacto)
      if (eliminado) {
        // Filtramos el dato eliminado de la pantalla
        setDatosExtras(datosExtras.filter(d => d.id_dato_contacto !== id_dato_contacto))
      }
    }
  }

  return (
    <div style={{ border: '1px solid #007bff', padding: '1rem', margin: '0.5rem 0' }}>
      <h3>{contacto.nombre} {contacto.apellido}</h3>
      
      {/* Botones principales */}
      <button style={{ marginRight: '0.5rem' }} onClick={toggleDatos}>
        {mostrarDatos ? 'Ocultar Datos' : 'Ver / Agregar Datos'}
      </button>
      <button 
        style={{ backgroundColor: '#dc3545', color: 'white' }} 
        onClick={handleDeleteContacto}
      >
        Eliminar Contacto
      </button>

      {/* Sección de Datos Extras (se muestra si mostrarDatos es true) */}
      {mostrarDatos && (
        <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#f1f1f1' }}>
          <h4>Información de Contacto</h4>
          
          {datosExtras.length === 0 ? (
            <p style={{ fontStyle: 'italic', color: '#555' }}>No hay datos adicionales registrados.</p>
          ) : (
            <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
              {datosExtras.map((dato) => (
                <li key={dato.id_dato_contacto} style={{ marginBottom: '0.5rem', borderBottom: '1px solid #ccc', paddingBottom: '0.5rem' }}>
                  <strong>[{dato.tipo}]</strong> {/* Muestra Personal, Trabajo o Casa */}
                  
                  {/* Renderizamos condicionalmente el valor dependiendo de qué columna tenga datos */}
                  {dato.telefono && <span> Teléfono: {dato.telefono}</span>}
                  {dato.correo && <span> Correo: {dato.correo}</span>}
                  {dato.direccion && <span> Dirección: {dato.direccion}</span>}
                  
                  <button 
                    style={{ marginLeft: '1rem', padding: '0.2rem 0.5rem', fontSize: '0.8rem', backgroundColor: '#dc3545', color: 'white' }}
                    onClick={() => handleDeleteDato(dato.id_dato_contacto)}
                  >
                    Quitar
                  </button>
                </li>
              ))}
            </ul>
          )}

          {/* Botón para abrir el DataForm */}
          {!mostrarFormulario ? (
            <button 
              style={{ marginTop: '1rem', backgroundColor: '#28a745', color: 'white' }}
              onClick={() => setMostrarFormulario(true)}
            >
              + Añadir nuevo dato
            </button>
          ) : (
            // Formulario para ingresar el nuevo dato
            <DataForm 
              onGuardarDato={handleGuardarDato} 
              onCancelar={() => setMostrarFormulario(false)} 
            />
          )}
        </div>
      )}
    </div>
  )
}