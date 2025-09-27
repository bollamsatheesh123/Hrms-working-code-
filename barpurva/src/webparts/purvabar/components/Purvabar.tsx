// adjust y axis 

// import * as React from 'react';
// import styles from './Purvabar.module.scss';
// import type { IPurvabarProps } from './IPurvabarProps';
// import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
// import { Chart, registerables } from 'chart.js';

// Chart.register(...registerables);

// interface IStatusCount {
//   [status: string]: number;
// }

// interface IPurvabarState {
//   statusCount: IStatusCount;
// }

// const STATUS_ORDER = [
//   'New', 'Closed',
//   'Pending l1', 'Pending l2', 'Pending l3', 'Pending l4',
//   'Rejected at l1', 'Rejected at l2', 'Rejected at l3', 'Rejected at l4'
// ];

// export default class Purvabar extends React.Component<IPurvabarProps, IPurvabarState> {
//   private chartRef: React.RefObject<HTMLCanvasElement>;
//   private chartInstance: Chart | null = null;

//   constructor(props: IPurvabarProps) {
//     super(props);
//     this.state = { statusCount: {} };
//     this.chartRef = React.createRef();
//   }

//   public componentDidMount(): void {
//     this.fetchListData();
//   }

//   public componentDidUpdate(_: any, prevState: IPurvabarState): void {
//     if (prevState.statusCount !== this.state.statusCount) {
//       this.renderChart();
//     }
//   }

//   private fetchListData = async (): Promise<void> => {
//     const url = `${this.props.siteUrl}/_api/web/lists/getbytitle('approvals listt')/items?$select=Status`;
//     const response: SPHttpClientResponse = await this.props.spHttpClient.get(url, SPHttpClient.configurations.v1);
//     const data = await response.json();

//     const counts: IStatusCount = {};

//     // Initialize all known statuses to 0
//     STATUS_ORDER.forEach(status => {
//       counts[status] = 0;
//     });

//     // Count occurrences
//     data.value.forEach((item: any) => {
//       const status: string = item.Status;
//       if (status && counts.hasOwnProperty(status)) {
//         counts[status]++;
//       }
//     });

//     this.setState({ statusCount: counts });
//   };

//   private renderChart(): void {
//     const { statusCount } = this.state;

//     if (!this.chartRef.current) return;

//     if (this.chartInstance) {
//       this.chartInstance.destroy();
//     }

//     const labels = STATUS_ORDER;
//     const values = labels.map(label => statusCount[label] || 0);

//     // Compute dynamic scale values
//     const maxValue = Math.max(...values, 10); // Default to 10 if all values are 0
//     const stepSize = Math.ceil(maxValue / 5); // Divide scale into 5 steps
//     const suggestedMax = Math.ceil((maxValue + stepSize) / stepSize) * stepSize;

//     const backgroundColors = [
//       '#4dc9f6', '#f67019', '#f53794', '#537bc4', '#acc236',
//       '#166a8f', '#00a950', '#58595b', '#8549ba', '#ffc107'
//     ];

//     this.chartInstance = new Chart(this.chartRef.current, {
//       type: 'bar',
//       data: {
//         labels,
//         datasets: [{
//           label: 'Approval Status Count',
//           data: values,
//           backgroundColor: backgroundColors,
//           borderColor: backgroundColors,
//           borderWidth: 1
//         }]
//       },
//       options: {
//         responsive: true,
//         plugins: {
//           legend: { display: false }
//         },
//         scales: {
//           y: {
//             beginAtZero: true,
//             ticks: {
//               stepSize: stepSize,
//               precision: 0
//             },
//             suggestedMax: suggestedMax
//           }
//         }
//       }
//     });
//   }

//   public render(): React.ReactElement<IPurvabarProps> {
//     return (
//       <section className={styles.purvabar}>
//         <h3>Status Count (Approvals List)</h3>
//         <canvas ref={this.chartRef}></canvas>
//       </section>
//     );
//   }
// }



// correct code

import * as React from 'react';
import styles from './Purvabar.module.scss';
import type { IPurvabarProps } from './IPurvabarProps';
import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

interface IStatusCount {
  [status: string]: number;
}

interface IPurvabarState {
  statusCount: IStatusCount;
}

