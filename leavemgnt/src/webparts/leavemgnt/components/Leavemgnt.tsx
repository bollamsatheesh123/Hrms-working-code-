// import * as React from "react";
// import styles from "./Leavemgnt.module.scss";
// import type { ILeavemgntProps } from "./ILeavemgntProps";

// import { spfi, SPFx } from "@pnp/sp";
// import "@pnp/sp/webs";
// import "@pnp/sp/lists";
// import "@pnp/sp/items";
// import "@pnp/sp/site-users/web";
// import "@pnp/sp/profiles";

// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
// } from "recharts";

// interface ILeaveItem {
//   Status: string;
//   EmailID: string;
// }

// interface IChartData {
//   name: string;
//   value: number;
// }

// interface ILeavemgntState {
//   chartData: IChartData[];
//   loading: boolean;
//   isManager: boolean;
//   hasData: boolean;
//   error: string;
// }

// export default class Leavemgnt extends React.Component<
//   ILeavemgntProps,
//   ILeavemgntState
// > {
//   private sp = spfi().using(SPFx(this.props.context));

//   constructor(props: ILeavemgntProps) {
//     super(props);
//     this.state = {
//       chartData: [],
//       loading: true,
//       isManager: false,
//       hasData: false,
//       error: "",
//     };
//   }

//   public async componentDidMount(): Promise<void> {
//     await this.loadData();
//   }

//   private async loadData(): Promise<void> {
//     try {
//       const user = await this.sp.web.currentUser();
//       const email = user.Email;

//       const userProps = await this.sp.profiles.myProperties();
//       const jobTitle =
//         userProps.UserProfileProperties.find(
//           (p: any) => p.Key === "SPS-JobTitle"
//         )?.Value || "";

//       const isManager = jobTitle.toLowerCase() === "manager";

//       let items: ILeaveItem[] = [];
//       if (isManager) {
//         items = await this.sp.web.lists
//           .getByTitle("Leave Management")
//           .items.select("Status", "EmailID")();
//       } else {
//         items = await this.sp.web.lists
//           .getByTitle("Leave Management")
//           .items.filter(`EmailID eq '${email}'`)
//           .select("Status", "EmailID")();
//       }

//       const counts: Record<string, number> = {
//         Approved: 0,
//         Rejected: 0,
//         Pending: 0,
//       };

//       let hasData = false;

//       items.forEach((item) => {
//         const status = (item.Status || "").trim();
//         if (counts[status] !== undefined) {
//           counts[status]++;
//           hasData = true;
//         }
//       });

//       const chartData: IChartData[] = [
//         { name: "Approved", value: counts.Approved },
//         { name: "Rejected", value: counts.Rejected },
//         { name: "Pending", value: counts.Pending },
//       ];

//       this.setState({ chartData, loading: false, isManager, hasData });
//     } catch (err) {
//       console.error(err);
//       this.setState({ loading: false, error: "Error fetching leave data" });
//     }
//   }

//   public render(): React.ReactNode {
//     const { chartData, loading, isManager, hasData, error } = this.state;

//     return (
//       <section className={styles.leavemgnt}>
//         <h2 className={styles.title}>Leave Status Chart</h2>

//         {loading ? (
//           <p>Loading...</p>
//         ) : error ? (
//           <p className={styles.error}>{error}</p>
//         ) : !hasData ? (
//           <p>No leave records found for your account.</p>
//         ) : (
//           <>
//             {isManager && (
//               <div className={styles.managerNote}>
//                 Manager View: Showing all employees' leave requests.
//               </div>
//             )}

//             <div style={{ width: "100%", height: 400 }}>
//               <ResponsiveContainer width="100%" height="100%">
//                 <BarChart
//                   data={chartData}
//                   margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
//                 >
//                   <CartesianGrid strokeDasharray="3 3" />
//                   <XAxis dataKey="name" />
//                   <YAxis allowDecimals={false} />
//                   <Tooltip />
//                   <Legend />
//                   <Bar dataKey="value" fill="#4CAF50" barSize={50} />
//                 </BarChart>
//               </ResponsiveContainer>
//             </div>
//           </>
//         )}
//       </section>
//     );
//   }
// }



import * as React from "react";
import styles from "./Leavemgnt.module.scss";
import type { ILeavemgntProps } from "./ILeavemgntProps";

import { spfi, SPFx } from "@pnp/sp";
import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";
import "@pnp/sp/site-users/web";
import "@pnp/sp/profiles";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface ILeaveItem {
  Status: string;
  EmailID: string;
}

interface IChartData {
  name: string;
  value: number;
}

interface ILeavemgntState {
  chartData: IChartData[];
  loading: boolean;
  isManager: boolean;
  hasData: boolean;
  error: string;
}

export default class Leavemgnt extends React.Component<
  ILeavemgntProps,
  ILeavemgntState
> {
  private sp = spfi().using(SPFx(this.props.context));

  constructor(props: ILeavemgntProps) {
    super(props);
    this.state = {
      chartData: [],
      loading: true,
      isManager: false,
      hasData: false,
      error: "",
    };
  }

  public async componentDidMount(): Promise<void> {
    await this.loadData();
  }

  private async loadData(): Promise<void> {
    try {
      const user = await this.sp.web.currentUser();
      const email = user.Email;

      const userProps = await this.sp.profiles.myProperties();
      const jobTitle =
        userProps.UserProfileProperties.find(
          (p: any) => p.Key === "SPS-JobTitle"
        )?.Value || "";

      const isManager = jobTitle.toLowerCase() === "manager";

      let items: ILeaveItem[] = [];
      if (isManager) {
        items = await this.sp.web.lists
          .getByTitle("Leave Management")
          .items.select("Status", "EmailID")();
      } else {
        items = await this.sp.web.lists
          .getByTitle("Leave Management")
          .items.filter(`EmailID eq '${email}'`)
          .select("Status", "EmailID")();
      }

      const counts: Record<string, number> = {
        Approved: 0,
        Rejected: 0,
        Pending: 0,
      };

      let hasData = false;

      items.forEach((item) => {
        const status = (item.Status || "").trim();
        if (counts[status] !== undefined) {
          counts[status]++;
          hasData = true;
        }
      });

      const chartData: IChartData[] = [
        { name: "Approved", value: counts.Approved },
        { name: "Rejected", value: counts.Rejected },
        { name: "Pending", value: counts.Pending },
      ];

      this.setState({ chartData, loading: false, isManager, hasData });
    } catch (err) {
      console.error(err);
      this.setState({ loading: false, error: "Error fetching leave data" });
    }
  }

  public render(): React.ReactNode {
    const { chartData, loading, isManager, hasData, error } = this.state;
    const maxValue = Math.max(...chartData.map((d) => d.value));

    return (
      <section className={styles.leavemgnt}>
        <h2 className={styles.title}>Leave Status Chart</h2>

        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className={styles.error}>{error}</p>
        ) : !hasData ? (
          <p>No leave records found for your account.</p>
        ) : (
          <>
            {isManager && (
              <div className={styles.managerNote}>
                Manager View: Showing all employees' leave requests.
              </div>
            )}

            <div className={styles.chartWrapper}>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={chartData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis
                    allowDecimals={false}
                    domain={[0, maxValue + 1]}
                    tickCount={5}
                  />
                  <Tooltip />
                  <Legend />
                  <Bar
                    dataKey="value"
                    fill="#4CAF50"
                    barSize={50}
                    isAnimationActive={true}
                    animationDuration={800}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}
      </section>
    );
  }
}




