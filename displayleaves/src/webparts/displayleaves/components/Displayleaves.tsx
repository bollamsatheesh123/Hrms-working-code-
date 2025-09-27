
// Displayleaves.tsx
// import * as React from 'react';
// import { sp } from '@pnp/sp/presets/all';
// import { IDisplayleavesProps } from './IDisplayleavesProps';
// import styles from './Displayleaves.module.scss';

// interface ILeaveItem {
//   EmployeName: { Title: string; EMail: string };
//   CasualLeaves: number;
//   SickLeaves: number;
//   EarnedLeaves: number;
//   MaternityLeaves: number;
//   PaternityLeaves: number;
//   ConsumedLeaves: number;
//   RemainingLeaves: number;
// }

// interface IState {
//   leaveData: ILeaveItem[];
//   isManager: boolean;
//   currentUserName: string;
// }

// interface IAnimatedNumberProps {
//   value: number;
//   duration?: number;
// }

// class AnimatedNumber extends React.Component<IAnimatedNumberProps, { displayValue: number }> {
//   private rafId: number | null = null;
//   private startTime: number | null = null;

//   constructor(props: IAnimatedNumberProps) {
//     super(props);
//     this.state = { displayValue: 0 };
//   }

//   componentDidMount() {
//     this.startTime = null;
//     this.rafId = requestAnimationFrame(this.animate);
//   }

//   componentWillUnmount() {
//     if (this.rafId) {
//       cancelAnimationFrame(this.rafId);
//     }
//   }

//   animate = (timestamp: number) => {
//     if (!this.startTime) this.startTime = timestamp;
//     const progress = timestamp - this.startTime;
//     const duration = this.props.duration || 1000;
//     const progressRatio = Math.min(progress / duration, 1);
//     const currentValue = Math.floor(progressRatio * this.props.value);

//     this.setState({ displayValue: currentValue });

//     if (progressRatio < 1) {
//       this.rafId = requestAnimationFrame(this.animate);
//     } else {
//       this.setState({ displayValue: this.props.value });
//     }
//   };

//   render() {
//     return <span>{this.state.displayValue}</span>;
//   }
// }

// export default class Displayleaves extends React.Component<IDisplayleavesProps, IState> {
//   constructor(props: IDisplayleavesProps) {
//     super(props);
//     this.state = {
//       leaveData: [],
//       isManager: false,
//       currentUserName: ''
//     };
//   }

//   public async componentDidMount(): Promise<void> {
//     try {
//       const userProfile = await sp.profiles.myProperties.get();
//       const userEmail = userProfile.Email?.toLowerCase();
//       const jobTitle = userProfile?.UserProfileProperties?.find((p: { Key: string; }) => p.Key === 'Title')?.Value || '';
//       const isManager = jobTitle.toLowerCase().includes("manager");

//       const items = await sp.web.lists.getByTitle("MainLeaves").items
//         .select("EmployeName/Title,EmployeName/EMail,CasualLeaves,SickLeaves,EarnedLeaves,MaternityLeaves,PaternityLeaves,ConsumedLeaves,RemainingLeaves")
//         .expand("EmployeName")();

//       const filteredItems = isManager ? items : items.filter(i => i.EmployeName?.EMail?.toLowerCase() === userEmail);

//       this.setState({
//         leaveData: filteredItems,
//         isManager,
//         currentUserName: userProfile.DisplayName || 'User'
//       });
//     } catch (error) {
//       console.error("Error loading user data:", error);
//     }
//   }

//   render() {
//     const { leaveData, isManager, currentUserName } = this.state;

//     return (
//       <div className={styles.fullContainer}>
//         <div className={styles.innerContainer}>
//           <h2>
//             Welcome Hello <strong>{currentUserName}</strong> {isManager && <span className={styles.managerLabel}>(Manager)</span>}
//           </h2>
//           <h3>{isManager ? 'Team Leave Dashboard' : 'My Leave Dashboard'}</h3>

