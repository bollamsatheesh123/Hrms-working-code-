


// import * as React from "react";
// import styles from "./Attendence.module.scss";
// import type { IAttendenceProps } from "./IAttendenceProps";
// import { spfi, SPFx } from "@pnp/sp";
// import "@pnp/sp/webs";
// import "@pnp/sp/lists";
// import "@pnp/sp/items";
// import "@pnp/sp/site-users/web";
// import "@pnp/sp/profiles";

// interface IAttendenceState {
//   userName: string;
//   loginTime: string;
//   logoutTime: string;
//   spentTime: string;
//   status: string;
//   selectedDate: Date;
//   inputUserName: string;
//   inputDate: string;
//   isManager: boolean;
// }

// export default class Attendence extends React.Component<
//   IAttendenceProps,
//   IAttendenceState
// > {
//   constructor(props: IAttendenceProps) {
//     super(props);
//     this.state = {
//       userName: "",
//       loginTime: "-",
//       logoutTime: "-",
//       spentTime: "-",
//       status: "Absent",
//       selectedDate: new Date(),
//       inputUserName: "",
//       inputDate: "",
//       isManager: false,
//     };
//   }

//   public async componentDidMount(): Promise<void> {
//     const sp = spfi().using(SPFx(this.props.context));
//     const currentUser = await sp.web.currentUser();
//     const profile = await sp.profiles.getPropertiesFor(currentUser.LoginName);
//     const jobTitle = profile.UserProfileProperties.find(
//       (p: { Key: string; }) => p.Key === "SPS-JobTitle"
//     )?.Value;

//     const isManager = jobTitle?.toLowerCase() === "manager";
//     this.setState({ isManager });

//     // initial fetch for self
//     await this.fetchAttendance(this.state.selectedDate, currentUser.Title);
//   }

//   private fetchAttendance = async (date: Date, userName?: string) => {
//     const sp = spfi().using(SPFx(this.props.context));
//     const currentUser = await sp.web.currentUser();
//     const targetUser = userName || currentUser.Title;
//     const selectedISO = date.toISOString().split("T")[0];

//     const items: any[] = await sp.web.lists
//       .getByTitle("EmployeePunchData")
//       .items.select("EmployeeName/Title", "PunchDate", "PunchTime", "PunchType")
//       .expand("EmployeeName")
//       .filter(`EmployeeName/Title eq '${targetUser}' and PunchDate eq '${selectedISO}'`)();

//     if (items.length > 0) {
//       const punches = items.sort((a, b) => a.PunchTime.localeCompare(b.PunchTime));
//       const inTime = punches.find((p) => p.PunchType === "Intime")?.PunchTime || punches[0].PunchTime;
//       const outTime = punches.find((p) => p.PunchType === "Outtime")?.PunchTime || punches[punches.length - 1].PunchTime;

//       const inDate = new Date(`${selectedISO}T${inTime}`);
//       const outDate = new Date(`${selectedISO}T${outTime}`);
//       const diffMs = outDate.getTime() - inDate.getTime();
//       const hours = Math.floor(diffMs / (1000 * 60 * 60));
//       const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
//       const spentTime = `${hours}h ${minutes}m`;

//       const fullDayIn = new Date(`${selectedISO}T09:00:00`);
//       const fullDayOut = new Date(`${selectedISO}T17:00:00`);

//       let status = "Absent";
//       if (inDate <= fullDayIn && outDate >= fullDayOut) {
//         status = "Full Day";
//       } else if (hours >= 4) {
//         status = "Half Day";
//       }

//       this.setState({
//         userName: targetUser,
//         loginTime: inTime,
//         logoutTime: outTime,
//         spentTime,
//         status,
//         selectedDate: date,
//       });
//     } else {
//       this.setState({
//         userName: targetUser,
//         loginTime: "-",
//         logoutTime: "-",
//         spentTime: "-",
//         status: "Absent",
//         selectedDate: date,
//       });
//     }
//   };

//   private handlePrevious = async () => {
//     const prevDate = new Date(this.state.selectedDate);
//     prevDate.setDate(prevDate.getDate() - 1);
//     this.setState({ selectedDate: prevDate }, () =>
//       this.fetchAttendance(prevDate)
//     );
//   };

