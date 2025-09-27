// import * as React from 'react';
// import styles from './Pieleaves.module.scss';
// import type { IPieleavesProps } from './IPieleavesProps';


// export default class Pieleaves extends React.Component<IPieleavesProps> {
//   public render(): React.ReactElement<IPieleavesProps> {
//     const {
      
//     } = this.props;

//     return (
//       <section >
        
//       </section>
//     );
//   }
// }



// File: Pieleaves.tsx
import * as React from 'react';
import styles from './Pieleaves.module.scss';
import type { IPieleavesProps } from './IPieleavesProps';
import { sp } from '@pnp/sp/presets/all';
import GaugeChart from 'react-gauge-chart';

export interface IPieleavesState {
  loading: boolean;
  sickLeaves: number | null;
  userName: string | null;
  error: string | null;
}

export default class Pieleaves extends React.Component<IPieleavesProps, IPieleavesState> {

  constructor(props: IPieleavesProps) {
    super(props);
    this.state = {
      loading: true,
      sickLeaves: null,
      userName: null,
      error: null
    };
  }

  public async componentDidMount(): Promise<void> {
    try {
      const currentUser = await sp.web.currentUser.get();
      const userEmail = currentUser.Email;
      const userTitle = currentUser.Title;

      this.setState({ userName: userTitle });

      const list = sp.web.lists.getByTitle('leavespiechart');
      let items: any[] = [];

      try {
        // Person/Group lookup
        items = await list.items
          .select('Id', 'Sickleaves', 'Employename/Title', 'Employename/EMail')
          .expand('Employename')
          .filter(`Employename/EMail eq '${userEmail}'`)
          .get();
      } catch (e) {
        items = [];
      }

      if (items.length === 0) {
        // Fallback by Title (if Employename is plain text)
        items = await list.items
          .select('Id', 'Title', 'Sickleaves')
          .filter(`Title eq '${userTitle}'`)
          .get();
      }

      if (items.length > 0) {
        const val = items[0].Sickleaves;
        const num = typeof val === 'number' ? val : parseFloat(val) || 0;
        this.setState({ sickLeaves: num, loading: false });
      } else {
        this.setState({ sickLeaves: null, loading: false });
      }
    } catch (err) {
      console.error(err);
      this.setState({ error: 'Failed to fetch leave data.', loading: false });
    }
  }

  public render(): React.ReactElement<IPieleavesProps> {
    const { loading, sickLeaves, userName, error } = this.state;
    const maxLeaves = 12;
    const value = sickLeaves !== null ? Math.min(sickLeaves, maxLeaves) : 0;
    const percent = value / maxLeaves;

    return (
      <section className={styles.pieleaves}>
        <h3>{userName ? `${userName}'s Sick Leaves` : 'Sick Leaves'}</h3>

        {loading && <div className={styles.loadingText}>Loading...</div>}
        {error && <div className={styles.errorMessage}>{error}</div>}
        {!loading && !error && sickLeaves === null && <div>No record found.</div>}

        {!loading && !error && sickLeaves !== null && (
          <div className={styles.gaugeContainer}>
            <GaugeChart
              id="sick-leaves-gauge"
              nrOfLevels={100} // smooth arc
              arcsLength={[percent, 1 - percent]} // progress vs remaining
              colors={['#FF0000', '#4caf50']} // green fill + grey remaining
              // percent={percent}
              arcPadding={0.02}
              arcWidth={0.3}
              cornerRadius={3}
              animate={true}
              needleColor="#333"
              needleBaseColor="#666"
              // textColor="#000"
              style={{ width: '100%', height: 180 }}
            />
            <div className={styles.valueText}>
              {value} / {maxLeaves} Sick Leaves
            </div>
          </div>
        )}
      </section>
    );
  }
}
