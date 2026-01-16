import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Principal from "./components/Principal";
import RegistroGuias from "./components/RegistroGuias";
import TablaGuias from "./components/TablaGuias";
import PanelEstado from "./components/PanelEstado";
import BuscarGuias from "./components/BuscarGuias";
import type { Guia, EstadisticasPanel } from "./types";
import "./App.css";

function App() {
  const [guias, setGuias] = useState<Guia[]>([]);
  const [estadisticas, setEstadisticas] = useState<EstadisticasPanel>({
    total: 0,
    pendientes: 0,
    enTransito: 0,
    entregadas: 0,
  });

  useEffect(() => {
    const total = guias.length;
    const pendientes = guias.filter((g) => g.estado === "Pendiente").length;
    const enTransito = guias.filter((g) => g.estado === "En Transito").length;
    const entregadas = guias.filter((g) => g.estado === "Entregado").length;

    setEstadisticas({ total, pendientes, enTransito, entregadas });
  }, [guias]);

  const handleAgregarGuia = (nuevaGuia: Guia) => {
    setGuias([...guias, nuevaGuia]);
  };

  const handleActualizarEstado = (index: number, nuevoEstado: string) => {
    const guiasActualizadas = [...guias];
    const guia = guiasActualizadas[index];

    if (guia.estado !== nuevoEstado) {
      guia.estado = nuevoEstado as "Pendiente" | "En Transito" | "Entregado";

      const fechaHora = new Date().toLocaleString();
      guia.historialEstado.push({ estado: nuevoEstado, fechaHora });
    }

    setGuias(guiasActualizadas);
  };

  const handleNavigate = (section: string) => {
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <Header onNavigate={handleNavigate} />
      <main>
        <Principal />
        <RegistroGuias guias={guias} onAgregarGuia={handleAgregarGuia} />
        <TablaGuias guias={guias} onActualizarEstado={handleActualizarEstado} />
        <PanelEstado estadisticas={estadisticas} />
        <BuscarGuias guias={guias} />
      </main>
      <Footer onNavigate={handleNavigate} />
    </>
  );
}

export default App;
