import { useState, useEffect } from 'react'
import './App.css'
import ContactForm from './Componentes/ContactForm'
import ContactList from './Componentes/ContactList'
import { obtenerContactos, guardarContacto, eliminarContactoBD } from './api'

function App() {
  const [contactos, setContactos] = useState([])
  //guarda los contactos iniciales y pasa el Setcontactos que permite modificar los contactos, en usestate con una lista vacia 
  
  useEffect(() => {
    //Creamos cargarcontactos donde con await obtiene los datos y con set contactos los actualizamos 
    const cargarDatos = async () => {
      const datosDesdeBd = await obtenerContactos()
      setContactos(datosDesdeBd)
    }
    cargarDatos()
  }, [])

  
  const agregarContacto = async (nuevoContacto) => {
   
    console.log("2. App.jsx dice: Recibí el contacto, enviando a la API...", nuevoContacto)
    
    const contactoGuardado = await guardarContacto(nuevoContacto)
    
   
    console.log("3. Respuesta de la API:", contactoGuardado)

    if (contactoGuardado) {
      // Clona los contactos antiguos y agrega el nuevo al final
      setContactos([...contactos, contactoGuardado])
      console.log("4. ¡Éxito! Contacto agregado a la lista de React.")
    } else {
      console.error("X. Fallo crítico: La API devolvió null o false. Revisa tu Supabase.")
    }
  }

  // Función para eliminar un contacto
  //Recibimos el id que se quiere borrar 
  const eliminarContacto = async (id) => {
    // await nos filtra en la base de datos a ver si nos permite elimar o no
    const eliminado = await eliminarContactoBD(id)
    // si dice que si se comparan la id con el id a elimnar y se filtarn los datos
    if (eliminado) {
      setContactos(contactos.filter(contacto => contacto.id_contacto !== id))
    } else {
      alert("Hubo un error al eliminar el contacto.")
    }
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem' }}>
       <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Agenda de Contactos</h1>
       
       {/* Formulario principal */}
       <ContactForm onAgregar={agregarContacto} />

       {/* Lista de contactos */}
       <ContactList 
         contactos={contactos} 
         onEliminar={eliminarContacto} 
       />
    </div>
  )
}

export default App