import ContactCard from './ContactCard'

export default function ContactList({ contactos, onEliminar }) {
  
  // RASTREADOR: Nos avisa en la consola si los datos llegaron hasta aquí
  console.log("-> ContactList intentando dibujar:", contactos.length, "contactos", contactos)

  return (
    <div style={{ marginTop: '2rem' }}>
      <h2>Mi Lista ({contactos.length})</h2>
      
      {contactos.length === 0 ? ( // si es cero muestra un menu triste
        <p style={{ textAlign: 'center', color: '#6c757d', marginTop: '1rem' }}>
          No hay contactos en la agenda.
        </p>
      ) : (
        // .map() recorre el arreglo de arriba a abajo. Por CADA contacto que encuentre, 
        // va a ejecutar el código que está adentro de sus paréntesis.
        contactos.map((contacto) => (
          <ContactCard 
            key={contacto.id_contacto} 
            contacto={contacto} 
            onEliminar={onEliminar} 
          />
        ))
      )}
    </div>
  )
}