//           {leaveData.length === 0 ? (
//             <p>No leave data found.</p>
//           ) : (
//             <div className={styles.tableWrapper}>
//               <table className={styles.table}>
//                 <thead>
//                   <tr className={styles.tableHeaderRow}>
//                     <th className={`${styles.th} ${styles.wideCell}`}>Employee</th>
//                     <th className={styles.th}>Casual</th>
//                     <th className={styles.th}>Sick</th>
//                     <th className={styles.th}>Earned</th>
//                     <th className={styles.th}>Maternity</th>
//                     <th className={styles.th}>Paternity</th>
//                     <th className={styles.th}>Consumed</th>
//                     <th className={styles.th}>Remaining</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {leaveData.map((item, index) => (
//                     <tr key={index} className={styles.tableRow}>
//                       <td className={`${styles.td} ${styles.wideCell}`}>{item.EmployeName?.Title || '-'}</td>
//                       <td className={styles.td}><AnimatedNumber value={item.CasualLeaves ?? 0} /></td>
//                       <td className={styles.td}><AnimatedNumber value={item.SickLeaves ?? 0} /></td>
//                       <td className={styles.td}><AnimatedNumber value={item.EarnedLeaves ?? 0} /></td>
//                       <td className={styles.td}><AnimatedNumber value={item.MaternityLeaves ?? 0} /></td>
//                       <td className={styles.td}><AnimatedNumber value={item.PaternityLeaves ?? 0} /></td>
//                       <td className={styles.td}><AnimatedNumber value={item.ConsumedLeaves ?? 0} /></td>
//                       <td className={styles.td}><AnimatedNumber value={item.RemainingLeaves ?? 0} /></td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       </div>
//     );
//   }
// }


//correct code with 

// import * as React from 'react';
// import { sp } from '@pnp/sp/presets/all';
// import { IDisplayleavesProps } from './IDisplayleavesProps';
// import styles from './Displayleaves.module.scss';

// interface ILeaveItem {
//   EmployeName: { Title: string; EMail: string };
//   CasualLeaves: number;
//   SickLeaves: number;
//   EarnedLeaves: number;
//   MaternityLeaves: number;
//   PaternityLeaves: number;
//   ConsumedLeaves: number;
//   RemainingLeaves: number;
// }

// interface IState {
//   leaveData: ILeaveItem[];
//   filteredData: ILeaveItem[];
//   isManager: boolean;
//   currentUserName: string;
//   searchText: string;
// }

// interface IAnimatedNumberProps {
//   value: number;
//   duration?: number;
// }

// class AnimatedNumber extends React.Component<IAnimatedNumberProps, { displayValue: number }> {
//   private rafId: number | null = null;
//   private startTime: number | null = null;

//   constructor(props: IAnimatedNumberProps) {
//     super(props);
//     this.state = { displayValue: 0 };
//   }

//   componentDidMount() {
//     this.startTime = null;
//     this.rafId = requestAnimationFrame(this.animate);
//   }

//   componentWillUnmount() {
//     if (this.rafId) {
//       cancelAnimationFrame(this.rafId);
//     }
//   }

//   animate = (timestamp: number) => {
//     if (!this.startTime) this.startTime = timestamp;
//     const progress = timestamp - this.startTime;
//     const duration = this.props.duration || 1000;
//     const progressRatio = Math.min(progress / duration, 1);
//     const currentValue = Math.floor(progressRatio * this.props.value);

//     this.setState({ displayValue: currentValue });

//     if (progressRatio < 1) {
//       this.rafId = requestAnimationFrame(this.animate);
//     } else {
//       this.setState({ displayValue: this.props.value });
//     }
//   };

//   render() {
//     return <span>{this.state.displayValue}</span>;
//   }
// }

// export default class Displayleaves extends React.Component<IDisplayleavesProps, IState> {
//   constructor(props: IDisplayleavesProps) {
//     super(props);
//     this.state = {
//       leaveData: [],
//       filteredData: [],
//       isManager: false,
//       currentUserName: '',
//       searchText: ''
//     };
//   }

