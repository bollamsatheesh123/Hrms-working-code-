import * as React from 'react';
import styles from './Incidentnew.module.scss';
import type { IIncidentnewProps } from './IIncidentnewProps';
import GaugeChart from 'react-gauge-chart';
import { sp } from "@pnp/sp/presets/all";

export interface IIncidentnewState {
  totalCount: number;
  newCount: number;
  loading: boolean;
  error: string | null;
}

export default class Incidentnew extends React.Component<IIncidentnewProps, IIncidentnewState> {
  constructor(props: IIncidentnewProps) {
    super(props);
    this.state = {
      totalCount: 0,
      newCount: 0,
      loading: true,
      error: null
    };
  }

  public async componentDidMount(): Promise<void> {
    try {
      sp.setup({ spfxContext: this.props.context }); // ✅ Setup PnP

      const currentUserEmail = this.props.context.pageContext.user.email;

      const items = await sp.web.lists.getByTitle("incidents1")
        .items
        .filter(`ReportedBy/Email eq '${currentUserEmail}'`)
        .select("status")
        .expand("ReportedBy")
        .get();

      const totalCount = items.length;
      const newCount = items.filter(item => item.status === "New").length;

      this.setState({ totalCount, newCount, loading: false });
    } catch (error) {
      this.setState({ error: (error as Error).message, loading: false });
    }
  }

  public render(): React.ReactElement<IIncidentnewProps> {
    const { totalCount, newCount, loading, error } = this.state;
    const percent = totalCount === 0 ? 0 : newCount / totalCount;

    return (
      <section className={styles.incidentnew}>
        <h2>📊 Incident Status Overview</h2>

        {loading && <p>Loading data...</p>}
        {error && <p style={{ color: 'red' }}>Error: {error}</p>}

        {!loading && !error && (
          <>
            <GaugeChart
              id="incident-gauge"
              nrOfLevels={20}
              percent={percent}
              textColor="#000"
              needleColor="#345243"
              colors={["#FF5F6D", "#FFC371"]}
            />
            <p><strong>New:</strong> {newCount} / <strong>Total:</strong> {totalCount}</p>
          </>
        )}
      </section>
    );
  }
}
