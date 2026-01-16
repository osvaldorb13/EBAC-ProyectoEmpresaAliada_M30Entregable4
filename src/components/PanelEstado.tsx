import type { EstadisticasPanel } from "../types";

interface PanelEstadoProps {
  estadisticas: EstadisticasPanel;
}

function PanelEstado({ estadisticas }: PanelEstadoProps) {
  return (
    <section id="panel-estado">
      <table>
        <caption>Panel de Estado General</caption>
        <thead>
          <tr>
            <th>Total de guías activas</th>
            <th>Guías pendientes</th>
            <th>Guías en tránsito</th>
            <th>Guías entregadas</th>
          </tr>
        </thead>
        <tbody>
          <tr id="totales-estado">
            <td>{estadisticas.total}</td>
            <td>{estadisticas.pendientes}</td>
            <td>{estadisticas.enTransito}</td>
            <td>{estadisticas.entregadas}</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}

export default PanelEstado;