//   public async componentDidMount(): Promise<void> {
//     try {
//       const userProfile = await sp.profiles.myProperties.get();
//       const userEmail = userProfile.Email?.toLowerCase();
//       const jobTitle = userProfile?.UserProfileProperties?.find((p: { Key: string; }) => p.Key === 'Title')?.Value || '';
//       const isManager = jobTitle.toLowerCase().includes("manager");

//       const items = await sp.web.lists.getByTitle("MainLeaves").items
//         .select("EmployeName/Title,EmployeName/EMail,CasualLeaves,SickLeaves,EarnedLeaves,MaternityLeaves,PaternityLeaves,ConsumedLeaves,RemainingLeaves")
//         .expand("EmployeName")();

//       const filteredItems = isManager ? items : items.filter(i => i.EmployeName?.EMail?.toLowerCase() === userEmail);

//       this.setState({
//         leaveData: filteredItems,
//         filteredData: filteredItems,
//         isManager,
//         currentUserName: userProfile.DisplayName || 'User'
//       });
//     } catch (error) {
//       console.error("Error loading user data:", error);
//     }
//   }

//   // Search handler
//   handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const searchText = event.target.value.toLowerCase();
//     const { leaveData } = this.state;

//     const filteredData = leaveData.filter(item =>
//       item.EmployeName?.Title.toLowerCase().includes(searchText)
//     );

//     this.setState({ filteredData, searchText });
//   }

//   render() {
//     const { filteredData, isManager, currentUserName, searchText } = this.state;

//     return (
//       <div className={styles.fullContainer}>
//         <div className={styles.innerContainer}>
//           <h2>
//             Welcome Hello <strong>{currentUserName}</strong> {isManager && <span className={styles.managerLabel}>(Manager)</span>}
//           </h2>
//           <h3>{isManager ? 'Team Leave Dashboard' : 'My Leave Dashboard'}</h3>

//           {/* Search Bar */}
//           <input
//             type="text"
//             placeholder="Search Employee..."
//             value={searchText}
//             onChange={this.handleSearch}
//             className={styles.searchBar}
//           />

//           {filteredData.length === 0 ? (
//             <p>No leave data found.</p>
//           ) : (
//             <div className={styles.tableWrapper}>
//               <table className={styles.table}>
//                 <thead>
//                   <tr className={styles.tableHeaderRow}>
//                     <th className={`${styles.th} ${styles.wideCell}`}>Employee</th>
//                     <th className={styles.th}>Casual</th>
//                     <th className={styles.th}>Sick</th>
//                     <th className={styles.th}>Earned</th>
//                     <th className={styles.th}>Maternity</th>
//                     <th className={styles.th}>Paternity</th>
//                     <th className={styles.th}>Consumed</th>
//                     <th className={styles.th}>AVAILABLE</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {filteredData.map((item, index) => (
//                     <tr key={index} className={styles.tableRow}>
//                       <td className={`${styles.td} ${styles.wideCell}`}>{item.EmployeName?.Title || '-'}</td>
//                       <td className={styles.td}><AnimatedNumber value={item.CasualLeaves ?? 0} /></td>
//                       <td className={styles.td}><AnimatedNumber value={item.SickLeaves ?? 0} /></td>
//                       <td className={styles.td}><AnimatedNumber value={item.EarnedLeaves ?? 0} /></td>
//                       <td className={styles.td}><AnimatedNumber value={item.MaternityLeaves ?? 0} /></td>
//                       <td className={styles.td}><AnimatedNumber value={item.PaternityLeaves ?? 0} /></td>
//                       <td className={styles.td}><AnimatedNumber value={item.ConsumedLeaves ?? 0} /></td>
//                       <td className={styles.td}><AnimatedNumber value={item.RemainingLeaves ?? 0} /></td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       </div>
//     );
//   }
// }





//gpt code correct code all right

// import * as React from 'react';
// import { sp } from '@pnp/sp/presets/all';
// import { IDisplayleavesProps } from './IDisplayleavesProps';
// import styles from './Displayleaves.module.scss';

