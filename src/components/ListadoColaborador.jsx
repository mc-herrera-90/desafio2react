export default ({ colaboradores = [] }) => {
  return (
    <div className="p-4 bg-primary">
      <h4 className="text-center bg-light">Listado colaboradores</h4>
      {colaboradores.map((colaborador) => (
        <div className="card mb-3" key={colaborador.id}>
          <div className="card-body">
            <h5 className="card-title">Nombre: {colaborador.nombre}</h5>
            <p className="card-text">Correo: {colaborador.correo}</p>
          </div>
        </div>
      ))}
    </div>
  )
}