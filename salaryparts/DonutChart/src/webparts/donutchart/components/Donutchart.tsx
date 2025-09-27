

// import * as React from "react";
// import { useEffect, useState } from "react";
// import { Chart as ChartJS, ArcElement, Tooltip, Legend, ChartOptions } from "chart.js";
// import { Doughnut } from "react-chartjs-2";
// import { sp } from "@pnp/sp/presets/all";
// import "@pnp/sp/webs";
// import "@pnp/sp/lists";
// import "@pnp/sp/items";
// import "@pnp/sp/site-users";
// import styles from "./Donutchart.module.scss";
// import { IDonutchartProps } from "./IDonutchartProps";

// ChartJS.register(ArcElement, Tooltip, Legend);

// const Donutchart: React.FC<IDonutchartProps> = (props) => {
//   const [chartData, setChartData] = useState<any>(null);
//   const [gross, setGross] = useState<number>(0);
//   const [userName, setUserName] = useState<string>("");

//   useEffect(() => {
//     const loadData = async () => {
//       try {
//         // Get current logged-in user
//         const currentUser = await sp.web.currentUser();
//         setUserName(currentUser.Title);

//         // Fetch salary data for current user
//         const items: any[] = await sp.web.lists
//           .getByTitle("Employeesalary")
//           .items.select("EmployeeName/Title,Basic,HRA,Allowance,otherallowanceg,Gross")
//           .expand("EmployeeName")
//           .filter(`EmployeeName/Id eq ${currentUser.Id}`)();

//         if (items.length > 0) {
//           const userData = items[0];
//           const grossValue = userData.Gross || 0;
//           setGross(grossValue);

//           // Prepare chart data
//           const data = {
//             labels: ["Basic", "HRA", "Allowance", "Other Allowance"],
//             datasets: [
//               {
//                 data: [
//                   userData.Basic || 0,
//                   userData.HRA || 0,
//                   userData.Allowance || 0,
//                   userData.otherallowanceg || 0
//                 ],
//                 backgroundColor: ["#36A2EB", "#FF6384", "#FFCE56", "#4BC0C0"],
//                 borderColor: ["#fff", "#fff", "#fff", "#fff"],
//                 borderWidth: 2,
//                 hoverOffset: 12
//               }
//             ]
//           };

//           setChartData(data);
//         }
//       } catch (err) {
//         console.error("Error loading chart data", err);
//       }
//     };

//     loadData();
//   }, []);

//   return (
//     <section className={styles.donutContainer}>
//       {/* Dynamic Title */}
//       <h3 className={styles.title}>
//         {userName ? `${userName}'s Salary Breakdown` : "Your Salary Breakdown"}
//       </h3>

//       {/* Subtitle from webpart property pane */}
//       <h4 className={styles.subtitle}>{props.description}</h4>

//       {chartData ? (
//         <Doughnut
//           data={chartData}
//           options={
//             {
//               responsive: true,
//               animation: {
//                 animateScale: true,
//                 animateRotate: true
//               },
//               plugins: {
//                 legend: {
//                   position: "bottom",
//                   labels: {
//                     color: "#333",
//                     font: {
//                       size: 14,
//                       weight: "bold"
//                     }
//                   }
//                 },
//                 tooltip: {
//                   callbacks: {
//                     label: (context) => {
//                       const value = context.raw as number;
//                       const percent =
//                         gross > 0 ? ((value / gross) * 100).toFixed(1) : "0";
//                       return `${context.label}: ₹${value} (${percent}%)`;
//                     }
//                   }
//                 }
//               }
//             } as ChartOptions<"doughnut">
//           }
//         />
//       ) : (
//         <p className={styles.loading}>Loading chart...</p>
//       )}
//     </section>
//   );
// };

// export default Donutchart;

import * as React from "react";
import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  ChartOptions,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { sp } from "@pnp/sp/presets/all";
import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";
import "@pnp/sp/site-users";
import styles from "./Donutchart.module.scss";
import { IDonutchartProps } from "./IDonutchartProps";

ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels);

const Donutchart: React.FC<IDonutchartProps> = (props) => {
  const [chartData, setChartData] = useState<any>(null);
  const [gross, setGross] = useState<number>(0);
  const [userName, setUserName] = useState<string>("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const currentUser = await sp.web.currentUser(); // ✅ SPFx context initialized
        setUserName(currentUser.Title);

        const items: any[] = await sp.web.lists
          .getByTitle("Employeesalary")
          .items.select("EmployeeName/Title,Basic,HRA,Allowance,Net,Gross")
          .expand("EmployeeName")
          .filter(`EmployeeName/Id eq ${currentUser.Id}`)();

        if (items.length > 0) {
          const userData = items[0];
          const grossValue = userData.Gross || 0;
          setGross(grossValue);

          const data = {
            labels: ["Basic", "HRA", "Allowance", "Net"],
            datasets: [
              {
                data: [
                  userData.Basic || 0,
                  userData.HRA || 0,
                  userData.Allowance || 0,
                  userData.Net || 0,
                ],
                backgroundColor: ["#36A2EB", "#FF6384", "#FFCE56", "#4BC0C0"],
                borderColor: ["#fff", "#fff", "#fff", "#fff"],
                borderWidth: 2,
                hoverOffset: 12,
              },
            ],
          };

          setChartData(data);
        }
      } catch (err) {
        console.error("Error loading chart data", err);
      }
    };

    loadData();
  }, []);

  return (
    <section className={styles.donutContainer}>
      <h3 className={styles.title}>
        {userName ? `${userName}' Salary Breakdown` : "Your Salary Breakdown"}
      </h3>
      <h4 className={styles.subtitle}>{props.description}</h4>

      {chartData ? (
        <Doughnut
          data={chartData}
          options={
            {
              responsive: true,
              animation: { animateScale: true, animateRotate: true },
              plugins: {
                legend: {
                  position: "bottom",
                  labels: { color: "#333", font: { size: 14, weight: "bold" } },
                },
                tooltip: {
                  callbacks: {
                    label: (context) => {
                      const value = context.raw as number;
                      const percent =
                        gross > 0 ? ((value / gross) * 100).toFixed(1) : "0";
                      return `${context.label}: ₹${value} (${percent}%)`;
                    },
                  },
                },
                datalabels: {
                  color: "#fff",
                  font: { weight: "bold", size: 12 },
                  formatter: (value: number) => {
                    const percent =
                      gross > 0 ? ((value / gross) * 100).toFixed(1) : "0";
                    return `₹${value}\n(${percent}%)`;
                  },
                },
              },
            } as ChartOptions<"doughnut">
          }
        />
      ) : (
        <p className={styles.loading}>Loading chart...</p>
      )}
    </section>
  );
};

export default Donutchart;