// interface ILeaveItem {
//   EmployeName: { Title: string; EMail: string };
//   CasualLeaves: number;
//   SickLeaves: number;
//   EarnedLeaves: number;
//   MaternityLeaves: number;
//   PaternityLeaves: number;
//   ConsumedLeaves: number;
//   RemainingLeaves: number;
// }

// interface IState {
//   leaveData: ILeaveItem[];
//   filteredData: ILeaveItem[];
//   isManager: boolean;
//   currentUserName: string;
//   searchText: string;
//   jobTitle: string;
// }

// interface IAnimatedNumberProps {
//   value: number;
//   duration?: number;
// }

// class AnimatedNumber extends React.Component<IAnimatedNumberProps, { displayValue: number }> {
//   private rafId: number | null = null;
//   private startTime: number | null = null;

//   constructor(props: IAnimatedNumberProps) {
//     super(props);
//     this.state = { displayValue: 0 };
//   }

//   componentDidMount() {
//     this.startTime = null;
//     this.rafId = requestAnimationFrame(this.animate);
//   }

//   componentWillUnmount() {
//     if (this.rafId) {
//       cancelAnimationFrame(this.rafId);
//     }
//   }

//   animate = (timestamp: number) => {
//     if (!this.startTime) this.startTime = timestamp;
//     const progress = timestamp - this.startTime;
//     const duration = this.props.duration || 1000;
//     const progressRatio = Math.min(progress / duration, 1);
//     const currentValue = Math.floor(progressRatio * this.props.value);

//     this.setState({ displayValue: currentValue });

//     if (progressRatio < 1) {
//       this.rafId = requestAnimationFrame(this.animate);
//     } else {
//       this.setState({ displayValue: this.props.value });
//     }
//   };

//   render() {
//     return <span>{this.state.displayValue}</span>;
//   }
// }

// export default class Displayleaves extends React.Component<IDisplayleavesProps, IState> {
//   constructor(props: IDisplayleavesProps) {
//     super(props);
//     this.state = {
//       leaveData: [],
//       filteredData: [],
//       isManager: false,
//       currentUserName: '',
//       searchText: '',
//       jobTitle: ''
//     };
//   }

//   public async componentDidMount(): Promise<void> {
//     try {
//       const userProfile = await sp.profiles.myProperties.get();
//       const userEmail = userProfile.Email?.toLowerCase();

//       // Fetch Job Title
//       const jobTitle = userProfile?.UserProfileProperties?.find((p: { Key: string }) => p.Key === 'Title')?.Value || '';
//       const isManager = jobTitle.toLowerCase().includes("manager"); // adjust as needed for other titles

//       // Fetch leave records
//       const items = await sp.web.lists.getByTitle("MainLeaves").items
//         .select("EmployeName/Title,EmployeName/EMail,CasualLeaves,SickLeaves,EarnedLeaves,MaternityLeaves,PaternityLeaves,ConsumedLeaves,RemainingLeaves")
//         .expand("EmployeName")();

//       const filteredItems = isManager ? items : items.filter(i => i.EmployeName?.EMail?.toLowerCase() === userEmail);

//       this.setState({
//         leaveData: filteredItems,
//         filteredData: filteredItems,
//         isManager,
//         currentUserName: userProfile.DisplayName || 'User',
//         jobTitle
//       });
//     } catch (error) {
//       console.error("Error loading user data:", error);
//     }
//   }

//   // Search handler (for managers only)
//   handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const searchText = event.target.value.toLowerCase();
//     const { leaveData } = this.state;

//     const filteredData = leaveData.filter(item =>
//       item.EmployeName?.Title.toLowerCase().includes(searchText)
//     );

//     this.setState({ filteredData, searchText });
//   }

//   render() {
//     const { filteredData, isManager, currentUserName, searchText, jobTitle } = this.state;

