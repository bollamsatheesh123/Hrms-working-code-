import * as React from 'react';
import styles from './GAccepted.module.scss';
import type { IGAcceptedProps } from './IGAcceptedProps';
import { sp } from '@pnp/sp/presets/all';
import GaugeChart from 'react-gauge-chart';

interface IGAcceptedState {
  acceptedCount: number;
  totalCount: number;
  loading: boolean;
  error?: string;
}

export default class GAccepted extends React.Component<IGAcceptedProps, IGAcceptedState> {
  constructor(props: IGAcceptedProps) {
    super(props);
    this.state = {
      acceptedCount: 0,
      totalCount: 0,
      loading: true,
      error: undefined
    };
  }

  public componentDidMount(): void {
    this._fetchStatusData();
  }

  private async _fetchStatusData(): Promise<void> {
    try {
      const items = await sp.web.lists.getByTitle('StatusList').items.select('Status').get();

      const total = items.length;
      const accepted = items.filter(i => i.Status === 'Accepted').length;

      this.setState({
        acceptedCount: accepted,
        totalCount: total,
        loading: false
      });
    } catch (error) {
      this.setState({
        loading: false,
        error: 'Error loading data'
      });
      console.error(error);
    }
  }

  public render(): React.ReactElement<IGAcceptedProps> {
    const { acceptedCount, totalCount, loading, error } = this.state;

    if (loading) {
      return <section className={styles.gaugeContainer}>Loading...</section>;
    }

    if (error) {
      return <section className={styles.gaugeContainer}>Error: {error}</section>;
    }

    const percentAccepted = totalCount === 0 ? 0 : acceptedCount / totalCount;

    return (
      <section className={styles.gaugeContainer}>
        <h3>Status Accepted</h3>
        <GaugeChart
          id="gaccepted-gauge"
          nrOfLevels={20}
          colors={['#00C49F', '#FFBB28']}  // green to orange
          arcWidth={0.3}
          percent={percentAccepted}
          textColor="#333"
          needleColor="#464A4F"
        />
        <div className={styles.gaugeText}>
          {acceptedCount} out of {totalCount} items Accepted ({(percentAccepted * 100).toFixed(1)}%)
        </div>
      </section>
    );
  }
}
