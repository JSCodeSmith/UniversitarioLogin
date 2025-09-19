import { Fragment, useState } from "react";

// Lista de exámenes de ejemplo

export default function CalendarioExamen({ eventos }) {
  // Fecha actual
  const hoy = new Date();
  const [mesActual, setMesActual] = useState(hoy.getMonth());
  const [anoActual, setAnoActual] = useState(hoy.getFullYear());

  // ==== Cálculos principales ====
  const primerDiaSemana = new Date(anoActual, mesActual, 1).getDay(); // 0=Domingo
  const diasEnMes = new Date(anoActual, mesActual + 1, 0).getDate();
  const diasMesAnterior = new Date(anoActual, mesActual, 0).getDate();

  // Generar cuadrícula de 42 celdas (6 semanas × 7 días)
  const celdas = [];
  for (let i = 0; i < 42; i++) {
    const dia = i - primerDiaSemana + 1;
    let fechaCompleta, numeroDia, esMesActual;

    if (i < primerDiaSemana) {
      // Días del mes anterior
      numeroDia = diasMesAnterior - primerDiaSemana + i + 1;
      esMesActual = false;
      fechaCompleta = new Date(anoActual, mesActual - 1, numeroDia);
    } else if (i < primerDiaSemana + diasEnMes) {
      // Días del mes actual
      numeroDia = dia;
      esMesActual = true;
      fechaCompleta = new Date(anoActual, mesActual, numeroDia);
    } else {
      // Días del mes siguiente
      numeroDia = i - (primerDiaSemana + diasEnMes) + 1;
      esMesActual = false;
      fechaCompleta = new Date(anoActual, mesActual + 1, numeroDia);
    }

    const fechaISO = fechaCompleta.toISOString().split("T")[0];
    const eventosDelDia = eventos.filter((e) => e.fecha === fechaISO);

    celdas.push({
      key: i,
      numeroDia,
      esMesActual,
      fechaISO,
      eventosDelDia,
    });
  }

  // ==== Navegación de meses ====
  function cambiarMes(incremento) {
    let nuevoMes = mesActual + incremento;
    let nuevoAno = anoActual;

    if (nuevoMes < 0) {
      nuevoMes = 11;
      nuevoAno -= 1;
    }
    if (nuevoMes > 11) {
      nuevoMes = 0;
      nuevoAno += 1;
    }
    setMesActual(nuevoMes);
    setAnoActual(nuevoAno);
  }

  // ==== Helpers ====
  const meses = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ];

  return (
    <Fragment>
      <div className="max-w-4xl mx-auto p-4">
        {/* Encabezado con navegación */}
        <div className="flex justify-between items-center mb-4">
          <button
            onClick={() => cambiarMes(-1)}
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
          >
            ← Anterior
          </button>
          <h2 className="text-xl font-bold">
            {meses[mesActual]} {anoActual}
          </h2>
          <button
            onClick={() => cambiarMes(1)}
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
          >
            Siguiente →
          </button>
        </div>

        {/* Encabezado de días de la semana */}
        <div className="grid grid-cols-7 text-center font-semibold mb-2">
          {["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        {/* Cuadrícula del calendario */}
        <div className="grid grid-cols-7 gap-1">
          {celdas.map(({ key, numeroDia, esMesActual, eventosDelDia }) => (
            <div
              key={key}
              className={`border rounded p-2 h-20 flex flex-col items-center justify-start
                 ${esMesActual ? "bg-white" : "bg-gray-100 text-gray-400"}`}
            >
              <span className="text-sm font-bold">{numeroDia}</span>

              {/* Eventos del día */}
              {eventosDelDia.map((ev, idx) => (
                <span
                  key={idx}
                  className={`mt-1 px-1 rounded text-xs text-white
    ${ev.completada ? "bg-green-500" : "bg-indigo-500"}`}
                >
                  {ev.titulo}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Fragment>
  );
}
