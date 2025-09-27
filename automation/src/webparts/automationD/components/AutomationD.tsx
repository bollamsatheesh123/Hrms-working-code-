// import * as React from 'react';
// import styles from './AutomationD.module.scss';
// import type { IAutomationDProps } from './IAutomationDProps';
// import { SPHttpClient } from '@microsoft/sp-http';

// interface IAutomationDState {
//   title: string;
//   email: string;
//   leaveType: string;
//   reason: string;
//   department: string;
//   startDate: string;
//   endDate: string;
//   numDays: number;
//   users: any[];
//   managerId: number | null;
//   status: string;
//   currentUserId: number | null;
// }

// export default class AutomationD extends React.Component<IAutomationDProps, IAutomationDState> {
//   constructor(props: IAutomationDProps) {
//     super(props);
//     this.state = {
//       title: '',
//       email: '',
//       leaveType: '',
//       reason: '',
//       department: '',
//       startDate: '',
//       endDate: '',
//       numDays: 0,
//       users: [],
//       managerId: null,
//       status: 'Pending',
//       currentUserId: null,
//     };
//   }

//   public componentDidMount(): void {
//     this._getCurrentUser();
//     this._getUsers();
//   }

//   private _getCurrentUser = async () => {
//     const response = await this.props.context.spHttpClient.get(
//       `${this.props.context.pageContext.web.absoluteUrl}/_api/web/currentuser?$select=Id,Email`,
//       SPHttpClient.configurations.v1
//     );
//     const user = await response.json();
//     this.setState({
//       email: user.Email,
//       currentUserId: user.Id
//     });
//   };

//   private _getUsers = async () => {
//     const response = await this.props.context.spHttpClient.get(
//       `${this.props.context.pageContext.web.absoluteUrl}/_api/web/siteusers?$filter=PrincipalType eq 1`,
//       SPHttpClient.configurations.v1
//     );
//     const data = await response.json();
//     this.setState({ users: data.value });
//   };

//   // Calculate number of days between two dates inclusive
//   private _calculateNumDays = (start: string, end: string): number => {
//     if (!start || !end) return 0;
//     const startDate = new Date(start);
//     const endDate = new Date(end);
//     const diffTime = endDate.getTime() - startDate.getTime();
//     const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1; // inclusive
//     return diffDays > 0 ? diffDays : 0;
//   };

//   private _handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     const {
//       title, email, leaveType, reason, department,
//       startDate, endDate, numDays, managerId, status, currentUserId
//     } = this.state;

//     if (currentUserId === null) {
//       alert('User info not loaded yet.');
//       return;
//     }

//     const itemBody: any = {
//       Title: title,
//       Employee_NameId: currentUserId,          // Person/Group requires Id with 'FieldNameId'
//       Email_ID: email,
//       Leave_Type: leaveType,
//       Reason: reason,
//       Department: department,
//       Leave_Start_Date: startDate,
//       Leave_End_Date: endDate,
//       Number_of_Days: numDays,
//       Reporting_ManagerId: managerId,          // Person/Group Id
//       Approval_Status: status,
//       Submitted_Date: new Date().toISOString() // current date/time ISO format
//     };

//     try {
//       const res = await this.props.context.spHttpClient.post(
//         `${this.props.context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('Leave ManagementA')/items`,
//         SPHttpClient.configurations.v1,
//         {
//           headers: {
//             'Accept': 'application/json;odata=nometadata',
//             'Content-type': 'application/json;odata=verbose'
//           },
//           body: JSON.stringify(itemBody)
//         }
//       );

//       if (res.ok) {
//         alert('Leave request submitted successfully.');
//         this.setState({
//           title: '',
//           leaveType: '',
//           reason: '',
//           department: '',
//           startDate: '',
//           endDate: '',
//           numDays: 0,
//           managerId: null
//         });
//       } else {
//         alert('Error submitting leave request.');
//       }
//     } catch (err) {
//       console.error('Submission error:', err);
//       alert('Error: ' + err);
//     }
//   };

//   public render(): React.ReactElement<IAutomationDProps> {
//     return (
//       <section className={styles.automationD}>
//         <h2 className={styles.heading}>Leave Request Form</h2>
//         <form onSubmit={this._handleSubmit}>

//           <div className={styles.formGroup}>
//             <label className={styles.label}>Title:</label>
//             <input
//               className={styles.input}
//               type="text"
//               value={this.state.title}
//               onChange={(e) => this.setState({ title: e.target.value })}
//               required
//             />
//           </div>

//           <div className={styles.formGroup}>
//             <label className={styles.label}>Email:</label>
//             <input
//               className={styles.input}
//               type="email"
//               value={this.state.email}
//               readOnly
//             />
//           </div>

