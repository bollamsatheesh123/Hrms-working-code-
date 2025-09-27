// import * as React from 'react';
// //import styles from './HelloWorld.module.scss';
// import type { IHelloWorldProps } from './IHelloWorldProps';
// //import { escape } from '@microsoft/sp-lodash-subset';

// export default class HelloWorld extends React.Component<IHelloWorldProps> {
//   public render(): React.ReactElement<IHelloWorldProps> {


//     return (
//       <section >
        
//       </section>
//     );
//   }
// }


// import * as React from 'react';
// import { IHelloWorldProps } from './IHelloWorldProps';
// import { sp } from '@pnp/sp/presets/all';
// import { ChartControl, ChartType } from '@pnp/spfx-controls-react/lib/ChartControl';
// //import { spfi, SPFI } from '@pnp/sp';
// //import { getSP } from '../pnpjsConfig'; // We'll create this


// interface IStatusCounts {
//   Pending: number;
//   Reject: number;
//   Complete: number;
// }

// interface IHelloWorldState {
//   statusCounts: IStatusCounts;
//   loading: boolean;
//   errorMessage: string;
// }

// export default class HelloWorld extends React.Component<IHelloWorldProps, IHelloWorldState> {
//   constructor(props: IHelloWorldProps) {
//     super(props);

//     this.state = {
//       statusCounts: {
//         Pending: 0,
//         Reject: 0,
//         Complete: 0
//       },
//       loading: true,
//       errorMessage: ''
//     };

//     sp.setup({ spfxContext: this.props.context });
//   }

//   public async componentDidMount(): Promise<void> {
//     try {
//       const items = await sp.web.lists.getByTitle(this.props.ListName).items.select('Status').get();

//       const counts: IStatusCounts = {
//         Pending: 0,
//         Reject: 0,
//         Complete: 0
//       };

//       items.forEach(item => {
//         switch (item.Status) {
//           case 'Pending':
//             counts.Pending++;
//             break;
//           case 'Reject':
//             counts.Reject++;
//             break;
//           case 'Complete':
//             counts.Complete++;
//             break;
//         }
//       });

//       this.setState({ statusCounts: counts, loading: false });
//     } catch (error) {
//       console.error('Error fetching list items:', error);
//       this.setState({
//         errorMessage: 'Failed to load data from SharePoint list.',
//         loading: false
//       });
//     }
//   }

//   private getChartData(): any {
//     const { Pending, Reject, Complete } = this.state.statusCounts;

//     return {
//       labels: ['Pending', 'Reject', 'Complete'],
//       datasets: [
//         {
//           data: [Pending, Reject, Complete],
//           backgroundColor: ['#ffc107', '#dc3545', '#28a745'], // yellow, red, green
//           hoverOffset: 10
//         }
//       ]
//     };
//   }

//   public render(): React.ReactElement<IHelloWorldProps> {
//     const { loading, errorMessage } = this.state;

//     return (
//       <section style={{ padding: 20, maxWidth: 600, margin: '0 auto' }}>
//         <h2>Status Pie Chart</h2>

//         {loading && <p>Loading chart...</p>}
//         {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}

//         {!loading && !errorMessage && (
//           <ChartControl
//             type={ChartType.Pie}
//             data={this.getChartData()}
//             options={{
//               responsive: true,
//               plugins: {
//                 legend: {
//                   position: 'bottom'
//                 }
//               }
//             }}
//           />
//         )}
//       </section>
//     );
//   }
// }

// import * as React from 'react';
// import { IHelloWorldProps } from './IHelloWorldProps';
// import { ChartControl, ChartType } from '@pnp/spfx-controls-react/lib/ChartControl';
// import { getSP } from './pnpjsConfig'; // Assuming this file is configured properly to get SPFI

// interface IStatusCounts {
//   Pending: number;
//   Reject: number;
//   Complete: number;
// }

// interface IHelloWorldState {
//   statusCounts: IStatusCounts;
//   loading: boolean;
//   errorMessage: string;
// }

// export default class HelloWorld extends React.Component<IHelloWorldProps, IHelloWorldState> {
//   private _sp: any;  // SPFI type

//   constructor(props: IHelloWorldProps) {
//     super(props);

//     this.state = {
//       statusCounts: {
//         Pending: 0,
//         Reject: 0,
//         Complete: 0
//       },
//       loading: true,
//       errorMessage: ''
//     };

//     // Initializing SP context
//     this._sp = getSP(this.props.context);
//   }

//   // Fetch status counts from SharePoint list
//   public async componentDidMount(): Promise<void> {
//     try {
//       const items = await this._sp.web.lists.getByTitle(this.props.ListName).items.select('Status').get();

