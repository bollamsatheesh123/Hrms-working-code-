// import * as React from 'react';
// import styles from './Remainingdays.module.scss';
// import type { IRemainingdaysProps } from './IRemainingdaysProps';
// // @ts-ignore
// import GaugeChart from 'react-gauge-chart';
// import { sp } from "@pnp/sp/presets/all";

// export interface IRemainingdaysState {
//   workingDays: number;
//   totalDays: number;
// }

// export default class Remainingdays extends React.Component<IRemainingdaysProps, IRemainingdaysState> {
//   constructor(props: IRemainingdaysProps) {
//     super(props);
//     this.state = {
//       workingDays: 0,
//       totalDays: 0
//     };
//   }

//   public async componentDidMount(): Promise<void> {
//     await this.calculateWorkingDays();
//   }

//   private async calculateWorkingDays(): Promise<void> {
//     const today = new Date();
//     const year = today.getFullYear();
//     const month = today.getMonth(); // 0-based
//     const totalDays = new Date(year, month + 1, 0).getDate();

//     // 1. Identify all weekends in month
//     const weekends: number[] = [];
//     for (let d = 1; d <= totalDays; d++) {
//       const day = new Date(year, month, d).getDay();
//       if (day === 0 || day === 6) weekends.push(d);
//     }

//     // 2. Get holidays from SharePoint "Holidays" list
//     const holidays: number[] = [];
//     try {
//       const items: any[] = await sp.web.lists.getByTitle("Holidays").items.select("Date").get();
//       items.forEach(item => {
//         const hDate = new Date(item.Date);
//         // Ensure same month and year
//         if (hDate.getMonth() === month && hDate.getFullYear() === year) {
//           holidays.push(hDate.getDate());
//         }
//       });
//     } catch (error) {
//       console.error("Error fetching holidays:", error);
//     }

//     // 3. Calculate working days = totalDays − weekends − holidays
//     const allHolidays = new Set([...weekends, ...holidays]); // combine and remove duplicates
//     const workingDays = totalDays - allHolidays.size;

//     this.setState({
//       workingDays,
//       totalDays
//     });
//   }

//   public render(): React.ReactElement<IRemainingdaysProps> {
//     const { workingDays, totalDays } = this.state;
//     const percent = totalDays > 0 ? workingDays / totalDays : 0;

//     return (
//   <section className={styles.remainingdays}>
//     <div style={{ width: "100%", textAlign: "center" }}>
//       <h2>Working Days</h2>
//       <GaugeChart
//         id="workingdays-gauge"
//         nrOfLevels={20}
//         percent={percent}
//         colors={["#FF6347", "#00C49F"]}
//         arcWidth={0.3}
//         arcsLength={[percent, 1 - percent]}
//         textColor="#000"
//         needleColor="#000"
//         needleBaseColor="#000"
//         style={{ width: "100%" }}
//         animate={true}
//         formatTextValue={() => `${workingDays} days`}
//       />
//       <h3>{workingDays} working days</h3>
//     </div>
//   </section>
// );

//   }
// }


import * as React from 'react';
import styles from './Remainingdays.module.scss';
import type { IRemainingdaysProps } from './IRemainingdaysProps';
// @ts-ignore
import GaugeChart from 'react-gauge-chart';
import { sp } from "@pnp/sp/presets/all";

export interface IRemainingdaysState {
  workingDays: number;
  totalDays: number;
}

export default class Remainingdays extends React.Component<IRemainingdaysProps, IRemainingdaysState> {
  constructor(props: IRemainingdaysProps) {
    super(props);
    this.state = {
      workingDays: 0,
      totalDays: 0
    };
  }

  public async componentDidMount(): Promise<void> {
    await this.calculateWorkingDays();
  }

  private async calculateWorkingDays(): Promise<void> {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth(); // 0-based index
    const totalDays = new Date(year, month + 1, 0).getDate();

    // 1. Count weekends
    const weekends: number[] = [];
    for (let d = 1; d <= totalDays; d++) {
      const day = new Date(year, month, d).getDay();
      if (day === 0 || day === 6) weekends.push(d);
    }

    // 2. Fetch holidays from SharePoint list "Holidays" for current month
    const holidays: number[] = [];
    try {
      const items: any[] = await sp.web.lists.getByTitle("Holidays").items.select("Date").get();
      items.forEach(item => {
        const hDate = new Date(item.Date);
        if (hDate.getMonth() === month && hDate.getFullYear() === year) {
          holidays.push(hDate.getDate()); // only current month holidays
        }
      });
    } catch (error) {
      console.error("Error fetching holidays:", error);
    }

    // 3. Calculate working days
    const nonWorkingDays = new Set([...weekends, ...holidays]);
    const workingDays = totalDays - nonWorkingDays.size;

    this.setState({ workingDays, totalDays });
  }

  public render(): React.ReactElement<IRemainingdaysProps> {
    const { workingDays, totalDays } = this.state;
    const percent = totalDays > 0 ? workingDays / totalDays : 0;

    return (
      <section className={styles.remainingdays}>
        <div style={{ width: "100%", textAlign: "center" }}>
          <h2>Working Days</h2>
          <GaugeChart
            id="workingdays-gauge"
            nrOfLevels={20}
            percent={percent}
            colors={["#FF6347", "#00C49F"]}
            arcWidth={0.3}
            arcsLength={[percent, 1 - percent]}
            textColor="#000"
            needleColor="#000"
            needleBaseColor="#000"
            style={{ width: "100%" }}
            animate={true}
            formatTextValue={() => `${workingDays} days`}
          />
          <h3>{workingDays} working days</h3>
        </div>
      </section>
    );
  }
}