//           <div className={styles.formGroup}>
//             <label className={styles.label}>Leave Type:</label>
//             <select
//               className={styles.select}
//               value={this.state.leaveType}
//               onChange={(e) => this.setState({ leaveType: e.target.value })}
//               required
//             >
//               <option value="">Select Leave Type</option>
//               <option value="Sick">Sick Leave</option>
//               <option value="Casual">Casual Leave</option>
//               <option value="Paid">Paid Leave</option>
//               <option value="Paternity">Paternity Leave</option>
//               <option value="Maternity">Maternity Leave</option>
//             </select>
//           </div>

//           <div className={styles.formGroup}>
//             <label className={styles.label}>Reason:</label>
//             <textarea
//               className={styles.textarea}
//               value={this.state.reason}
//               onChange={(e) => this.setState({ reason: e.target.value })}
//               required
//             />
//           </div>

//           <div className={styles.formGroup}>
//             <label className={styles.label}>Department:</label>
//             <select
//               className={styles.select}
//               value={this.state.department}
//               onChange={(e) => this.setState({ department: e.target.value })}
//             >
//               <option value="">Select Department</option>
//               <option value="IT">IT</option>
//               <option value="HR">HR</option>
//               <option value="Sales">Sales</option>
//             </select>
//           </div>

//           <div className={styles.formGroup}>
//             <label className={styles.label}>Start Date:</label>
//             <input
//               className={styles.input}
//               type="date"
//               value={this.state.startDate}
//               onChange={(e) => {
//                 const newStart = e.target.value;
//                 this.setState((prevState) => ({
//                   startDate: newStart,
//                   numDays: this._calculateNumDays(newStart, prevState.endDate)
//                 }));
//               }}
//               required
//             />
//           </div>

//           <div className={styles.formGroup}>
//             <label className={styles.label}>End Date:</label>
//             <input
//               className={styles.input}
//               type="date"
//               value={this.state.endDate}
//               onChange={(e) => {
//                 const newEnd = e.target.value;
//                 this.setState((prevState) => ({
//                   endDate: newEnd,
//                   numDays: this._calculateNumDays(prevState.startDate, newEnd)
//                 }));
//               }}
//               required
//             />
//           </div>

//           <div className={styles.formGroup}>
//             <label className={styles.label}>Number of Days:</label>
//             <input
//               className={styles.input}
//               type="number"
//               value={this.state.numDays}
//               readOnly
//             />
//           </div>

//           <div className={styles.formGroup}>
//             <label className={styles.label}>Reporting Manager:</label>
//             <select
//               className={styles.select}
//               value={this.state.managerId ?? ''}
//               onChange={(e) => this.setState({ managerId: parseInt(e.target.value) })}
//               required
//             >
//               <option value="">Select Manager</option>
//               {this.state.users.map(user => (
//                 <option key={user.Id} value={user.Id}>{user.Title}</option>
//               ))}
//             </select>
//           </div>

//           <div className={styles.formGroup}>
//             <button className={styles.button} type="submit">Submit Request</button>
//           </div>

//         </form>
//       </section>
//     );
//   }
// }




import * as React from 'react';
import styles from './AutomationD.module.scss';
import type { IAutomationDProps } from './IAutomationDProps';
import { SPHttpClient } from '@microsoft/sp-http';

interface IAutomationDState {
  title: string;
  email: string;
  leaveType: string;
  reason: string;
  department: string;
  startDate: string;
  endDate: string;
  numDays: number;
  users: any[];
  managerId: number | null;
  status: string;
  currentUserId: number | null;
}

export default class AutomationD extends React.Component<IAutomationDProps, IAutomationDState> {
  constructor(props: IAutomationDProps) {
    super(props);
    this.state = {
      title: '',
      email: '',
      leaveType: '',
      reason: '',
      department: '',
      startDate: '',
      endDate: '',
      numDays: 0,
      users: [],
      managerId: null,
      status: 'Pending',
      currentUserId: null
    };
  }

  public componentDidMount(): void {
    this._getCurrentUser();
    this._getUsers();
  }

  private _getCurrentUser = async () => {
    const response = await this.props.context.spHttpClient.get(
      `${this.props.context.pageContext.web.absoluteUrl}/_api/web/currentuser?$select=Id,Email`,
      SPHttpClient.configurations.v1
    );
    const user = await response.json();
    this.setState({
      email: user.Email,
      currentUserId: user.Id
    });
  };

  private _getUsers = async () => {
    const response = await this.props.context.spHttpClient.get(
      `${this.props.context.pageContext.web.absoluteUrl}/_api/web/siteusers?$filter=PrincipalType eq 1`,
      SPHttpClient.configurations.v1
    );
    const data = await response.json();
    this.setState({ users: data.value });
  };

