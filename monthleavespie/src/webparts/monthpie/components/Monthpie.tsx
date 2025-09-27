import * as React from 'react';
import styles from './Monthpie.module.scss';
import type { IMonthpieProps } from './IMonthpieProps';
import { sp } from "@pnp/sp/presets/all";
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

interface IMonthpieState {
  data: { name: string; value: number }[];
}

const COLORS = ['#0088FE', '#FF8042', '#00C49F'];

// Custom Legend Renderer
const renderLegend = (props: any) => {
  const { payload } = props;
  if (!payload) return null;
  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {payload.map((entry: any, index: number) => (
        <li key={`item-${index}`} style={{ color: entry.color, fontSize: "14px" }}>
          ● {entry.value} ({entry.payload?.name ?? 'Unknown'})
        </li>
      ))}
    </ul>
  );
};

export default class Monthpie extends React.Component<IMonthpieProps, IMonthpieState> {
  constructor(props: IMonthpieProps) {
    super(props);
    this.state = { data: [] };
  }

  public componentDidMount(): void {
    void this._fetchLeaveData();
  }

  private async _fetchLeaveData(): Promise<void> {
    try {
      if (!this.props.siteUrl) {
        console.error("siteUrl prop is missing!");
        return;
      }

      // Setup PnP JS for the target site
      sp.setup({
        sp: { baseUrl: this.props.siteUrl }
      });

      const now = new Date();
      const year = now.getFullYear();
      const month = now.getMonth();

      // Total days in current month
      const totalDays = new Date(year, month + 1, 0).getDate();

      // Count weekends
      let weekends = 0;
      for (let day = 1; day <= totalDays; day++) {
        const d = new Date(year, month, day);
        if (d.getDay() === 0 || d.getDay() === 6) weekends++;
      }

      // Fetch all holidays from Holidays list
      const holidays: { Title: string; Date: string }[] = await sp.web
        .lists.getByTitle("Holidays")
        .items.select("Title,Date")
        .get();

      // Count holidays in current month
      const festivalLeaves = holidays.filter(item => {
        const holidayDate = new Date(item.Date);
        return holidayDate.getFullYear() === year && holidayDate.getMonth() === month;
      }).length;

      const workingDays = totalDays - weekends - festivalLeaves;

      this.setState({
        data: [
          { name: 'Weekends', value: weekends },
          { name: 'Festival Leaves', value: festivalLeaves },
          { name: 'Working Days', value: workingDays }
        ]
      });

    } catch (error) {
      console.error("Could not fetch festival leaves:", error);
    }
  }

  public render(): React.ReactElement<IMonthpieProps> {
    return (
      <section className={styles.monthpie}>
        <h3>Current Month Overview</h3>
        {this.state.data.length > 0 ? (
          <PieChart width={400} height={400}>
            <Pie
              data={this.state.data}
              cx={200}
              cy={200}
              outerRadius={120}
              fill="#8884d8"
              dataKey="value"
              label
            >
              {this.state.data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend content={renderLegend} />
          </PieChart>
        ) : (
          <p>Loading chart...</p>
        )}
      </section>
    );
  }
}
