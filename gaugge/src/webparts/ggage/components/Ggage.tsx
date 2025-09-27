import * as React from 'react';
import styles from './Ggage.module.scss';
import type { IGgageProps } from './IGgageProps';
import GaugeChart from 'react-gauge-chart';

interface IGgageState {
  submittedCount: number;
  totalCount: number;
  loading: boolean;
}

export default class Ggage extends React.Component<IGgageProps, IGgageState> {
  constructor(props: IGgageProps) {
    super(props);
    this.state = {
      submittedCount: 0,
      totalCount: 0,
      loading: true
    };
  }

  componentDidMount() {
    this._fetchStatusData();
  }

  private _fetchStatusData(): void {
    this.props.sp.web.lists.getByTitle('StatusList').items.select('Status').get()
      .then((items: any[]) => {
        const submittedItems = items.filter(item => item.Status === 'Submitted');
        this.setState({
          submittedCount: submittedItems.length,
          totalCount: items.length,
          loading: false
        });
      })
      .catch((error) => {
        console.error("Error fetching items: ", error);
        this.setState({ loading: false });
      });
  }

  public render(): React.ReactElement<IGgageProps> {
    const { submittedCount, totalCount, loading } = this.state;

    if (loading) {
      return <div className={styles.ggage}>Loading data...</div>;
    }

    const percent = totalCount > 0 ? submittedCount / totalCount : 0;

    return (
      <section className={styles.ggage}>
        <h3>Submitted files Status</h3>
        <GaugeChart
          id="gauge-chart"
          nrOfLevels={20}
          percent={percent}
          textColor="#000"
          animate={true}
        />
        <p>{submittedCount} of {totalCount} items submitted</p>
      </section>
    );
  }
}