  private _calculateNumDays = (start: string, end: string): number => {
    if (!start || !end) return 0;
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = endDate.getTime() - startDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays > 0 ? diffDays : 0;
  };

  private _handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const {
      title, email, leaveType, reason, department,
      startDate, endDate, numDays, managerId, status, currentUserId
    } = this.state;

    if (currentUserId === null) {
      alert('Please wait, user info not loaded yet.');
      return;
    }

    const itemBody: any = {
      Title: title,
      Employee_NameId: currentUserId,
      Email_ID: email,
      Leave_Type: leaveType,
      Reason: reason,
      Department: department,
      Leave_Start_Date: startDate,
      Leave_End_Date: endDate,
      Number_of_Days: numDays,
      Reporting_ManagerId: managerId,
      Approval_Status: status,
      Submitted_Date: new Date().toISOString()
    };

    try {
      const res = await this.props.context.spHttpClient.post(
        `${this.props.context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('Leave ManagementA')/items`,
        SPHttpClient.configurations.v1,
        {
          headers: {
            'Accept': 'application/json;odata=nometadata',
            'Content-type': 'application/json;odata=verbose'
          },
          body: JSON.stringify(itemBody)
        }
      );

      if (res.ok) {
        alert('✅ Leave request submitted successfully.');
        this.setState({
          title: '',
          leaveType: '',
          reason: '',
          department: '',
          startDate: '',
          endDate: '',
          numDays: 0,
          managerId: null
        });
      } else {
        const errorDetails = await res.text();
        console.error('Submit failed:', errorDetails);
        alert('❌ Error submitting leave request. Check console for details.');
      }
    } catch (err) {
      console.error('Submission error:', err);
      alert('❌ Network or server error occurred.');
    }
  };

  public render(): React.ReactElement<IAutomationDProps> {
    return (
      <section className={styles.automationD}>
        <h2 className={styles.heading}>Leave Request Form</h2>
        <form onSubmit={this._handleSubmit}>

          <div className={styles.formGroup}>
            <label className={styles.label}>Title:</label>
            <input
              className={styles.input}
              type="text"
              value={this.state.title}
              onChange={(e) => this.setState({ title: e.target.value })}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Email:</label>
            <input
              className={styles.input}
              type="email"
              value={this.state.email}
              readOnly
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Leave Type:</label>
            <select
              className={styles.select}
              value={this.state.leaveType}
              onChange={(e) => this.setState({ leaveType: e.target.value })}
              required
            >
              <option value="">Select Leave Type</option>
              <option value="Sick">Sick Leave</option>
              <option value="Casual">Casual Leave</option>
              <option value="Paid">Paid Leave</option>
              <option value="Paternity">Paternity Leave</option>
              <option value="Maternity">Maternity Leave</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Reason:</label>
            <textarea
              className={styles.textarea}
              value={this.state.reason}
              onChange={(e) => this.setState({ reason: e.target.value })}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Department:</label>
            <select
              className={styles.select}
              value={this.state.department}
              onChange={(e) => this.setState({ department: e.target.value })}
              required
            >
              <option value="">Select Department</option>
              <option value="IT">IT</option>
              <option value="HR">HR</option>
              <option value="Sales">Sales</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Start Date:</label>
            <input
              className={styles.input}
              type="date"
              value={this.state.startDate}
              onChange={(e) => {
                const newStart = e.target.value;
                this.setState((prevState) => ({
                  startDate: newStart,
                  numDays: this._calculateNumDays(newStart, prevState.endDate)
                }));
              }}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>End Date:</label>
            <input
              className={styles.input}
              type="date"
              value={this.state.endDate}
              onChange={(e) => {
                const newEnd = e.target.value;
                this.setState((prevState) => ({
                  endDate: newEnd,
                  numDays: this._calculateNumDays(prevState.startDate, newEnd)
                }));
              }}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Number of Days:</label>
            <input
              className={styles.input}
              type="number"
              value={this.state.numDays}
              readOnly
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Reporting Manager:</label>
            <select
              className={styles.select}
              value={this.state.managerId ?? ''}
              onChange={(e) => this.setState({ managerId: parseInt(e.target.value) })}
              required
            >
              <option value="">Select Manager</option>
              {this.state.users.map(user => (
                <option key={user.Id} value={user.Id}>
                  {user.Title} ({user.Email})
                </option>
              ))}
            </select>
          </div>

          <div className={styles.formGroup}>
            <button
              className={styles.button}
              type="submit"
              disabled={this.state.currentUserId === null}
            >
              Submit Request
            </button>
          </div>

        </form>
      </section>
    );
  }
}
