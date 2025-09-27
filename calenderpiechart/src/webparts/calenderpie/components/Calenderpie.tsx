// import * as React from 'react';
// import styles from './Calenderpie.module.scss';
// import type { ICalenderpieProps } from './ICalenderpieProps';
// import { sp } from "@pnp/sp/presets/all";
// import { PieChart, Pie, Cell, Tooltip } from 'recharts';
// //import { setMonth } from '@fluentui/react';

// interface ICalenderpieState {
//   loading: boolean;
//   festivalLeaves: number;
//   weekends: number;
//   workingDays: number;
//   daysInMonth: number;
// }

// const COLORS = ['#FF8042', '#0088FE', '#00C49F'];

// export default class Calenderpie extends React.Component<ICalenderpieProps, ICalenderpieState> {
//   constructor(props: ICalenderpieProps) {
//     super(props);
//     this.state = {
//       loading: true,
//       festivalLeaves: 0,
//       weekends: 0,
//       workingDays: 0,
//       daysInMonth: 0
//     };
//   }

//   public componentDidMount(): void {
//     this.fetchHolidaysData();
//   }

//   private async fetchHolidaysData(): Promise<void> {
//     try {
//       const today = new Date();
//       const currentMonth = today.getMonth();
//       const currentYear = today.getFullYear();
//       const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

//       const holidays: any[] = await sp.web.lists.getByTitle('Holidays').items.getAll();

//       const festivalLeaves = holidays.filter(item => {
//         const holidayDate = new Date(item.Date); // Replace 'Date' if different
//         return holidayDate.getMonth() === currentMonth && holidayDate.getFullYear() === currentYear;
//       }).length;

//       let weekends = 0;
//       for (let i = 1; i <= daysInMonth; i++) {
//         const day = new Date(currentYear, currentMonth, i).getDay();
//         if (day === 0 || day === 6) weekends++;
//       }

//       const workingDays = daysInMonth - weekends - festivalLeaves;

//       this.setState({ festivalLeaves, weekends, workingDays, loading: false, daysInMonth });
//     } catch (error) {
//       console.error('Error fetching holidays:', error);
//       this.setState({ loading: false });
//     }
//   }

//   public render(): React.ReactElement<ICalenderpieProps> {
//     const { loading, festivalLeaves, weekends, workingDays, daysInMonth } = this.state;

//     if (loading) return <div>Loading...</div>;

//     const chartData = [
//       { name: 'Festival Leaves', value: festivalLeaves },
//       { name: 'Weekends', value: weekends },
//       { name: 'Working Days', value: workingDays }
//     ];

//     return (
//       <section className={styles.calenderpie}>
//         <h3>Monthly Calendar Overview</h3>
//         <p>Total Days in Month: <strong>{daysInMonth}</strong></p>

//         <PieChart width={400} height={400}>
//           <Pie
//             data={chartData}
//             dataKey="value"
//             nameKey="name"
//             cx="50%"
//             cy="50%"
//             innerRadius={70}
//             outerRadius={120}
//             label
//           >
//             {chartData.map((entry, index) => (
//               <Cell key={index} fill={COLORS[index % COLORS.length]} />
//             )) as unknown as React.ReactNode}
//           </Pie>
//           <Tooltip />
//         </PieChart>

//         {/* Custom Legend */}
//         <div className={styles.customLegend}>
//           {chartData.map((entry, index) => (
//             <div key={index} className={styles.legendItem}>
//               <span className={styles.colorBox} style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
//               <span>{entry.name}: {entry.value} days</span>
//             </div>
//           ))}
//         </div>
//       </section>
//     );
//   }
// }





import * as React from 'react';
import styles from './Calenderpie.module.scss';
import type { ICalenderpieProps } from './ICalenderpieProps';
import { sp } from "@pnp/sp/presets/all";
import { PieChart, Pie, Cell, Tooltip } from 'recharts';

interface ICalenderpieState {
  loading: boolean;
  festivalLeaves: number;
  weekends: number;
  workingDays: number;
  daysInMonth: number;
}

const COLORS = ['#FF8042', '#0088FE', '#00C49F'];

export default class Calenderpie extends React.Component<ICalenderpieProps, ICalenderpieState> {

  constructor(props: ICalenderpieProps) {
    super(props);
    this.state = {
      loading: true,
      festivalLeaves: 0,
      weekends: 0,
      workingDays: 0,
      daysInMonth: 0
    };
  }

  public componentDidMount(): void {
    this.fetchHolidaysData();
  }

  private async fetchHolidaysData(): Promise<void> {
    try {
      const today = new Date();
      const currentMonth = today.getMonth();
      const currentYear = today.getFullYear();
      const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

      // ✅ Fetch Holidays list
      // Replace 'Date' with your column internal name if different
      const holidays: any[] = await sp.web.lists.getByTitle('Holidays').items
        .select('Title', 'Date') // 'Date' is internal column name
        .getAll();

      // Filter holidays only for current month
      const currentMonthHolidays = holidays.filter(item => {
        const holidayDate = new Date(item.Date);
        return holidayDate.getMonth() === currentMonth && holidayDate.getFullYear() === currentYear;
      });

      const festivalLeaves = currentMonthHolidays.length;

      // Count weekends
      let weekends = 0;
      const weekendDates: string[] = [];
      for (let i = 1; i <= daysInMonth; i++) {
        const d = new Date(currentYear, currentMonth, i);
        if (d.getDay() === 0 || d.getDay() === 6) {
          weekends++;
          weekendDates.push(d.toDateString());
        }
      }

      // Build a set of non-working days (weekends ∪ holidays)
      const holidayDates = currentMonthHolidays.map(h => new Date(h.Date).toDateString());
      const nonWorkingDates = new Set([...holidayDates, ...weekendDates]);

      // Working days = total days − unique non-working days
      const workingDays = daysInMonth - nonWorkingDates.size;

      this.setState({
        festivalLeaves,
        weekends,
        workingDays,
        daysInMonth,
        loading: false
      });
    } catch (error) {
      console.error('Error fetching holidays:', error);
      this.setState({ loading: false });
    }
  }

  public render(): React.ReactElement<ICalenderpieProps> {
    const { loading, festivalLeaves, weekends, workingDays, daysInMonth } = this.state;

    if (loading) return <div>Loading chart...</div>;

    const data = [
      { name: 'Festival Leaves', value: festivalLeaves },
      { name: 'Weekends', value: weekends },
      { name: 'Working Days', value: workingDays }
    ];

    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    const currentMonthName = monthNames[new Date().getMonth()];

    return (
      <section className={styles.calenderpie}>
        <h3>Monthly Calendar Overview</h3>
        <p>Number of days in {currentMonthName} month: {daysInMonth}</p>

        <PieChart width={400} height={400}>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }: { name: string; percent?: number }) =>
              `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`
            }
            outerRadius={120}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>

        {/* Custom Legend */}
        <div className={styles.customLegend}>
          {data.map((entry, index) => (
            <div key={index} className={styles.legendItem}>
              <span className={styles.colorBox} style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
              <span>{entry.name}: {entry.value} days</span>
            </div>
          ))}
        </div>
      </section>
    );
  }
}
