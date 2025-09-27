import * as React from 'react';
import styles from './Gaugech.module.scss';
import { IGaugechProps } from './IGaugechProps';
import { sp } from '@pnp/sp/presets/all';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface IStatusCount {
  name: string;
  value: number;
  color: string;
}

const COLORS = ['#0088FE', '#FFBB28', '#FF8042'];
type StatusKey = 'Accepted' | 'Pending' | 'Submitted';

export default class Gaugech extends React.Component<IGaugechProps, { data: IStatusCount[] }> {
  constructor(props: IGaugechProps) {
    super(props);

    this.state = {
      data: [
        { name: 'Accepted', value: 0, color: COLORS[0] },
        { name: 'Pending', value: 0, color: COLORS[1] },
        { name: 'Submitted', value: 0, color: COLORS[2] },
      ],
    };
  }

  public componentDidMount(): void {
    sp.setup({ spfxContext: this.props.context });
    void this.loadData(); // avoid floating promise warning
  }

  private async loadData(): Promise<void> {
    try {
      const items = await sp.web.lists.getByTitle('StatusList').items.select('Status').get();

      const counts: Record<StatusKey, number> = {
        Accepted: 0,
        Pending: 0,
        Submitted: 0,
      };

      items.forEach((item) => {
        const status = item.Status as StatusKey;
        if (status in counts) {
          counts[status]++;
        }
      });

      this.setState({
        data: [
          { name: 'Accepted', value: counts.Accepted, color: COLORS[0] },
          { name: 'Pending', value: counts.Pending, color: COLORS[1] },
          { name: 'Submitted', value: counts.Submitted, color: COLORS[2] },
        ],
      });
    } catch (error) {
      console.error('Error loading list data:', error);
    }
  }

  private renderNeedle(cx: number, cy: number, radius: number, percent: number): React.ReactElement {
    const angle = 180 - (percent / 100) * 180; // Converts percent to angle on half circle
    const radian = (angle * Math.PI) / 180;
    const needleLength = radius * 0.85;

    const x = cx + needleLength * Math.cos(radian);
    const y = cy + needleLength * Math.sin(radian);

    return (
      <>
        <circle cx={cx} cy={cy} r={10} fill="#666" />
        <line
          x1={cx}
          y1={cy}
          x2={x}
          y2={y}
          stroke="#666"
          strokeWidth={3}
          strokeLinecap="round"
        />
      </>
    );
  }

  public render(): React.ReactElement<IGaugechProps> {
    const { data } = this.state;

    const totalValue = data.reduce((sum, entry) => sum + entry.value, 0);
    const acceptedPercent = totalValue > 0 ? (data[0].value / totalValue) * 100 : 0;

    const gaugeData = [
      { name: 'Accepted', value: acceptedPercent, color: COLORS[0] },
      { name: 'Remaining', value: 100 - acceptedPercent, color: '#eee' },
    ];

    return (
      <section className={styles.gauge}>
        <h2 className={styles.title}>Status Gauge Chart</h2>

        <div style={{ width: '100%', height: 250 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie<IStatusCount>
                data={gaugeData}
                dataKey="value"
                startAngle={180}
                endAngle={0}
                innerRadius={80}
                outerRadius={110}
                stroke="none"
                paddingAngle={5}
                cornerRadius={5}
              >
                {gaugeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              {this.renderNeedle(150, 150, 110, acceptedPercent)}
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div style={{ textAlign: 'center', marginTop: 10 }}>
          {data.map(d => (
            <div key={`status-${d.name}`} style={{ color: d.color }}>
              <strong>{d.name}</strong>: {d.value}
            </div>
          ))}
        </div>
      </section>
    );
  }
}