const STATUS_ORDER = [
  'New', 'Closed',
  'Pending l1', 'Pending l2', 'Pending l3', 'Pending l4',
  'Rejected at l1', 'Rejected at l2', 'Rejected at l3', 'Rejected at l4'
];

export default class Purvabar extends React.Component<IPurvabarProps, IPurvabarState> {
  private chartRef: React.RefObject<HTMLCanvasElement>;
  private chartInstance: Chart | null = null;

  constructor(props: IPurvabarProps) {
    super(props);
    this.state = { statusCount: {} };
    this.chartRef = React.createRef();
  }

  public componentDidMount(): void {
    this.fetchListData();
  }

  public componentDidUpdate(_: any, prevState: IPurvabarState): void {
    if (prevState.statusCount !== this.state.statusCount) {
      this.renderChart();
    }
  }

  private fetchListData = async (): Promise<void> => {
    const url = `${this.props.siteUrl}/_api/web/lists/getbytitle('approvals listt')/items?$select=Status`;
    const response: SPHttpClientResponse = await this.props.spHttpClient.get(url, SPHttpClient.configurations.v1);
    const data = await response.json();

    const counts: IStatusCount = {};

    // Initialize all known statuses to 0
    STATUS_ORDER.forEach(status => {
      counts[status] = 0;
    });

    // Count occurrences
    data.value.forEach((item: any) => {
      const status: string = item.Status;
      if (status && counts.hasOwnProperty(status)) {
        counts[status]++;
      }
    });

    this.setState({ statusCount: counts });
  };

  private renderChart(): void {
    const { statusCount } = this.state;

    if (!this.chartRef.current) return;

    if (this.chartInstance) {
      this.chartInstance.destroy();
    }

    const labels = STATUS_ORDER;
    const values = labels.map(label => statusCount[label] || 0);

    const backgroundColors = [
      '#4dc9f6', '#f67019', '#f53794', '#537bc4', '#acc236',
      '#166a8f', '#00a950', '#58595b', '#8549ba', '#ffc107'
    ];

    const borderColors = backgroundColors;

    this.chartInstance = new Chart(this.chartRef.current, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: 'Approval Status Count',
          data: values,
          backgroundColor: backgroundColors,
          borderColor: borderColors,
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              precision: 0
            }
          }
        }
      }
    });
  }

  public render(): React.ReactElement<IPurvabarProps> {
    return (
      <section className={styles.purvabar}>
        <h3>Status Count (Approvals List)</h3>
        <canvas ref={this.chartRef}></canvas>
      </section>
    );
  }
}


//bar success but same color

// import * as React from 'react';
// import styles from './Purvabar.module.scss';
// import type { IPurvabarProps } from './IPurvabarProps';
// import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
// import { Chart, registerables } from 'chart.js';

// Chart.register(...registerables);

// interface IStatusCount {
//   [status: string]: number;
// }

// interface IPurvabarState {
//   statusCount: IStatusCount;
// }

// const STATUS_ORDER = [
//   'New', 'Closed',
//   'Pending l1', 'Pending l2', 'Pending l3', 'Pending l4',
//   'Rejected at l1', 'Rejected at l2', 'Rejected at l3', 'Rejected at l4'
// ];

// export default class Purvabar extends React.Component<IPurvabarProps, IPurvabarState> {
//   private chartRef: React.RefObject<HTMLCanvasElement>;
//   private chartInstance: Chart | null = null;

//   constructor(props: IPurvabarProps) {
//     super(props);
//     this.state = { statusCount: {} };
//     this.chartRef = React.createRef();
//   }

//   public componentDidMount(): void {
//     this.fetchListData();
//   }

//   public componentDidUpdate(prevProps: IPurvabarProps, prevState: IPurvabarState): void {
//     if (prevState.statusCount !== this.state.statusCount) {
//       this.renderChart();
//     }
//   }

//   private fetchListData = async (): Promise<void> => {
//     const url = `${this.props.siteUrl}/_api/web/lists/getbytitle('approvals listt')/items?$select=Status`;
//     const response: SPHttpClientResponse = await this.props.spHttpClient.get(url, SPHttpClient.configurations.v1);
//     const data = await response.json();

//     const counts: IStatusCount = {};

//     // Initialize counts with all statuses at 0
//     STATUS_ORDER.forEach(status => {
//       counts[status] = 0;
//     });

