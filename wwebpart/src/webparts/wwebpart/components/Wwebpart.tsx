
// import * as React from 'react';
// import { sp } from "@pnp/sp/presets/all"; // Import PnP for SharePoint calls
// import { IWwebpartProps } from './IWwebpartProps';
// import * as Highcharts from 'highcharts';
// import HighchartsReact from 'highcharts-react-official';
// import HighchartsMore from 'highcharts/highcharts-more';  // Needed for more chart types like gauge
// import SolidGauge from 'highcharts/modules/solid-gauge'; // Needed for solid gauge

// // Initialize Highcharts modules
// HighchartsMore(Highcharts);
// SolidGauge(Highcharts);

// // Define the structure for the counts (Task Status Counts)
// interface IStatusCounts {
//   accepted: number;
//   pending: number;
//   submitted: number;
// }

// export default class Wwebpart extends React.Component<IWwebpartProps, IStatusCounts> {
//   constructor(props: IWwebpartProps) {
//     super(props);
//     this.state = {
//       accepted: 0,
//       pending: 0,
//       submitted: 0
//     };
//   }

//   // Setup PnPjs with SPFx context and fetch data from SharePoint
//   public async componentDidMount(): Promise<void> {
//     // Setup PnPjs with SPFx context
//     sp.setup({
//       spfxContext: this.props.context, // Use the context from the props
//     });

//     try {
//       // Fetch items from SharePoint list based on ListName prop
//       const items = await sp.web.lists.getByTitle(this.props.ListName).items.select('Status').get();

//       const counts: IStatusCounts = { accepted: 0, pending: 0, submitted: 0 };

//       // Process the items to count statuses
//       items.forEach((item: { Status: string }) => {
//         switch (item.Status) {
//           case 'Accepted':
//             counts.accepted++;
//             break;
//           case 'Pending':
//             counts.pending++;
//             break;
//           case 'Submitted':
//             counts.submitted++;
//             break;
//           default:
//             break;
//         }
//       });

//       // Update state with the count of tasks for each status
//       this.setState(counts);

//     } catch (error) {
//       console.error('Error fetching data:', error);
//     }
//   }

//   // Generate the options for the solid gauge charts
//   private getGaugeOptions(label: string, value: number): Highcharts.Options {
//     return {
//       chart: { type: 'solidgauge', height: 250 },
//       title: { text: label },
//       pane: {
//         center: ['50%', '85%'],
//         size: '140%',
//         startAngle: -90,
//         endAngle: 90,
//         background: [{
//           backgroundColor: '#EEE',
//           innerRadius: '60%',
//           outerRadius: '100%',
//           shape: 'arc'
//         }]
//       },
//       tooltip: { enabled: false },
//       yAxis: {
//         min: 0,
//         max: 100,
//         title: { text: 'Tasks' },
//         stops: [
//           [0.3, '#DF5353'],  // Red for low
//           [0.7, '#DDDF0D'],  // Yellow for medium
//           [1.0, '#55BF3B']   // Green for high
//         ],
//         lineWidth: 0,
//         tickPositions: []  // Remove ticks for a clean gauge
//       },
//       series: [{
//         name: label,
//         type: 'solidgauge',
//         data: [value],
//         dataLabels: {
//           format: '<div style="text-align:center"><span style="font-size:25px">{y}</span><br/><span style="font-size:12px;opacity:0.4">tasks</span></div>'
//         }
//       }]
//     };
//   }

//   // Render the component
//   public render(): React.ReactElement<IWwebpartProps> {
//     const { accepted, pending, submitted } = this.state;

//     return (
//       <section>
//         <h2>Task Status Dashboard</h2>
//         <div style={{ display: 'flex', gap: '20px', justifyContent: 'space-around' }}>
//           {/* Render a gauge chart for each task status */}
//           <HighchartsReact highcharts={Highcharts} options={this.getGaugeOptions('Accepted', accepted)} />
//           <HighchartsReact highcharts={Highcharts} options={this.getGaugeOptions('Pending', pending)} />
//           <HighchartsReact highcharts={Highcharts} options={this.getGaugeOptions('Submitted', submitted)} />
//         </div>
//       </section>
//     );
//   }
// }





import * as React from 'react';
import { sp } from "@pnp/sp/presets/all"; // Import PnP for SharePoint calls
import { IWwebpartProps } from './IWwebpartProps';
import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import HighchartsMore from 'highcharts/highcharts-more'; // Import the highcharts-more module
import SolidGauge from 'highcharts/modules/solid-gauge'; // Import the solid-gauge module

// Initialize Highcharts modules
HighchartsMore(Highcharts); // Initialize highcharts-more module
SolidGauge(Highcharts); // Initialize solid-gauge module

interface IStatusCounts {
  accepted: number;
  pending: number;
  submitted: number;
}

export default class Wwebpart extends React.Component<IWwebpartProps, IStatusCounts> {
  constructor(props: IWwebpartProps) {
    super(props);
    this.state = {
      accepted: 0,
      pending: 0,
      submitted: 0
    };
  }

  public async componentDidMount(): Promise<void> {
    // Setup PnPjs with SPFx context
    sp.setup({
      spfxContext: this.props.context,
    });

    try {
      const items = await sp.web.lists.getByTitle(this.props.ListName).items.select('Status').get();
      const counts: IStatusCounts = { accepted: 0, pending: 0, submitted: 0 };

      items.forEach((item: { Status: string }) => {
        switch (item.Status) {
          case 'Accepted':
            counts.accepted++;
            break;
          case 'Pending':
            counts.pending++;
            break;
          case 'Submitted':
            counts.submitted++;
            break;
          default:
            break;
        }
      });

      this.setState(counts);

    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }

  private getGaugeOptions(label: string, value: number): Highcharts.Options {
    return {
      chart: { type: 'solidgauge', height: 250 },
      title: { text: label },
      pane: {
        center: ['50%', '85%'],
        size: '140%',
        startAngle: -90,
        endAngle: 90,
        background: [{
          backgroundColor: '#EEE',
          innerRadius: '60%',
          outerRadius: '100%',
          shape: 'arc'
        }]
      },
      tooltip: { enabled: false },
      yAxis: {
        min: 0,
        max: 100,
        title: { text: 'Tasks' },
        stops: [
          [0.3, '#DF5353'],  // Red for low
          [0.7, '#DDDF0D'],  // Yellow for medium
          [1.0, '#55BF3B']   // Green for high
        ],
        lineWidth: 0,
        tickPositions: []  // Remove ticks for a clean gauge
      },
      series: [{
        name: label,
        type: 'solidgauge',
        data: [value],
        dataLabels: {
          format: '<div style="text-align:center"><span style="font-size:25px">{y}</span><br/><span style="font-size:12px;opacity:0.4">tasks</span></div>'
        }
      }]
    };
  }

  public render(): React.ReactElement<IWwebpartProps> {
    const { accepted, pending, submitted } = this.state;

    return (
      <section>
        <h2>Task Status Dashboard</h2>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'space-around' }}>
          <HighchartsReact highcharts={Highcharts} options={this.getGaugeOptions('Accepted', accepted)} />
          <HighchartsReact highcharts={Highcharts} options={this.getGaugeOptions('Pending', pending)} />
          <HighchartsReact highcharts={Highcharts} options={this.getGaugeOptions('Submitted', submitted)} />
        </div>
      </section>
    );
  }
}
