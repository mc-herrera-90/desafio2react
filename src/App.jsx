import BuscarColaborador from "./components/BuscarColaborador";
import Colaborador from "./components/Colaborador";
import ListadoColaborador from "./components/ListadoColaborador";
import { baseInicial } from "./data/colaborares";
import { useState } from "react";

export default function App() {
  const [colaboradores, setColaboradores] = useState(baseInicial);
  const [busqueda, setBusqueda] = useState("")

  let resultados = [];

  if (!busqueda) {
    resultados = colaboradores
  } else {
    resultados = colaboradores.filter((colaborador) => {
      return colaborador
        .nombre
        .toLowerCase()
        .includes(busqueda.toLowerCase())
    })
  }

  return (
    <>
     <BuscarColaborador setBusqueda={setBusqueda}/>
     <div className="container my-5">
      <div className="row">
        <div className="col-5">
          <Colaborador setColaboradores={setColaboradores} colaboradores={colaboradores}/>
        </div>
        <div className="col-7">
          <ListadoColaborador colaboradores={resultados}/>
        </div>
      </div>
     </div>
    </>
  )
}