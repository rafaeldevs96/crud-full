import React from "react";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  CategoryScale,
  LinearScale,
} from "chart.js";


import ChartDataLabels from "chartjs-plugin-datalabels";


ChartJS.register(Title, Tooltip, Legend, ArcElement, CategoryScale, LinearScale, ChartDataLabels);

function EstadisticasPieChart({ proteinas, grasas, carbohidratos, calorias }) {
  // Definimos los datos para el gráfico de pastel

 
/*   console.log( totalCalorias); */
  const data = {
    labels: ["Proteínas", "Grasas", "Carbohidratos"], 
    datasets: [
      {
        data: [proteinas, grasas, carbohidratos], 
        backgroundColor: ["#4CAF50", "#FF5722", "#2196F3"], 
        borderWidth: 1, 
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false, // Eliminar la leyenda
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            let label = context.label || "";
            if (label) {
              label += ": " + context.raw + "g"; // Muestra los gramos en el tooltip
            }
            return label;
          },
        },
      },
      datalabels: {
        color: "#fff", 
        display: true,  
        formatter: (value, ctx) => {
          const dataset = ctx.chart.data.datasets[0];
          const total = dataset.data.reduce((acc, curr) => acc + curr, 0);
          const percentage = ((value / total) * 100).toFixed(0); // Redondeamos a 0 decimales
          
          return `${percentage}%`;  // Muestra solo el porcentaje
        },
        font: {
          weight: "bold", // Hacer que las etiquetas sean negritas
          size: 16,  // Tamaño de la fuente
        },
        padding: 10, // Espaciado entre el pastel y las etiquetas
      },
    },
  };

  return (
    <div className="section">
      <h2 className="title-pastel">Distribución de Macronutrientes</h2>
      <div className="stats-chart">
        <Pie data={data} options={options} />
      </div>

      {/* Mostramos los totales debajo del gráfico */}
      <div className="chart-totals">
        <div className="chart-total">
          <span style={{ color: "#4CAF50" }}>💪 Proteínas</span> <span>{proteinas}g</span>
        </div>
        <div className="chart-total">
          <span style={{ color: "#FF5722" }}>🧈 Grasas</span> <span>{grasas}g</span>
        </div>
        <div className="chart-total">
          <span style={{ color: "#2196F3" }}>🍞 Carbohidratos</span> <span>{carbohidratos}g</span>
        </div>
        <div className="chart-total">
          <span style={{ color: "#FF9800" }}>🔥 Calorías</span> <span>{calorias} kcal</span>
         
        </div>
      </div>
    </div>
  );
}

export default EstadisticasPieChart;