//   private handleCurrent = async () => {
//     const today = new Date();
//     this.setState({ selectedDate: today }, () => this.fetchAttendance(today));
//   };

//   private handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     this.setState({ inputUserName: e.target.value });
//   };

//   private handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     this.setState({ inputDate: e.target.value });
//   };

//   private handleSearch = async () => {
//     if (this.state.inputUserName.trim() && this.state.inputDate) {
//       const selectedDate = new Date(this.state.inputDate);
//       await this.fetchAttendance(selectedDate, this.state.inputUserName);
//     } else {
//       alert("Please enter both employee name and date.");
//     }
//   };

//   public render(): React.ReactElement<IAttendenceProps> {
//     const todayISO = new Date().toISOString().split("T")[0];
//     const selectedISO = this.state.selectedDate.toISOString().split("T")[0];
//     const showCurrentButton = todayISO !== selectedISO;

//     return (
//       <section className={styles.attendence}>
//         <div className={styles.container}>
//           <h2>Attendance - {this.state.selectedDate.toLocaleDateString()}</h2>

//           <div className={styles.attendanceInfo}>
//             <p><strong>User:</strong> {this.state.userName}</p>
//             <p><strong>Login Time:</strong> {this.state.loginTime}</p>
//             <p><strong>Logout Time:</strong> {this.state.logoutTime}</p>
//             <p><strong>Spent Time:</strong> {this.state.spentTime}</p>
//             <p><strong>Status:</strong> {this.state.status}</p>
//           </div>

//           <div className={styles.bottomControls}>
//             <button className={styles.actionBtn} onClick={this.handlePrevious}>Previous Day</button>
//             {showCurrentButton && <button className={styles.actionBtn} onClick={this.handleCurrent}>Current Day</button>}

//             {this.state.isManager && (
//               <div className={styles.managerControls}>
//                 <input
//                   type="text"
//                   placeholder="Enter employee name"
//                   value={this.state.inputUserName}
//                   onChange={this.handleInputChange}
//                   className={styles.inputField}
//                 />
//                 <input
//                   type="date"
//                   value={this.state.inputDate}
//                   onChange={this.handleDateChange}
//                   className={styles.inputField}
//                 />
//                 <button className={styles.actionBtn} onClick={this.handleSearch}>Search</button>
//               </div>
//             )}
//           </div>
//         </div>
//       </section>
//     );
//   }
// }



import * as React from "react";
import styles from "./Attendence.module.scss";
import type { IAttendenceProps } from "./IAttendenceProps";
import { spfi, SPFx } from "@pnp/sp";
import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";
import "@pnp/sp/site-users/web";
import "@pnp/sp/profiles";

interface IAttendenceState {
  userName: string;
  loginTime: string;
  logoutTime: string;
  spentTime: string;
  status: string;
  selectedDate: Date;
  inputUserName: string;
  inputDate: string;
  isManager: boolean;
}

export default class Attendence extends React.Component<
  IAttendenceProps,
  IAttendenceState
