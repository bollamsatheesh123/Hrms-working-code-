import * as React from 'react';
import { sp } from '@pnp/sp';
import { Doughnut } from 'react-chartjs-2'; // Import Doughnut from react-chartjs-2
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js'; // Import necessary Chart.js components

// Register the Chart.js components
ChartJS.register(ArcElement, CategoryScale, LinearScale, Tooltip, Legend);

// Define status choices (this is now strongly typed)
const statusChoices: ("Accepted" | "Pending" | "Submitted")[] = ["Accepted", "Pending", "Submitted"];

export default class Speedgraph extends React.Component<any, { counts: { Accepted: number; Pending: number; Submitted: number; } }> {
  constructor(props: any) {
    super(props);
    this.state = {
      counts: {
        Accepted: 0,
        Pending: 0,
        Submitted: 0
      }
    };
  }

  // Fetch the data after the component mounts
  public componentDidMount(): void {
    this._getListData();
  }

  // Function to get data from the SharePoint list
  private async _getListData() {
    try {
      const listItems = await sp.web.lists.getByTitle("YourListName").items.select("Status").get();
      const statusCounts: { Accepted: number; Pending: number; Submitted: number } = { Accepted: 0, Pending: 0, Submitted: 0 };

      // Count occurrences of each status
      listItems.forEach((item) => {
        if (item.Status && statusChoices.includes(item.Status as "Accepted" | "Pending" | "Submitted")) {
          statusCounts[item.Status as "Accepted" | "Pending" | "Submitted"]++;  // Type assertion here
        }
      });

      this.setState({ counts: statusCounts });
    } catch (error) {
      console.error("Error fetching list data", error);
    }
  }

  public render(): React.ReactElement<any> {
    const { counts } = this.state;

    // Doughnut Chart Data
    const data = {
      labels: ["Accepted", "Pending", "Submitted"],
      datasets: [
        {
          data: [counts.Accepted, counts.Pending, counts.Submitted], // Data points from state
          backgroundColor: ['#00FF00', '#FFFF00', '#FF0000'], // Color for each section
          borderColor: ['#00FF00', '#FFFF00', '#FF0000'], // Border color
          borderWidth: 1
        }
      ]
    };

    // Doughnut Chart Options
    const options = {
      responsive: true,
      plugins: {
        legend: {
          position: 'top' as const,
        },
        tooltip: {
          callbacks: {
            label: (tooltipItem: any) => {
              return `${tooltipItem.label}: ${tooltipItem.raw}`; // Custom label for tooltip
            }
          }
        }
      }
    };

    return (
      <section style={{ padding: '20px' }}>
        <h2>Doughnut Chart Dashboard</h2>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
          {/* Render the Doughnut Chart */}
          <Doughnut data={data} options={options} />
        </div>
      </section>
    );
  }
}
