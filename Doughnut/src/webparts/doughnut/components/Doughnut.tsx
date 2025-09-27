import * as React from 'react';
import { sp } from '@pnp/sp';
import Chart from 'chart.js/auto';
import type { IDoughnutProps } from './IDoughnutProps';

interface IStatusCounts {
  accept: number;
  pending: number;
  submitted: number;
}

export default class Doughnut extends React.Component<IDoughnutProps, IStatusCounts> {
  
  constructor(props: IDoughnutProps) {
    super(props);
    // Initializing the state with the count of statuses
    this.state = { accept: 0, pending: 0, submitted: 0 };
  }

  // Fetch the data from the SharePoint list when the component is mounted
  public async componentDidMount() {
    // Fetch the items from the WorkStatus list
    const statuses = await sp.web.lists.getByTitle('WorkStatus').items.select('Status').get();

    // Initialize counts for each status
    let accept = 0, pending = 0, submitted = 0;

    // Count the occurrences of each status
    statuses.forEach((item: { Status: string }) => {
      switch (item.Status) {
        case 'Accept':
          accept++;
          break;
        case 'Pending':
          pending++;
          break;
        case 'Submitted':
          submitted++;
          break;
        default:
          break;
      }
    });

    // Update the state with the counted values
    this.setState({ accept, pending, submitted }, () => {
      // After the state is updated, render the chart
      this.renderChart();
    });
  }

  // Render the Doughnut chart using Chart.js
  private renderChart() {
    const { accept, pending, submitted } = this.state;

    // Get the canvas context for Chart.js
    const ctx = document.getElementById('doughnutChart') as HTMLCanvasElement;

    // Check if context exists (in case of rendering issues)
    if (ctx) {
      new Chart(ctx, {
        type: 'doughnut', // Specify doughnut chart type
        data: {
          labels: ['Accept', 'Pending', 'Submitted'], // Labels for chart
          datasets: [{
            data: [accept, pending, submitted], // Data for each label
            backgroundColor: ['#4CAF50', '#FFC107', '#2196F3'], // Colors for each status
          }],
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              position: 'top',
            },
            tooltip: {
              callbacks: {
                label: (context) => `${context.label}: ${context.raw} items`,
              },
            },
          },
        },
      });
    }
  }

  // Render method for the component
  public render(): React.ReactElement<IDoughnutProps> {
    return (
      <section style={{ textAlign: 'center' }}>
        <h2>Work Status Doughnut Chart</h2>
        <canvas id="doughnutChart" width="400" height="400"></canvas>
      </section>
    );
  }
}