> {
  constructor(props: IAttendenceProps) {
    super(props);
    this.state = {
      userName: "",
      loginTime: "-",
      logoutTime: "-",
      spentTime: "-",
      status: "Absent",
      selectedDate: new Date(),
      inputUserName: "",
      inputDate: "",
      isManager: false,
    };
  }

  public async componentDidMount(): Promise<void> {
    const sp = spfi().using(SPFx(this.props.context));
    const currentUser = await sp.web.currentUser();
    const profile = await sp.profiles.getPropertiesFor(currentUser.LoginName);
    const jobTitle = profile.UserProfileProperties.find(
      (p: { Key: string }) => p.Key === "SPS-JobTitle"
    )?.Value;

    const isManager = jobTitle?.toLowerCase() === "manager";
    this.setState({ isManager });

    // initial fetch for self
    await this.fetchAttendance(this.state.selectedDate, currentUser.Title);
  }

  private fetchAttendance = async (date: Date, userName?: string) => {
    const sp = spfi().using(SPFx(this.props.context));
    const currentUser = await sp.web.currentUser();
    const targetUser = userName || currentUser.Title;
    const selectedISO = date.toISOString().split("T")[0];

    const items: any[] = await sp.web.lists
      .getByTitle("EmployeePunchData")
      .items.select("EmployeeName/Title", "PunchDate", "PunchTime", "PunchType")
      .expand("EmployeeName")
      .filter(
        `EmployeeName/Title eq '${targetUser}' and PunchDate eq '${selectedISO}'`
      )();

    if (items.length > 0) {
      const punches = items.sort((a, b) => a.PunchTime.localeCompare(b.PunchTime));
      const inTime =
        punches.find((p) => p.PunchType === "Intime")?.PunchTime ||
        punches[0].PunchTime;
      const outTime =
        punches.find((p) => p.PunchType === "Outtime")?.PunchTime ||
        punches[punches.length - 1].PunchTime;

      const inDate = new Date(`${selectedISO}T${inTime}`);
      const outDate = new Date(`${selectedISO}T${outTime}`);
      const diffMs = outDate.getTime() - inDate.getTime();
      const hours = Math.floor(diffMs / (1000 * 60 * 60));
      const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
      const spentTime = `${hours}h ${minutes}m`;

      // ✅ Corrected status logic
      let status = "Absent";
      if (hours >= 8) {
        status = "Full Day";
      } else if (hours >= 4) {
        status = "Half Day";
      }

      this.setState({
        userName: targetUser,
        loginTime: inTime,
        logoutTime: outTime,
        spentTime,
        status,
        selectedDate: date,
      });
    } else {
      this.setState({
        userName: targetUser,
        loginTime: "-",
        logoutTime: "-",
        spentTime: "-",
        status: "Absent",
        selectedDate: date,
      });
    }
  };

  private handlePrevious = async () => {
    const prevDate = new Date(this.state.selectedDate);
    prevDate.setDate(prevDate.getDate() - 1);
    this.setState({ selectedDate: prevDate }, () =>
      this.fetchAttendance(prevDate)
    );
  };

  private handleCurrent = async () => {
    const today = new Date();
    this.setState({ selectedDate: today }, () => this.fetchAttendance(today));
  };

  private handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ inputUserName: e.target.value });
  };

  private handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ inputDate: e.target.value });
  };

  private handleSearch = async () => {
    if (this.state.inputUserName.trim() && this.state.inputDate) {
      const selectedDate = new Date(this.state.inputDate);
      await this.fetchAttendance(selectedDate, this.state.inputUserName);
    } else {
      alert("Please enter both employee name and date.");
    }
  };

  public render(): React.ReactElement<IAttendenceProps> {
    const todayISO = new Date().toISOString().split("T")[0];
    const selectedISO = this.state.selectedDate.toISOString().split("T")[0];
    const showCurrentButton = todayISO !== selectedISO;

    return (
      <section className={styles.attendence}>
        <div className={styles.container}>
          <h2>Attendance - {this.state.selectedDate.toLocaleDateString()}</h2>

          <div className={styles.attendanceInfo}>
            <p><strong>User:</strong> {this.state.userName}</p>
            <p><strong>Login Time:</strong> {this.state.loginTime}</p>
            <p><strong>Logout Time:</strong> {this.state.logoutTime}</p>
            <p><strong>Spent Time:</strong> {this.state.spentTime}</p>
            <p><strong>Status:</strong> {this.state.status}</p>
          </div>

          <div className={styles.bottomControls}>
            <button
              className={styles.actionBtn}
              onClick={this.handlePrevious}
            >
              Previous Day
            </button>
            {showCurrentButton && (
              <button
                className={styles.actionBtn}
                onClick={this.handleCurrent}
              >
                Current Day
              </button>
            )}

            {this.state.isManager && (
              <div className={styles.managerControls}>
                <input
                  type="text"
                  placeholder="Enter employee name"
                  value={this.state.inputUserName}
                  onChange={this.handleInputChange}
                  className={styles.inputField}
                />
                <input
                  type="date"
                  value={this.state.inputDate}
                  onChange={this.handleDateChange}
                  className={styles.inputField}
                />
                <button
                  className={styles.actionBtn}
                  onClick={this.handleSearch}
                >
                  Search
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }
}