//       const counts: IStatusCounts = {
//         Pending: 0,
//         Reject: 0,
//         Complete: 0
//       };

//       // Count the occurrences of each status
//       items.forEach((item: { Status: string }) => {
//         switch (item.Status) {
//           case 'Pending':
//             counts.Pending++;
//             break;
//           case 'Reject':
//             counts.Reject++;
//             break;
//           case 'Complete':
//             counts.Complete++;
//             break;
//         }
//       });

//       // Set state to update counts and stop loading
//       this.setState({ statusCounts: counts, loading: false });
//     } catch (error) {
//       console.error('Error fetching list items:', error);
//       this.setState({
//         errorMessage: 'Failed to load data from SharePoint list.',
//         loading: false
//       });
//     }
//   }

//   // Return the chart data for the Pie chart
//   private getChartData(): any {
//     const { Pending, Reject, Complete } = this.state.statusCounts;

//     return {
//       labels: ['Pending', 'Reject', 'Complete'],
//       datasets: [
//         {
//           data: [Pending, Reject, Complete],
//           backgroundColor: ['#ffc107', '#dc3545', '#28a745'], // Yellow, Red, Green
//           hoverOffset: 10
//         }
//       ]
//     };
//   }

//   // Render the component with the chart
//   public render(): React.ReactElement<IHelloWorldProps> {
//     const { loading, errorMessage } = this.state;

//     return (
//       <section style={{ padding: 20, maxWidth: 600, margin: '0 auto' }}>
//         <h2>Status Pie Chart</h2>

//         {loading && <p>Loading chart...</p>}
//         {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}

//         {!loading && !errorMessage && (
//           <ChartControl
//             type={ChartType.Pie}
//             data={this.getChartData()}
//             options={{
//               responsive: true,
//               plugins: {
//                 legend: {
//                   position: 'bottom'
//                 }
//               }
//             }}
//           />
//         )}
//       </section>
//     );
//   }
// }

import * as React from 'react';
import { IHelloWorldProps } from './IHelloWorldProps';
import { ChartControl, ChartType } from '@pnp/spfx-controls-react/lib/ChartControl';

import { sp } from "@pnp/sp/presets/all";
//import { WebPartContext } from '@microsoft/sp-webpart-base';

interface IStatusCounts {
  Pending: number;
  Rejected: number;
  Complete: number;
}

interface IHelloWorldState {
  statusCounts: IStatusCounts;
  loading: boolean;
  errorMessage: string;
}

export default class HelloWorld extends React.Component<IHelloWorldProps, IHelloWorldState> {
  constructor(props: IHelloWorldProps) {
    super(props);

    this.state = {
      statusCounts: {
        Pending: 0,
        Rejected: 0,
        Complete: 0
      },
      loading: true,
      errorMessage: ''
    };

    // Set up PnP context
    sp.setup({
      spfxContext: this.props.context
    });
  }

  public async componentDidMount(): Promise<void> {
    try {
      // Fetch list items from SharePoint
      const items = await sp.web.lists.getByTitle('EmployeeList').items.select('Status').get();

      const counts: IStatusCounts = {
        Pending: 0,
        Rejected: 0,
        Complete: 0
      };

      items.forEach((item: { Status: string }) => {
        switch (item.Status) {
          case 'Pending':
            counts.Pending++;
            break;
          case 'Rejected':
            counts.Rejected++;
            break;
          case 'Complete':
            counts.Complete++;
            break;
        }
      });

      this.setState({ statusCounts: counts, loading: false });
    } catch (error) {
      console.error('Error fetching list items:', error);
      this.setState({
        errorMessage: 'Failed to load data from SharePoint list.',
        loading: false
      });
    }
  }

  private getChartData(): any {
    const { Pending, Rejected, Complete } = this.state.statusCounts;

    return {
      labels: ['Pending', 'Rejected', 'Complete'],
      datasets: [
        {
          data: [Pending, Rejected, Complete],
          backgroundColor: ['#ffc107', '#dc3545', '#28a745'], // Yellow, Red, Green
          hoverOffset: 10
        }
      ]
    };
  }

  public render(): React.ReactElement<IHelloWorldProps> {
    const { loading, errorMessage } = this.state;

    return (
      <section style={{ padding: 20, maxWidth: 600, margin: '0 auto' }}>
        <h2>Status Pie Chart</h2>

        {loading && <p>Loading chart...</p>}
        {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}

        {!loading && !errorMessage && (
          <ChartControl
            type={ChartType.Pie}
            data={this.getChartData()}
            options={{
              responsive: true,
              plugins: {
                legend: {
                  position: 'bottom'
                }
              }
            }}
          />
        )}
        <p>Data updated dynamically</p>
      </section>
      
    );
  }
}
