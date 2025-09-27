import * as React from 'react';
import styles from './Gaugetwo.module.scss';
import type { IGaugetwoProps } from './IGaugetwoProps';
import GaugeChart from 'react-gauge-chart';

export interface IGaugetwoState {
  weekendCount: number;
  totalDays: number;
}

export default class Gaugetwo extends React.Component<IGaugetwoProps, IGaugetwoState> {
  constructor(props: IGaugetwoProps) {
    super(props);

    this.state = {
      weekendCount: 0,
      totalDays: 0
    };
  }

  public componentDidMount(): void {
    this.calculateWeekends();
  }

  private calculateWeekends(): void {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth(); // 0-based
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    let weekends = 0;
    for (let d = 1; d <= daysInMonth; d++) {
      const day = new Date(year, month, d).getDay();
      if (day === 0 || day === 6) {
        weekends++;
      }
    }

    this.setState({ weekendCount: weekends, totalDays: daysInMonth });
  }

  public render(): React.ReactElement<IGaugetwoProps> {
    const { weekendCount, totalDays } = this.state;
    const percent = totalDays > 0 ? weekendCount / totalDays : 0;

    return (
      <section className={styles.gaugetwo}>
        <div style={{ width: "100%", textAlign: "center" }}>
          <h2>Weekend Days This Month</h2>
          <GaugeChart
            id="weekend-gauge"
            nrOfLevels={20}
            percent={percent}
            colors={["#00C49F", "#FF8042"]}
            arcWidth={0.3}
            arcsLength={[percent, 1 - percent]}
            arcPadding={0.02}
            textColor="#000"
            needleColor="#000"
            needleBaseColor="#000"
            style={{ width: "100%" }}
          />
          <h3>{weekendCount} weekends</h3>
        </div>
      </section>
    );
  }
}
