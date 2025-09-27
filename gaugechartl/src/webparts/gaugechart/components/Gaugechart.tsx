import * as React from 'react';
import styles from './Gaugechart.module.scss';
import type { IGaugechartProps } from './IGaugechartProps';
import GaugeChart from 'react-gauge-chart';
import { sp } from "@pnp/sp/presets/all";

interface IGaugechartState {
  loading: boolean;
  leavesCount: number;
  targetLeaves: number;
}

export default class Gaugechart extends React.Component<IGaugechartProps, IGaugechartState> {
  constructor(props: IGaugechartProps) {
    super(props);
    this.state = {
      loading: true,
      leavesCount: 0,
      targetLeaves: 30, // maximum leaves for gauge
    };
  }

  componentDidMount() {
    if (this.props.siteUrl) {
      sp.setup({ sp: { baseUrl: this.props.siteUrl } });
    }
    this.fetchLeaves();
  }

  private async fetchLeaves() {
    try {
      const now = new Date();
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

      const items: any[] = await sp.web.lists.getByTitle('Holidays').items
        .filter(`Date ge datetime'${startOfMonth.toISOString()}' and Date le datetime'${endOfMonth.toISOString()}'`)
        .select('Id')
        .get();

      this.setState({
        leavesCount: items.length,
        loading: false
      });
    } catch (error) {
      console.error(error);
      this.setState({ loading: false });
    }
  }

  render() {
    const { leavesCount, targetLeaves, loading } = this.state;
    const percent = Math.min(leavesCount / targetLeaves, 1); // value between 0-1

    return (
      <section className={styles.gaugechart}>
        {/* Title above the gauge */}
        <h3>Festival Leaves of this Month</h3>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <GaugeChart
            id="leaves-gauge"
            nrOfLevels={20}
            arcsLength={[percent, 1 - percent]}
            colors={['#005a9e', '#d9e4f5']}
            percent={percent}
            arcPadding={0.02}
            textColor="#333"
            needleColor="#ff4d4f"
            needleBaseColor="#ff4d4f"
            animate={true}
            formatTextValue={() => `${leavesCount}`} // only display number of leaves
          />
        )}
      </section>
    );
  }
}