//     return (
//       <div className={styles.fullContainer}>
//         <div className={styles.innerContainer}>
//           <h2>
//             Welcome <strong>{currentUserName}</strong>; {(jobTitle)} {isManager && <span className={styles.managerLabel}></span>}
//           </h2>
//           <h3>{isManager ? 'Team Leave Dashboard' : 'My Leave Dashboard'}</h3>

//           {/* Search Bar - only for managers */}
//           {isManager && (
//             <input
//               type="text"
//               placeholder="Search Employee..."
//               value={searchText}
//               onChange={this.handleSearch}
//               className={styles.searchBar}
//             />
//           )}

//           {filteredData.length === 0 ? (
//             <p>No leave data found.</p>
//           ) : (
//             <div className={styles.tableWrapper}>
//               <table className={styles.table}>
//                 <thead>
//                   <tr className={styles.tableHeaderRow}>
//                     <th className={`${styles.th} ${styles.wideCell}`}>Employee</th>
//                     <th className={styles.th}>Casual</th>
//                     <th className={styles.th}>Sick</th>
//                     <th className={styles.th}>Earned</th>
//                     <th className={styles.th}>Maternity</th>
//                     <th className={styles.th}>Paternity</th>
//                     <th className={styles.th}>Consumed</th>
//                     <th className={styles.th}>AVAILABLE</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {filteredData.map((item, index) => (
//                     <tr key={index} className={styles.tableRow}>
//                       <td className={`${styles.td} ${styles.wideCell}`}>{item.EmployeName?.Title || '-'}</td>
//                       <td className={styles.td}><AnimatedNumber value={item.CasualLeaves ?? 0} /></td>
//                       <td className={styles.td}><AnimatedNumber value={item.SickLeaves ?? 0} /></td>
//                       <td className={styles.td}><AnimatedNumber value={item.EarnedLeaves ?? 0} /></td>
//                       <td className={styles.td}><AnimatedNumber value={item.MaternityLeaves ?? 0} /></td>
//                       <td className={styles.td}><AnimatedNumber value={item.PaternityLeaves ?? 0} /></td>
//                       <td className={styles.td}><AnimatedNumber value={item.ConsumedLeaves ?? 0} /></td>
//                       <td className={styles.td}><AnimatedNumber value={item.RemainingLeaves ?? 0} /></td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       </div>
//     );
//   }
// }





import * as React from 'react';
import { sp } from '@pnp/sp/presets/all';
import { IDisplayleavesProps } from './IDisplayleavesProps';
import styles from './Displayleaves.module.scss';

interface ILeaveItem {
  EmployeName: { Title: string; EMail: string };
  CasualLeaves: number;
  SickLeaves: number;
  EarnedLeaves: number;
  MaternityLeaves: number;
  PaternityLeaves: number;
  ConsumedLeaves: number;
  RemainingLeaves: number;
}

interface IState {
  leaveData: ILeaveItem[];
  filteredData: ILeaveItem[];
  isManager: boolean;
  currentUserName: string;
  searchText: string;
  jobTitle: string;
}

interface IAnimatedNumberProps {
  value: number;
  duration?: number;
}

class AnimatedNumber extends React.Component<IAnimatedNumberProps, { displayValue: number }> {
  private rafId: number | null = null;
  private startTime: number | null = null;

  constructor(props: IAnimatedNumberProps) {
    super(props);
    this.state = { displayValue: 0 };
  }

  componentDidMount() {
    this.startTime = null;
    this.rafId = requestAnimationFrame(this.animate);
  }

  componentWillUnmount() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
    }
  }

  animate = (timestamp: number) => {
    if (!this.startTime) this.startTime = timestamp;
    const progress = timestamp - this.startTime;
    const duration = this.props.duration || 1000;
    const progressRatio = Math.min(progress / duration, 1);
    const currentValue = Math.floor(progressRatio * this.props.value);

    this.setState({ displayValue: currentValue });

    if (progressRatio < 1) {
      this.rafId = requestAnimationFrame(this.animate);
    } else {
      this.setState({ displayValue: this.props.value });
    }
  };

  render() {
    return <span>{this.state.displayValue}</span>;
  }
}

