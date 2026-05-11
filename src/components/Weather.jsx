import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function WeatherChart() {

  const data = {

    labels: [
      "Morning",
      "Afternoon",
      "Evening",
      "Night"
    ],

    datasets: [
      {
        label: "Temperature",

        data: [22, 28, 25, 20],

        borderWidth: 2
      }
    ]
  };

  return (

    <div style={{ width: "600px" }}>

      <Line data={data} />

    </div>

  );
}

export default WeatherChart;