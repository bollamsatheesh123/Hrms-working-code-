import * as React from 'react';
import styles from './Gpending.module.scss';
import type { IGpendingProps } from './IGpendingProps';
import GaugeChart from 'react-gauge-chart';

interface IGpendingState {
  pendingCount: number;
  totalCount: number;
  loading: boolean;
}

export default class Gpending extends React.Component<IGpendingProps, IGpendingState> {
  constructor(props: IGpendingProps) {
    super(props);
    this.state = {
      pendingCount: 0,
      totalCount: 0,
      loading: true
    };
  }

  componentDidMount() {
    this._loadPendingData();
  }

  private _loadPendingData(): void {
    this.props.sp.web.lists.getByTitle('StatusList').items.select('Status').get()
      .then((items: any[]) => {
        const pending = items.filter(item => item.Status === 'Pending').length;
        this.setState({
          pendingCount: pending,
          totalCount: items.length,
          loading: false
        });
      })
      .catch(error => {
        console.error('Error fetching list items:', error);
        this.setState({ loading: false });
      });
  }

  public render(): React.ReactElement<IGpendingProps> {
    const { pendingCount, totalCount, loading } = this.state;

    if (loading) {
      return <section className={styles.gpending}>Loading data...</section>;
    }

    const percent = totalCount > 0 ? pendingCount / totalCount : 0;

    return (
      <section className={styles.gpending}>
        <h3>Pending files Status</h3>
        <GaugeChart
          id="pending-gauge-chart"
          nrOfLevels={20}
          percent={percent}
          textColor="#000"
          formatTextValue={() => `${pendingCount} / ${totalCount}`}
          animate={true}
        />
        <p>{pendingCount} of {totalCount} items are Pending</p>
      </section>
    );
  }
}


// ./components/Gpending.tsx

// import * as React from 'react';
// import { sp } from '@pnp/sp';

// export interface IGpendingProps {
//   sp: typeof sp;
//   description: string;
// }

// interface IStatusCounts {
//   [status: string]: number;
// }

// const Gpending: React.FC<IGpendingProps> = ({ sp, description }) => {
//   const [percentages, setPercentages] = React.useState<Record<string, number>>({});
//   const [loading, setLoading] = React.useState<boolean>(true);

//   React.useEffect(() => {
//     async function fetchData() {
//       try {
//         // Get all items from your list (replace 'YourListTitle' with actual list title)
//         const items = await sp.web.lists.getByTitle('StatusList').items.select('Status').get();

//         // Count items per status
//         const counts: IStatusCounts = {};
//         items.forEach(item => {
//           const status = item.Status || 'Unknown';
//           counts[status] = (counts[status] || 0) + 1;
//         });

//         const total = items.length;
//         if (total === 0) {
//           setPercentages({});
//           setLoading(false);
//           return;
//         }

//         // Calculate percentages
//         const percents: Record<string, number> = {};
//         Object.keys(counts).forEach(status => {
//           percents[status] = parseFloat(((counts[status] / total) * 100).toFixed(2));
//         });

//         setPercentages(percents);
//       } catch (error) {
//         console.error('Error fetching list items:', error);
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchData();
//   }, [sp]);

//   if (loading) {
//     return <div>Loading...</div>;
//   }

//   if (Object.keys(percentages).length === 0) {
//     return <div>No items found.</div>;
//   }

//   return (
//     <div>
//       <h3>{description}</h3>
//       <ul>
//         {Object.entries(percentages).map(([status, percent]: [string, number]) => (
//           <li key={status}>
//             {status}: {percent}%
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default Gpending;
