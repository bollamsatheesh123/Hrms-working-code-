// import { ChartData } from 'chart.js';
// import * as React from 'react';
// import { Bar } from 'react-chartjs-2';
// import { IStatusbarProps } from './IStatusbarProps';
// import { SPHttpClient } from '@microsoft/sp-http';

// // Define the ProductItem interface
// interface ProductItem {
//   Status: string; // Status field to be used in the switch case
// }

// // Define the IStatusCounts interface for counting statuses
// interface IStatusCounts {
//   OPEN_REQUEST: number;
//   CLOSED_REQUEST: number;
//   ONHOLD_REQUEST: number;
//   PENDING_TASK: number;
//   CLOSED_TASK: number;
// }

// const Statusbar: React.FC<IStatusbarProps> = ({ context, description }) => {
//   // Explicitly typing the state for a bar chart
//   const [chartData, setChartData] = React.useState<ChartData<'bar'> | null>(null);
//   const [error, setError] = React.useState<string | null>(null);

//   const fetchData = React.useCallback(async () => {
//     const statusCounts: IStatusCounts = {
//       OPEN_REQUEST: 0,
//       CLOSED_REQUEST: 0,
//       ONHOLD_REQUEST: 0,
//       PENDING_TASK: 0,
//       CLOSED_TASK: 0
//     };

//     const listUrl = `${context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('ProductList')/items?$select=Status`;

//     try {
//       // Sending request to the SharePoint list
//       const response = await context.spHttpClient.get(listUrl, SPHttpClient.configurations.v1, {
//         headers: {
//           Accept: 'application/json'  // Simplified Accept header
//         }
//       });

//       if (!response.ok) {
//         const errorText = await response.text();
//         throw new Error(`Failed to fetch data: ${response.status} - ${errorText}`);
//       }

//       // Parse response JSON
//       const json = await response.json();
//       const items: ProductItem[] = json.value;

//       // Log the items to ensure they are correctly fetched
//       console.log('Fetched items:', items);

//       // Count occurrences of each status
//       items.forEach((item: ProductItem) => {
//         switch (item.Status) {
//           case 'OPEN REQUEST':
//             statusCounts.OPEN_REQUEST++;
//             break;
//           case 'CLOSED REQUEST':
//             statusCounts.CLOSED_REQUEST++;
//             break;
//           case 'ONHOLD REQUEST':
//             statusCounts.ONHOLD_REQUEST++;
//             break;
//           case 'PENDING TASK':
//             statusCounts.PENDING_TASK++;
//             break;
//           case 'CLOSED TASK':
//             statusCounts.CLOSED_TASK++;
//             break;
//           default:
//             console.warn("Unknown status:", item.Status); // Log any unknown statuses
//             break;
//         }
//       });

//       // Prepare the chart data
//       const data: ChartData<'bar'> = {
//         labels: [
//           'OPEN REQUEST',
//           'CLOSED REQUEST',
//           'ONHOLD REQUEST',
//           'PENDING TASK',
//           'CLOSED TASK'
//         ],
//         datasets: [
//           {
//             label: 'Requests and Tasks',
//             data: [
//               statusCounts.OPEN_REQUEST,
//               statusCounts.CLOSED_REQUEST,
//               statusCounts.ONHOLD_REQUEST,
//               statusCounts.PENDING_TASK,
//               statusCounts.CLOSED_TASK
//             ],
//             backgroundColor: [
//               'rgba(255, 99, 132, 0.6)',
//               'rgba(54, 162, 235, 0.6)',
//               'rgba(255, 206, 86, 0.6)',
//               'rgba(75, 192, 192, 0.6)',
//               'rgba(153, 102, 255, 0.6)'
//             ],
//             borderColor: [
//               'rgba(255, 99, 132, 1)',
//               'rgba(54, 162, 235, 1)',
//               'rgba(255, 206, 86, 1)',
//               'rgba(75, 192, 192, 1)',
//               'rgba(153, 102, 255, 1)'
//             ],
//             borderWidth: 1
//           }
//         ]
//       };

//       setChartData(data);
//     } catch (error) {
//       setError(`Error fetching data: ${error.message}`);
//       console.error('Error fetching data:', error);
//     }
//   }, [context]);

//   React.useEffect(() => {
//     fetchData().catch(error => {
//       console.error('Error during data fetch:', error);
//       setError(error.message);
//     });
//   }, [fetchData]);

//   const options = {
//     responsive: true,
//     plugins: {
//       legend: {
//         position: 'top' as const
//       },
//       title: {
//         display: true,
//         text: 'Task & Request Status Overview'
//       }
//     }
//   };

//   return (
//     <div>
//       <h2>{description}</h2>
//       {error ? (
//         <p>{error}</p>
//       ) : chartData ? (
//         <Bar data={chartData} options={options} />
//       ) : (
//         <p>Loading chart data...</p>
//       )}
//     </div>
//   );
// };