export default class Displayleaves extends React.Component<IDisplayleavesProps, IState> {
  constructor(props: IDisplayleavesProps) {
    super(props);
    this.state = {
      leaveData: [],
      filteredData: [],
      isManager: false,
      currentUserName: '',
      searchText: '',
      jobTitle: ''
    };
  }

  public async componentDidMount(): Promise<void> {
    try {
      const userProfile = await sp.profiles.myProperties.get();
      const userEmail = userProfile.Email?.toLowerCase();

      // Fetch Job Title
      const jobTitle = userProfile?.UserProfileProperties?.find((p: { Key: string }) => p.Key === 'Title')?.Value || '';
      const isManager = jobTitle.toLowerCase().includes("manager"); // adjust as needed for other titles

      // Fetch leave records
      const items = await sp.web.lists.getByTitle("MainLeaves").items
        .select("EmployeName/Title,EmployeName/EMail,CasualLeaves,SickLeaves,EarnedLeaves,MaternityLeaves,PaternityLeaves,ConsumedLeaves,RemainingLeaves")
        .expand("EmployeName")();

      const filteredItems = isManager ? items : items.filter(i => i.EmployeName?.EMail?.toLowerCase() === userEmail);

      this.setState({
        leaveData: filteredItems,
        filteredData: filteredItems,
        isManager,
        currentUserName: userProfile.DisplayName || 'User',
        jobTitle
      });
    } catch (error) {
      console.error("Error loading user data:", error);
    }
  }

  // Search handler (for managers only)
  handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const searchText = event.target.value.toLowerCase();
    const { leaveData } = this.state;

    const filteredData = leaveData.filter(item =>
      item.EmployeName?.Title.toLowerCase().includes(searchText)
    );

    this.setState({ filteredData, searchText });
  }

  render() {
    const { filteredData, isManager, currentUserName, searchText } = this.state;

    return (
      <div className={styles.fullContainer}>
        <div className={styles.innerContainer}>
          <h2>
            <h2>
  Welcome <strong>{currentUserName}</strong>
</h2>

          </h2>
          <h3>{isManager ? 'Team Leave Dashboard' : 'My Leave Dashboard'}</h3>

          {/* Search Bar - only for managers */}
          {isManager && (
            <input
              type="text"
              placeholder="Search Employee..."
              value={searchText}
              onChange={this.handleSearch}
              className={styles.searchBar}
            />
          )}

          {filteredData.length === 0 ? (
            <p>No leave data found.</p>
          ) : (
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr className={styles.tableHeaderRow}>
                    <th className={`${styles.th} ${styles.wideCell}`}>Employee</th>
                    <th className={styles.th}>Casual</th>
                    <th className={styles.th}>Sick</th>
                    <th className={styles.th}>Earned</th>
                    <th className={styles.th}>Maternity</th>
                    <th className={styles.th}>Paternity</th>
                    <th className={styles.th}>Consumed</th>
                    <th className={styles.th}>AVAILABLE</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((item, index) => (
                    <tr key={index} className={styles.tableRow}>
                      <td className={`${styles.td} ${styles.wideCell}`}>{item.EmployeName?.Title || '-'}</td>
                      <td className={styles.td}><AnimatedNumber value={item.CasualLeaves ?? 0} /></td>
                      <td className={styles.td}><AnimatedNumber value={item.SickLeaves ?? 0} /></td>
                      <td className={styles.td}><AnimatedNumber value={item.EarnedLeaves ?? 0} /></td>
                      <td className={styles.td}><AnimatedNumber value={item.MaternityLeaves ?? 0} /></td>
                      <td className={styles.td}><AnimatedNumber value={item.PaternityLeaves ?? 0} /></td>
                      <td className={styles.td}><AnimatedNumber value={item.ConsumedLeaves ?? 0} /></td>
                      <td className={styles.td}><AnimatedNumber value={item.RemainingLeaves ?? 0} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  }
}
