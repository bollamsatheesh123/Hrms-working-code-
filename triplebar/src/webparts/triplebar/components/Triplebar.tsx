import * as React from 'react';
import styles from './Triplebar.module.scss';
import { ITriplebarProps } from './ITriplebarProps';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { SPHttpClient } from '@microsoft/sp-http';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

interface IData {
  [key: string]: number[];
}

const Triplebar: React.FC<ITriplebarProps> = ({ context, description }) => {
  const [chartData, setChartData] = React.useState<any>(null);
  const [error, setError] = React.useState<string | null>(null);

  const fetchData = React.useCallback(async () => {
    const months = ['January', 'February', 'March', 'April'];
    const cities = ['Hyderabad', 'Pune', 'Bangalore'];

    const listUrl = `${context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('ProductList')/items?$select=Title,Month,Amount,Location&$top=5000`;

    try {
      const response = await context.spHttpClient.get(
        listUrl,
        SPHttpClient.configurations.v1,  // This is the correct way to use the SPHttpClient configuration
        {
          headers: {
            Accept: 'application/json;odata=nometadata'
          }
        }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }

      const json = await response.json();
      const items = json.value;

      const cityData: IData = {
        Hyderabad: [0, 0, 0, 0],
        Pune: [0, 0, 0, 0],
        Bangalore: [0, 0, 0, 0]
      };

      items.forEach((item: any) => {
        const monthIndex = months.indexOf(item.Month);
        if (monthIndex !== -1 && cityData[item.Location]) {
          cityData[item.Location][monthIndex] += item.Amount;
        }
      });

      const datasets = cities.map(city => ({
        label: city,
        data: cityData[city],
        borderColor:
          city === 'Hyderabad'
            ? 'rgba(255, 99, 132, 1)'
            : city === 'Pune'
            ? 'rgba(54, 162, 235, 1)'
            : 'rgba(75, 192, 192, 1)',
        backgroundColor:
          city === 'Hyderabad'
            ? 'rgba(255, 99, 132, 0.2)'
            : city === 'Pune'
            ? 'rgba(54, 162, 235, 0.2)'
            : 'rgba(75, 192, 192, 0.2)',
        tension: 0.4,
        fill: false
      }));

      setChartData({
        labels: months,
        datasets
      });
    } catch (error) {
      setError('Error fetching SharePoint list data.');
      console.error('Error fetching SharePoint list data:', error);
    }
  }, [context]);

  React.useEffect(() => {
    fetchData();
  }, [fetchData]);

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const
      },
      title: {
        display: true,
        text: 'Product Amount Entries (Jan - Apr)'
      }
    }
  };

  return (
    <div className={styles.triplebar}>
      <h2>{description}</h2>
      {error ? (
        <p>{error}</p>
      ) : chartData ? (
        <Line data={chartData} options={options} />
      ) : (
        <p>Loading chart data...</p>
      )}
    </div>
  );
};

export default Triplebar;
