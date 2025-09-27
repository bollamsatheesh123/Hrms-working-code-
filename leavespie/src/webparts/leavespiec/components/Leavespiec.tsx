import * as React from 'react';
import styles from './Leavespiec.module.scss';
import type { ILeavespiecProps } from './ILeavespiecProps';
import { sp } from "@pnp/sp/presets/all";
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

interface ILeavespiecState {
  data: { name: string; value: number }[];
}

const COLORS = ['#0088FE', '#FF8042', '#00C49F'];

// ✅ Custom Legend Renderer (works with React 17 + Recharts v2)
const renderLegend = (props: any) => {
  const { payload } = props;
  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {payload.map((entry: any, index: number) => (
        <li key={`item-${index}`} style={{ color: entry.color, fontSize: "14px" }}>
          ● {entry.value}
        </li>
      ))}
    </ul>
  );
};

export default class Leavespiec extends React.Component<ILeavespiecProps, ILeavespiecState> {

  constructor(props: ILeavespiecProps) {
    super(props);
    this.state = { data: [] };
  }

  public componentDidMount(): void {
    this._fetchLeaveData();
  }

  private async _fetchLeaveData(): Promise<void> {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();

    const totalDays = new Date(year, month + 1, 0).getDate();

    let weekends = 0;
    for (let day = 1; day <= totalDays; day++) {
      const d = new Date(year, month, day);
      if (d.getDay() === 0 || d.getDay() === 6) weekends++;
    }

    const monthStr = (month + 1).toString().padStart(2, '0');
    const filterQuery = `LeaveType eq 'Festival' and startswith(LeaveDate,'${year}-${monthStr}')`;

    const festivalLeavesItems = await sp.web.lists.getByTitle("Leaves").items.filter(filterQuery).get();
    const festivalLeaves = festivalLeavesItems.length;

    const workingDays = totalDays - weekends - festivalLeaves;

    this.setState({
      data: [
        { name: 'Weekends', value: weekends },
        { name: 'Festival Leaves', value: festivalLeaves },
        { name: 'Working Days', value: workingDays }
      ]
    });
  }

  public render(): React.ReactElement<ILeavespiecProps> {
    return (
      <section className={styles.leavespiec}>
        <h3>Current Month Overview</h3>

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
          {/* ✅ Use custom renderer instead of direct <Legend /> */}
          <Legend content={renderLegend} />
        </PieChart>
      </section>
    );
  }
}