// export default Statusbar;



import { ChartData, Chart as ChartJS, CategoryScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import * as React from 'react';
import { Bar } from 'react-chartjs-2';
import { IStatusbarProps } from './IStatusbarProps';
import { SPHttpClient } from '@microsoft/sp-http';

// Register the necessary components for Chart.js
ChartJS.register(
  CategoryScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

// Define the ProductItem interface
interface ProductItem {
  Status: string;
}

// Define the IStatusCounts interface for counting statuses
interface IStatusCounts {
  OPEN_REQUEST: number;
  CLOSED_REQUEST: number;
  ONHOLD_REQUEST: number;
  PENDING_TASK: number;
  CLOSED_TASK: number;
}

const Statusbar: React.FC<IStatusbarProps> = ({ context, description }) => {
  const [chartData, setChartData] = React.useState<ChartData<'bar'>>({
    labels: ['OPEN REQUEST', 'CLOSED REQUEST', 'ONHOLD REQUEST', 'PENDING TASK', 'CLOSED TASK'],
    datasets: [{
      label: 'Requests and Tasks',
      data: [0, 0, 0, 0, 0],
      backgroundColor: [
        'rgba(255, 99, 132, 0.6)',
        'rgba(54, 162, 235, 0.6)',
        'rgba(255, 206, 86, 0.6)',
        'rgba(75, 192, 192, 0.6)',
        'rgba(153, 102, 255, 0.6)'
      ],
      borderColor: [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(153, 102, 255, 1)'
      ],
      borderWidth: 1
    }]
  });

  const [error, setError] = React.useState<string | null>(null);

  const fetchData = React.useCallback(async () => {
    const statusCounts: IStatusCounts = {
      OPEN_REQUEST: 0,
      CLOSED_REQUEST: 0,
      ONHOLD_REQUEST: 0,
      PENDING_TASK: 0,
      CLOSED_TASK: 0
    };

    const listUrl = `${context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('ProductList')/items?$select=Status`;

    try {
      const response = await context.spHttpClient.get(listUrl, SPHttpClient.configurations.v1, {
        headers: {
          Accept: 'application/json'
        }
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to fetch data: ${response.status} - ${errorText}`);
      }

      const json = await response.json();
      const items: ProductItem[] = json.value;
      console.log('Fetched items:', items);

      items.forEach((item: ProductItem) => {
        switch (item.Status) {
          case 'OPEN REQUEST':
            statusCounts.OPEN_REQUEST++;
            break;
          case 'CLOSED REQUEST':
            statusCounts.CLOSED_REQUEST++;
            break;
          case 'ONHOLD REQUEST':
            statusCounts.ONHOLD_REQUEST++;
            break;
          case 'PENDING TASK':
            statusCounts.PENDING_TASK++;
            break;
          case 'CLOSED TASK':
            statusCounts.CLOSED_TASK++;
            break;
          default:
            console.warn("Unknown status:", item.Status);
            break;
        }
      });

      const data: ChartData<'bar'> = {
        labels: ['OPEN REQUEST', 'CLOSED REQUEST', 'ONHOLD REQUEST', 'PENDING TASK', 'CLOSED TASK'],
        datasets: [{
          label: 'Requests and Tasks',
          data: [
            statusCounts.OPEN_REQUEST,
            statusCounts.CLOSED_REQUEST,
            statusCounts.ONHOLD_REQUEST,
            statusCounts.PENDING_TASK,
            statusCounts.CLOSED_TASK
          ],
          backgroundColor: [
            'rgba(255, 99, 132, 0.6)',
            'rgba(54, 162, 235, 0.6)',
            'rgba(255, 206, 86, 0.6)',
            'rgba(75, 192, 192, 0.6)',
            'rgba(153, 102, 255, 0.6)'
          ],
          borderColor: [
            'rgba(255, 99, 132, 1)',
            'rgba(54, 162, 235, 1)',
            'rgba(255, 206, 86, 1)',
            'rgba(75, 192, 192, 1)',
            'rgba(153, 102, 255, 1)'
          ],
          borderWidth: 1
        }]
      };

      setChartData(data);
    } catch (error) {
      setError(`Error fetching data: ${error.message}`);
      console.error('Error fetching data:', error);
    }
  }, [context]);

  React.useEffect(() => {
    const fetchDataAndHandleError = async () => {
      try {
        await fetchData();
      } catch (error) {
        console.error('Error during data fetch:', error);
        setError(error.message);
      }
    };
    fetchDataAndHandleError();
  }, [fetchData]);

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const
      },
      title: {
        display: true,
        text: 'Task & Request Status Overview'
      }
    }
  };

  return (
    <div>
      <h2>{description}</h2>
      {error ? (
        <p>{error}</p>
      ) : chartData ? (
        <Bar data={chartData} options={options} />
      ) : (
        <p>Loading chart data...</p>
      )}
    </div>
  );
};

export default Statusbar;