//     data.value.forEach((item: any) => {
//       const status: string = item.Status;
//       if (status && counts.hasOwnProperty(status)) {
//         counts[status]++;
//       }
//     });

//     this.setState({ statusCount: counts });
//   };

//   private renderChart(): void {
//     const { statusCount } = this.state;

//     if (!this.chartRef.current) return;

//     if (this.chartInstance) {
//       this.chartInstance.destroy();
//     }

//     const labels = STATUS_ORDER;
//     const values = labels.map(label => statusCount[label] || 0);

//     this.chartInstance = new Chart(this.chartRef.current, {
//       type: 'bar',
//       data: {
//         labels,
//         datasets: [{
//           label: 'Approval Status Count',
//           data: values,
//           backgroundColor: 'rgba(54, 162, 235, 0.6)',
//           borderColor: 'rgba(54, 162, 235, 1)',
//           borderWidth: 1
//         }]
//       },
//       options: {
//         responsive: true,
//         plugins: {
//           legend: {
//             display: true
//           }
//         },
//         scales: {
//           y: {
//             beginAtZero: true,
//             ticks: {
//               precision: 0
//             }
//           }
//         }
//       }
//     });
//   }

//   public render(): React.ReactElement<IPurvabarProps> {
//     return (
//       <section className={styles.purvabar}>
//         <h3>Status Count (Approvals List)</h3>
//         <canvas ref={this.chartRef}></canvas>
//       </section>
//     );
//   }
// }



// import * as React from 'react';
// import styles from './Purvabar.module.scss';
// import type { IPurvabarProps } from './IPurvabarProps';
// import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
// import { Chart, registerables } from 'chart.js';

// Chart.register(...registerables);

// interface IStatusCount {
//   [status: string]: number;
// }

// interface IPurvabarState {
//   statusCount: IStatusCount;
// }

// export default class Purvabar extends React.Component<IPurvabarProps, IPurvabarState> {
//   private chartRef: React.RefObject<HTMLCanvasElement>;
//   private chartInstance: Chart | null = null;

//   constructor(props: IPurvabarProps) {
//     super(props);
//     this.state = { statusCount: {} };
//     this.chartRef = React.createRef();
//   }

//   public componentDidMount(): void {
//     this.fetchListData();
//   }

//   public componentDidUpdate(prevProps: IPurvabarProps, prevState: IPurvabarState): void {
//     if (prevState.statusCount !== this.state.statusCount) {
//       this.renderChart();
//     }
//   }

//   private fetchListData = async (): Promise<void> => {
//     const url = `${this.props.siteUrl}/_api/web/lists/getbytitle('approvals list')/items?$select=Status`;
//     const response: SPHttpClientResponse = await this.props.spHttpClient.get(url, SPHttpClient.configurations.v1);
//     const data = await response.json();

//     const counts: IStatusCount = {};
//     data.value.forEach((item: any) => {
//       const status = item.Status;
//       if (status) {
//         counts[status] = (counts[status] || 0) + 1;
//       }
//     });

//     this.setState({ statusCount: counts });
//   };

//   private renderChart(): void {
//     const { statusCount } = this.state;

//     if (!this.chartRef.current) return;

//     if (this.chartInstance) {
//       this.chartInstance.destroy();
//     }

//     this.chartInstance = new Chart(this.chartRef.current, {
//       type: 'bar',
//       data: {
//         labels: Object.keys(statusCount),
//         datasets: [{
//           label: 'Approval Status Count',
//           data: Object.keys(statusCount).map(key => statusCount[key]),
//           backgroundColor: 'rgba(75, 192, 192, 0.6)',
//           borderColor: 'rgba(75, 192, 192, 1)',
//           borderWidth: 1
//         }]
//       },
//       options: {
//         responsive: true,
//         plugins: {
//           legend: {
//             display: true
//           }
//         },
//         scales: {
//           y: {
//             beginAtZero: true,
//             ticks: {
//               precision: 0
//             }
//           }
//         }
//       }
//     });
//   }

//   public render(): React.ReactElement<IPurvabarProps> {
//     return (
//       <section className={styles.purvabar}>
//         <h3>Status Count (Approvals List)</h3>
//         <canvas ref={this.chartRef}></canvas>
//       </section>
//     );
//   }
// }

