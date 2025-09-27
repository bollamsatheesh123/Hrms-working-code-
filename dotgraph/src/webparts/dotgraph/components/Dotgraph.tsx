

import * as React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, ChartOptions, ChartData } from 'chart.js';
import { sp } from '@pnp/sp/presets/all';  // Import PnP for SharePoint interaction
import { WebPartContext } from '@microsoft/sp-webpart-base';

ChartJS.register(ArcElement, Tooltip, Legend);  // Register Chart.js components

export interface IDotgraphProps {
  Siteurl: string;
  ListName: string;
  context: WebPartContext;
}

interface IState {
  data: ChartData<'doughnut'>;
  totalCount: number;
}

export default class Dotgraph extends React.Component<IDotgraphProps, IState> {
  constructor(props: IDotgraphProps) {
    super(props);
    this.state = {
      data: {
        labels: ['Accept', 'Pending', 'Submitted'],
        datasets: [
          {
            data: [0, 0, 0], // Default data
            backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
            hoverBackgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
          },
        ],
      },
      totalCount: 0,
    };
  }

  // Fetch data from SharePoint list
  async componentDidMount() {
    const { Siteurl, ListName } = this.props;

    // Set the Site URL for PnP
    sp.setup({
      sp: {
        baseUrl: Siteurl,  // Use the Site URL passed as a prop
      },
    });

    try {
      const items = await sp.web.lists.getByTitle(ListName).items.select('Status').get();

      const statusCounts = { Accepted: 0, Pending: 0, Submitted: 0 };

      // Count items for each status
      items.forEach((item: { Status: string }) => {
        if (item.Status === 'Accepted') statusCounts.Accepted++;
        if (item.Status === 'Pending') statusCounts.Pending++;
        if (item.Status === 'Submitted') statusCounts.Submitted++;
      });

      const totalCount = statusCounts.Accepted + statusCounts.Pending + statusCounts.Submitted;

      // Update chart data with the counts and total
      this.setState({
        data: {
          labels: ['Accepted', 'Pending', 'Submitted'],
          datasets: [
            {
              data: [statusCounts.Accepted, statusCounts.Pending, statusCounts.Submitted],
              backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
              hoverBackgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
            },
          ],
        },
        totalCount: totalCount,
      });
    } catch (error) {
      console.error('Error fetching status data:', error);
    }
  }

  // Custom plugin to draw total count in the center of the Doughnut chart
  private renderTotalCountPlugin = {
    id: 'totalCountPlugin',
    afterDatasetDraw: (chart: any) => {
      const { totalCount } = this.state;
      const ctx = chart.ctx;
      const centerX = chart.chartArea.left + (chart.chartArea.right - chart.chartArea.left) / 2;
      const centerY = chart.chartArea.top + (chart.chartArea.bottom - chart.chartArea.top) / 2;
      
      ctx.save();
      ctx.font = 'bold 16px Arial';
      ctx.fillStyle = '#333';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(totalCount.toString(), centerX, centerY);
      ctx.restore();
    },
  };

  render() {
    const options: ChartOptions<'doughnut'> = {
      responsive: true,
      plugins: {
        legend: {
          position: 'top',
        },
      },
    };

    return (
      <div style={{ width: '50%', height: '50%' }}>
        <h2>Status Counts</h2>
        <Doughnut
          data={this.state.data}
          options={options} // Pass options with the correct type
          plugins={[this.renderTotalCountPlugin]} // Register custom plugin
        />
      </div>
    );
  }
}
