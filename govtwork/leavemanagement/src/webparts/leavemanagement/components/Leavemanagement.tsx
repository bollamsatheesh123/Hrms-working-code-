// import * as React from 'react';
// import styles from './Leavemanagement.module.scss';
// import type { ILeavemanagementProps } from './ILeavemanagementProps';
// import { SPHttpClient } from '@microsoft/sp-http';

// interface IFormData {
//   Title: string;
//   Employee_Name: string;
//   Email_ID: string;
//   Leave_Type: string;
//   Reason: string;
//   Department: string;
//   Leave_Start_Date: string;
//   Leave_End_Date: string;
//   Number_of_Days: number;
//   Supporting_Documents: File | null;
// }

// export default class Leavemanagement extends React.Component<ILeavemanagementProps, IFormData> {
//   constructor(props: ILeavemanagementProps) {
//     super(props);
//     this.state = {
//       Title: '',
//       Employee_Name: '',
//       Email_ID: '',
//       Leave_Type: 'Casual Leaves',
//       Reason: '',
//       Department: 'IT',
//       Leave_Start_Date: '',
//       Leave_End_Date: '',
//       Number_of_Days: 0,
//       Supporting_Documents: null
//     };
//   }

//   private calculateNumberOfDays = (start: string, end: string): number => {
//     const startDate = new Date(start);
//     const endDate = new Date(end);

//     if (!isNaN(startDate.getTime()) && !isNaN(endDate.getTime()) && endDate >= startDate) {
//       const timeDiff = endDate.getTime() - startDate.getTime();
//       return Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1; // include both start and end dates
//     }
//     return 0;
//   };

//   private handleInputChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
//     const { name, value } = event.target;
//     const updatedState = { ...this.state, [name]: value };

//     // Auto-calculate days if dates change
//     if (name === 'Leave_Start_Date' || name === 'Leave_End_Date') {
//       updatedState.Number_of_Days = this.calculateNumberOfDays(
//         name === 'Leave_Start_Date' ? value : this.state.Leave_Start_Date,
//         name === 'Leave_End_Date' ? value : this.state.Leave_End_Date
//       );
//     }

//     this.setState(updatedState);
//   };

//   private handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const file = event.target.files && event.target.files[0];
//     this.setState({ Supporting_Documents: file });
//   };

//   private handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
//     event.preventDefault();

//     const {
//       Title, Email_ID, Leave_Type, Reason, Department,
//       Leave_Start_Date, Leave_End_Date, Number_of_Days, Supporting_Documents
//     } = this.state;

//     const itemPayload = {
//       Title, Email_ID, Leave_Type, Reason, Department,
//       Leave_Start_Date, Leave_End_Date, Number_of_Days
//     };

//     const response = await this.props.spHttpClient.post(
//       `${this.props.siteUrl}/_api/web/lists/getbytitle('Leave Management')/items`,
//       SPHttpClient.configurations.v1,
//       {
//         headers: {
//           'Accept': 'application/json;odata=verbose',
//           'Content-Type': 'application/json;odata=verbose'
//         },
//         body: JSON.stringify(itemPayload)
//       }
//     );

//     if (response.ok && Supporting_Documents) {
//       const item = await response.json();
//       const itemId = item.d.ID;

//       await this.props.spHttpClient.post(
//         `${this.props.siteUrl}/_api/web/lists/getbytitle('Leave Management')/items(${itemId})/AttachmentFiles/add(FileName='${Supporting_Documents.name}')`,
//         SPHttpClient.configurations.v1,
//         {
//           headers: {
//             'Accept': 'application/json;odata=verbose'
//           },
//           body: Supporting_Documents
//         }
//       );
//     }

//     alert("Leave request submitted successfully.");
//     this.setState({
//       Title: '', Employee_Name: '', Email_ID: '', Leave_Type: 'Casual Leaves',
//       Reason: '', Department: 'IT', Leave_Start_Date: '', Leave_End_Date: '',
//       Number_of_Days: 0, Supporting_Documents: null
//     });
//   };

//   public render(): React.ReactElement<ILeavemanagementProps> {
//     return (
//       <section className={styles.leaveForm}>
//         <h2>Leave Request Form</h2>
//         <form onSubmit={this.handleSubmit}>
//           <label>Title</label>
//           <input type="text" name="Title" value={this.state.Title} onChange={this.handleInputChange} required />

//           <label>Employee Name</label>
//           <input type="text" name="Employee_Name" value={this.state.Employee_Name} onChange={this.handleInputChange} required />

//           <label>Email ID</label>
//           <input type="email" name="Email_ID" value={this.state.Email_ID} onChange={this.handleInputChange} required />

//           <label>Leave Type</label>
//           <select name="Leave_Type" value={this.state.Leave_Type} onChange={this.handleInputChange}>
//             <option>Casual Leaves</option>
//             <option>Sick Leaves</option>
//             <option>Earned Leaves</option>
//             <option>Paternity Leaves</option>
//             <option>Maternity Leaves</option>
//           </select>

//           <label>Reason</label>
//           <textarea name="Reason" value={this.state.Reason} onChange={this.handleInputChange}></textarea>

//           <label>Department</label>
//           <select name="Department" value={this.state.Department} onChange={this.handleInputChange}>
//             <option>IT</option>
//             <option>SALES</option>
//             <option>HR</option>
//           </select>

//           <label>Leave Start Date</label>
//           <input type="date" name="Leave_Start_Date" value={this.state.Leave_Start_Date} onChange={this.handleInputChange} />

//           <label>Leave End Date</label>
//           <input type="date" name="Leave_End_Date" value={this.state.Leave_End_Date} onChange={this.handleInputChange} />

//           <label>Number of Days</label>
//           <input type="number" name="Number_of_Days" value={this.state.Number_of_Days} readOnly />

//           <label>Supporting Documents</label>
//           <input type="file" onChange={this.handleFileChange} accept="image/*" />

//           <button type="submit">Submit</button>
//         </form>
//       </section>
//     );
//   }
// }




// import * as React from 'react';
// import styles from './Leavemanagement.module.scss';
// import type { ILeavemanagementProps } from './ILeavemanagementProps';
// import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';

// interface IFormData {
//   Title: string;
//   Employee_Name: string;
//   Email_ID: string;
//   Leave_Type: string;
//   Reason: string;
//   Department: string;
//   Leave_Start_Date: string;
//   Leave_End_Date: string;
//   Number_of_Days: number;
//   Supporting_Documents: File | null;
// }

// export default class Leavemanagement extends React.Component<ILeavemanagementProps, IFormData> {
//   constructor(props: ILeavemanagementProps) {
//     super(props);
//     this.state = {
//       Title: '',
//       Employee_Name: '',
//       Email_ID: '',
//       Leave_Type: 'Casual Leaves',
//       Reason: '',
//       Department: 'IT',
//       Leave_Start_Date: '',
//       Leave_End_Date: '',
//       Number_of_Days: 0,
//       Supporting_Documents: null
//     };
//   }

//   public componentDidMount() {
//     this.props.spHttpClient.get(
//       `${this.props.siteUrl}/_api/web/currentuser?$select=Title,Email`,
//       SPHttpClient.configurations.v1
//     )
//     .then((response: SPHttpClientResponse) => response.json())
//     .then(user => {
//       this.setState({
//         Employee_Name: user.Title || '',
//         Email_ID: user.Email || ''
//       });
//     })
//     .catch(error => {
//       console.error('Error fetching current user info:', error);
//     });
//   }

//   private calculateNumberOfDays = (start: string, end: string): number => {
//     const startDate = new Date(start);
//     const endDate = new Date(end);

//     if (!isNaN(startDate.getTime()) && !isNaN(endDate.getTime()) && endDate >= startDate) {
//       const timeDiff = endDate.getTime() - startDate.getTime();
//       return Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1; // include both start and end dates
//     }
//     return 0;
//   };

//   private handleInputChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
//     const { name, value } = event.target;
//     const updatedState = { ...this.state, [name]: value };

//     // Auto-calculate days if dates change
//     if (name === 'Leave_Start_Date' || name === 'Leave_End_Date') {
//       updatedState.Number_of_Days = this.calculateNumberOfDays(
//         name === 'Leave_Start_Date' ? value : this.state.Leave_Start_Date,
//         name === 'Leave_End_Date' ? value : this.state.Leave_End_Date
//       );
//     }

//     this.setState(updatedState);
//   };

//   private handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const file = event.target.files && event.target.files[0];
//     this.setState({ Supporting_Documents: file });
//   };

//   private handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
//     event.preventDefault();

//     const {
//       Title, Employee_Name, Email_ID, Leave_Type, Reason, Department,
//       Leave_Start_Date, Leave_End_Date, Number_of_Days, Supporting_Documents
//     } = this.state;

//     // Build payload - include Employee_Name in case your list expects that field
//     const itemPayload = {
//       Title,
//       Employee_Name,
//       Email_ID,
//       Leave_Type,
//       Reason,
//       Department,
//       Leave_Start_Date,
//       Leave_End_Date,
//       Number_of_Days
//     };

//     try {
//       const response = await this.props.spHttpClient.post(
//         `${this.props.siteUrl}/_api/web/lists/getbytitle('Leave Management')/items`,
//         SPHttpClient.configurations.v1,
//         {
//           headers: {
//             'Accept': 'application/json;odata=verbose',
//             'Content-Type': 'application/json;odata=verbose'
//           },
//           body: JSON.stringify(itemPayload)
//         }
//       );

//       if (response.ok && Supporting_Documents) {
//         const item = await response.json();
//         const itemId = item.d.ID;

//         await this.props.spHttpClient.post(
//           `${this.props.siteUrl}/_api/web/lists/getbytitle('Leave Management')/items(${itemId})/AttachmentFiles/add(FileName='${Supporting_Documents.name}')`,
//           SPHttpClient.configurations.v1,
//           {
//             headers: {
//               'Accept': 'application/json;odata=verbose'
//             },
//             body: Supporting_Documents
//           }
//         );
//       }

//       alert("Leave request submitted successfully.");
//       this.setState({
//         Title: '', Employee_Name: this.state.Employee_Name, Email_ID: this.state.Email_ID, Leave_Type: 'Casual Leaves',
//         Reason: '', Department: 'IT', Leave_Start_Date: '', Leave_End_Date: '',
//         Number_of_Days: 0, Supporting_Documents: null
//       });

//     } catch (error) {
//       alert("Error submitting leave request. Please try again.");
//       console.error(error);
//     }
//   };

//   public render(): React.ReactElement<ILeavemanagementProps> {
//     return (
//       <section className={styles.leaveForm}>
//         <h2>Leave Request Form</h2>
//         <form onSubmit={this.handleSubmit}>

//           <label>Title</label>
//           <input type="text" name="Title" value={this.state.Title} onChange={this.handleInputChange} required />

//           <label>Employee Name</label>
//           <input type="text" name="Employee_Name" value={this.state.Employee_Name} readOnly />

//           <label>Email ID</label>
//           <input type="email" name="Email_ID" value={this.state.Email_ID} readOnly />

//           <label>Leave Type</label>
//           <select name="Leave_Type" value={this.state.Leave_Type} onChange={this.handleInputChange}>
//             <option>Casual Leaves</option>
//             <option>Sick Leaves</option>
//             <option>Earned Leaves</option>
//             <option>Paternity Leaves</option>
//             <option>Maternity Leaves</option>
//           </select>

//           <label>Reason</label>
//           <textarea name="Reason" value={this.state.Reason} onChange={this.handleInputChange}></textarea>

//           <label>Department</label>
//           <select name="Department" value={this.state.Department} onChange={this.handleInputChange}>
//             <option>IT</option>
//             <option>SALES</option>
//             <option>HR</option>
//           </select>

//           <label>Leave Start Date</label>
//           <input type="date" name="Leave_Start_Date" value={this.state.Leave_Start_Date} onChange={this.handleInputChange} />

//           <label>Leave End Date</label>
//           <input type="date" name="Leave_End_Date" value={this.state.Leave_End_Date} onChange={this.handleInputChange} />

//           <label>Number of Days</label>
//           <input type="number" name="Number_of_Days" value={this.state.Number_of_Days} readOnly />

//           <label>Supporting Documents</label>
//           <input type="file" onChange={this.handleFileChange} accept="image/*" />

//           <button type="submit">Submit</button>
//         </form>
//       </section>
//     );
//   }
// }

// correct without reporting manager

import * as React from 'react';
import styles from './Leavemanagement.module.scss';
import type { ILeavemanagementProps } from './ILeavemanagementProps';
import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';

interface IFormData {
  Title: string;
  Employee_Name: string;
  Email_ID: string;
  Leave_Type: string;
  Reason: string;
  Department: string;
  Leave_Start_Date: string;
  Leave_End_Date: string;
  Number_of_Days: number;
  Supporting_Documents: File | null;
}

interface ILeaveRecord {
  ID: number;
  Title: string;
  Employee_Name: string;
  Leave_Type: string;
  Department: string;
  Leave_Start_Date: string;
  Leave_End_Date: string;
  Number_of_Days: number;
}

export default class Leavemanagement extends React.Component<ILeavemanagementProps, IFormData & { records: ILeaveRecord[] }> {
  constructor(props: ILeavemanagementProps) {
    super(props);
    this.state = {
      Title: '',
      Employee_Name: '',
      Email_ID: '',
      Leave_Type: 'Casual Leaves',
      Reason: '',
      Department: 'IT',
      Leave_Start_Date: '',
      Leave_End_Date: '',
      Number_of_Days: 0,
      Supporting_Documents: null,
      records: []
    };
  }

  public componentDidMount() {
    // Fetch current user
    this.props.spHttpClient.get(
      `${this.props.siteUrl}/_api/web/currentuser?$select=Title,Email`,
      SPHttpClient.configurations.v1
    )
    .then((response: SPHttpClientResponse) => response.json())
    .then(user => {
      this.setState({
        Employee_Name: user.Title || '',
        Email_ID: user.Email || ''
      });
    })
    .catch(console.error);

    // Fetch existing leave records to show in table (optional)
    this.loadLeaveRecords();
  }

  private loadLeaveRecords = () => {
    this.props.spHttpClient.get(
      `${this.props.siteUrl}/_api/web/lists/getbytitle('Leave Management')/items?$select=ID,Title,Employee_Name,Leave_Type,Department,Leave_Start_Date,Leave_End_Date,Number_of_Days&$top=10&$orderby=ID desc`,
      SPHttpClient.configurations.v1
    )
    .then(res => res.json())
    .then(data => {
      const records = data.value.map((item: any) => ({
        ID: item.ID,
        Title: item.Title,
        Employee_Name: item.Employee_Name,
        Leave_Type: item.Leave_Type,
        Department: item.Department,
        Leave_Start_Date: item.Leave_Start_Date,
        Leave_End_Date: item.Leave_End_Date,
        Number_of_Days: item.Number_of_Days
      }));
      this.setState({ records });
    })
    .catch(console.error);
  };

  private calculateNumberOfDays = (start: string, end: string): number => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    if (!isNaN(startDate.getTime()) && !isNaN(endDate.getTime()) && endDate >= startDate) {
      const diff = endDate.getTime() - startDate.getTime();
      return Math.ceil(diff / (1000 * 3600 * 24)) + 1;
    }
    return 0;
  };

  private handleInputChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    const updatedState = { ...this.state, [name]: value };

    if (name === 'Leave_Start_Date' || name === 'Leave_End_Date') {
      updatedState.Number_of_Days = this.calculateNumberOfDays(
        name === 'Leave_Start_Date' ? value : this.state.Leave_Start_Date,
        name === 'Leave_End_Date' ? value : this.state.Leave_End_Date
      );
    }

    this.setState(updatedState);
  };

  private handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files && event.target.files[0];
    this.setState({ Supporting_Documents: file });
  };

  private handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const {
      Title, Employee_Name, Email_ID, Leave_Type, Reason, Department,
      Leave_Start_Date, Leave_End_Date, Number_of_Days, Supporting_Documents
    } = this.state;

    const itemPayload = {
      Title,
      Employee_Name,
      Email_ID,
      Leave_Type,
      Reason,
      Department,
      Leave_Start_Date,
      Leave_End_Date,
      Number_of_Days
    };

    try {
      const response = await this.props.spHttpClient.post(
        `${this.props.siteUrl}/_api/web/lists/getbytitle('Leave Management')/items`,
        SPHttpClient.configurations.v1,
        {
          headers: {
            'Accept': 'application/json;odata=verbose',
            'Content-Type': 'application/json;odata=verbose'
          },
          body: JSON.stringify(itemPayload)
        }
      );

      if (response.ok && Supporting_Documents) {
        const item = await response.json();
        const itemId = item.d.ID;

        await this.props.spHttpClient.post(
          `${this.props.siteUrl}/_api/web/lists/getbytitle('Leave Management')/items(${itemId})/AttachmentFiles/add(FileName='${Supporting_Documents.name}')`,
          SPHttpClient.configurations.v1,
          {
            headers: {
              'Accept': 'application/json;odata=verbose'
            },
            body: Supporting_Documents
          }
        );
      }

      alert("Leave request submitted successfully.");
      this.setState({
        Title: '', Reason: '', Department: 'IT', Leave_Type: 'Casual Leaves',
        Leave_Start_Date: '', Leave_End_Date: '', Number_of_Days: 0, Supporting_Documents: null
      });

      this.loadLeaveRecords();

    } catch (error) {
      alert("Error submitting leave request. Please try again.");
      console.error(error);
    }
  };

  public render(): React.ReactElement<ILeavemanagementProps> {
    return (
      <section className={styles.leaveContainer}>
        <h2 className={styles.title}>Leave Request Form</h2>
        <form onSubmit={this.handleSubmit} className={styles.leaveForm}>
          <div className={styles.formRow}>
            <label>Title</label>
            <input type="text" name="Title" value={this.state.Title} onChange={this.handleInputChange} required />
          </div>

          <div className={styles.formRow}>
            <label>Employee Name</label>
            <input type="text" name="Employee_Name" value={this.state.Employee_Name} readOnly />
          </div>

          <div className={styles.formRow}>
            <label>Email ID</label>
            <input type="email" name="Email_ID" value={this.state.Email_ID} readOnly />
          </div>

          <div className={styles.formRow}>
            <label>Leave Type</label>
            <select name="Leave_Type" value={this.state.Leave_Type} onChange={this.handleInputChange}>
              <option>Casual Leaves</option>
              <option>Sick Leaves</option>
              <option>Earned Leaves</option>
              <option>Paternity Leaves</option>
              <option>Maternity Leaves</option>
            </select>
          </div>

          <div className={styles.formRow}>
            <label>Reason</label>
            <textarea name="Reason" value={this.state.Reason} onChange={this.handleInputChange} />
          </div>

          <div className={styles.formRow}>
            <label>Department</label>
            <select name="Department" value={this.state.Department} onChange={this.handleInputChange}>
              <option>IT</option>
              <option>SALES</option>
              <option>HR</option>
            </select>
          </div>

          <div className={styles.dateRow}>
            <div className={styles.formRow}>
              <label>Leave Start Date</label>
              <input type="date" name="Leave_Start_Date" value={this.state.Leave_Start_Date} onChange={this.handleInputChange} />
            </div>
            <div className={styles.formRow}>
              <label>Leave End Date</label>
              <input type="date" name="Leave_End_Date" value={this.state.Leave_End_Date} onChange={this.handleInputChange} />
            </div>
          </div>

          <div className={styles.formRow}>
            <label>Number of Days</label>
            <input type="number" name="Number_of_Days" value={this.state.Number_of_Days} readOnly />
          </div>

          <div className={styles.formRow}>
            <label>Supporting Documents</label>
            <input type="file" onChange={this.handleFileChange} accept="image/*" />
          </div>

          <div className={styles.formRow}>
            <button type="submit" className={styles.submitBtn}>Submit</button>
          </div>
        </form>

      </section>
    );
  }
}

// Leavemanagement.tsx



// import * as React from 'react';
// import styles from './Leavemanagement.module.scss';
// import type { ILeavemanagementProps } from './ILeavemanagementProps';
// import { SPHttpClient } from '@microsoft/sp-http';

// interface IUser {
//   Id: number;
//   Title: string;
//   Email: string;
// }

// interface IFormData {
//   Title: string;
//   Employee_Name: string;
//   Email_ID: string;
//   Leave_Type: string;
//   Reason: string;
//   Department: string;
//   Leave_Start_Date: string;
//   Leave_End_Date: string;
//   Number_of_Days: number;
//   Supporting_Documents: File | null;
//   Reporting_Manager: string;
//   Reporting_ManagerId: number | null;
//   userSuggestions: IUser[];
//   showSuggestions: boolean;
// }

// export default class Leavemanagement extends React.Component<ILeavemanagementProps, IFormData> {
//   constructor(props: ILeavemanagementProps) {
//     super(props);
//     this.state = {
//       Title: '',
//       Employee_Name: '',
//       Email_ID: '',
//       Leave_Type: 'Casual Leaves',
//       Reason: '',
//       Department: 'IT',
//       Leave_Start_Date: '',
//       Leave_End_Date: '',
//       Number_of_Days: 0,
//       Supporting_Documents: null,
//       Reporting_Manager: '',
//       Reporting_ManagerId: null,
//       userSuggestions: [],
//       showSuggestions: false
//     };
//   }

//   public componentDidMount(): void {
//     this.props.spHttpClient.get(
//       `${this.props.siteUrl}/_api/web/currentuser`,
//       SPHttpClient.configurations.v1
//     )
//       .then(res => res.json())
//       .then(user => {
//         this.setState({
//           Employee_Name: user.Title,
//           Email_ID: user.Email
//         });
//       });
//   }

//   private calculateNumberOfDays = (start: string, end: string): number => {
//     const startDate = new Date(start);
//     const endDate = new Date(end);
//     if (!isNaN(startDate.getTime()) && !isNaN(endDate.getTime()) && endDate >= startDate) {
//       const timeDiff = endDate.getTime() - startDate.getTime();
//       return Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;
//     }
//     return 0;
//   };

//   private handleInputChange = (
//     event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
//   ) => {
//     const { name, value } = event.target;
//     const updatedState = { ...this.state, [name]: value } as IFormData;

//     if (name === 'Leave_Start_Date' || name === 'Leave_End_Date') {
//       updatedState.Number_of_Days = this.calculateNumberOfDays(
//         name === 'Leave_Start_Date' ? value : this.state.Leave_Start_Date,
//         name === 'Leave_End_Date' ? value : this.state.Leave_End_Date
//       );
//     }

//     this.setState(updatedState);
//   };

//   private handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const file = event.target.files && event.target.files[0];
//     this.setState({ Supporting_Documents: file });
//   };

//   private onReportingManagerInputChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
//     const searchText = event.target.value;
//     this.setState({ Reporting_Manager: searchText });

//     if (searchText.length > 2) {
//       const response = await this.props.spHttpClient.get(
//         `${this.props.siteUrl}/_api/web/siteusers?$filter=startswith(Title,'${searchText}')`,
//         SPHttpClient.configurations.v1
//       );
//       const data = await response.json();
//       this.setState({
//         userSuggestions: data.value,
//         showSuggestions: true
//       });
//     } else {
//       this.setState({ userSuggestions: [], showSuggestions: false });
//     }
//   };

//   private onSelectSuggestion = (user: IUser) => {
//     this.setState({
//       Reporting_Manager: user.Title,
//       Reporting_ManagerId: user.Id,
//       showSuggestions: false
//     });
//   };

//   private handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     const {
//       Title, Email_ID, Leave_Type, Reason, Department,
//       Leave_Start_Date, Leave_End_Date, Number_of_Days,
//       Supporting_Documents, Reporting_ManagerId
//     } = this.state;

//     const itemPayload: any = {
//       Title,
//       Email_ID,
//       Leave_Type,
//       Reason,
//       Department,
//       Leave_Start_Date,
//       Leave_End_Date,
//       Number_of_Days,
//       Reporting_ManagerId
//     };

//     try {
//       const itemResponse = await this.props.spHttpClient.post(
//         `${this.props.siteUrl}/_api/web/lists/getbytitle('Leave Management')/items`,
//         SPHttpClient.configurations.v1,
//         {
//           headers: {
//             'Accept': 'application/json;odata=verbose',
//             'Content-Type': 'application/json;odata=verbose'
//           },
//           body: JSON.stringify(itemPayload)
//         }
//       );

//       if (!itemResponse.ok) {
//         throw new Error('Failed to create list item');
//       }

//       const item = await itemResponse.json();
//       const itemId = item.d.ID;

//       if (Supporting_Documents) {
//         const fileBuffer = await Supporting_Documents.arrayBuffer();
//         await this.props.spHttpClient.post(
//           `${this.props.siteUrl}/_api/web/lists/getbytitle('Leave Management')/items(${itemId})/AttachmentFiles/add(FileName='${Supporting_Documents.name}')`,
//           SPHttpClient.configurations.v1,
//           {
//             headers: {
//               'Accept': 'application/json;odata=verbose'
//             },
//             body: fileBuffer
//           }
//         );
//       }

//       alert("Leave request submitted successfully.");
//       this.setState({
//         Title: '',
//         Employee_Name: this.state.Employee_Name,
//         Email_ID: this.state.Email_ID,
//         Leave_Type: 'Casual Leaves',
//         Reason: '',
//         Department: 'IT',
//         Leave_Start_Date: '',
//         Leave_End_Date: '',
//         Number_of_Days: 0,
//         Supporting_Documents: null,
//         Reporting_Manager: '',
//         Reporting_ManagerId: null,
//         userSuggestions: [],
//         showSuggestions: false
//       });
//     } catch (err) {
//       alert("Error submitting leave request.");
//       console.error(err);
//     }
//   };

//   public render(): React.ReactElement<ILeavemanagementProps> {
//     return (
//       <section className={styles.leaveForm}>
//         <h2>Leave Request Form</h2>
//         <form onSubmit={this.handleSubmit}>
//           <label>Title</label>
//           <input type="text" name="Title" value={this.state.Title} onChange={this.handleInputChange} required />

//           <label>Employee Name</label>
//           <input type="text" name="Employee_Name" value={this.state.Employee_Name} readOnly />

//           <label>Email ID</label>
//           <input type="email" name="Email_ID" value={this.state.Email_ID} readOnly />

//           <label>Leave Type</label>
//           <select name="Leave_Type" value={this.state.Leave_Type} onChange={this.handleInputChange}>
//             <option>Casual Leaves</option>
//             <option>Sick Leaves</option>
//             <option>Earned Leaves</option>
//             <option>Paternity Leaves</option>
//             <option>Maternity Leaves</option>
//           </select>

//           <label>Reason</label>
//           <textarea name="Reason" value={this.state.Reason} onChange={this.handleInputChange}></textarea>

//           <label>Department</label>
//           <select name="Department" value={this.state.Department} onChange={this.handleInputChange}>
//             <option>IT</option>
//             <option>SALES</option>
//             <option>HR</option>
//           </select>

//           <label>Leave Start Date</label>
//           <input type="date" name="Leave_Start_Date" value={this.state.Leave_Start_Date} onChange={this.handleInputChange} />

//           <label>Leave End Date</label>
//           <input type="date" name="Leave_End_Date" value={this.state.Leave_End_Date} onChange={this.handleInputChange} />

//           <label>Number of Days</label>
//           <input type="number" name="Number_of_Days" value={this.state.Number_of_Days} readOnly />

//           <label>Supporting Documents</label>
//           <input type="file" onChange={this.handleFileChange} accept="image/*" />

//           <label>Reporting Manager</label>
//           <div style={{ position: "relative" }}>
//             <input
//               type="text"
//               name="Reporting_Manager"
//               value={this.state.Reporting_Manager}
//               onChange={this.onReportingManagerInputChange}
//               placeholder="Type to search users..."
//               autoComplete="off"
//             />
//             {this.state.showSuggestions && (
//               <ul className={styles.suggestionsList}>
//                 {this.state.userSuggestions.map(user => (
//                   <li key={user.Id} onClick={() => this.onSelectSuggestion(user)}>{user.Title}</li>
//                 ))}
//               </ul>
//             )}
//           </div>

//           <button type="submit">Submit</button>
//         </form>
//       </section>
//     );
//   }
// }


// import * as React from 'react';
// import styles from './Leavemanagement.module.scss';
// import type { ILeavemanagementProps } from './ILeavemanagementProps';
// import { SPHttpClient } from '@microsoft/sp-http';

// interface IUser {
//   Id: number;
//   Title: string;
//   Email: string;
// }

// interface IFormData {
//   Title: string;
//   Employee_Name: string;
//   Email_ID: string;
//   Leave_Type: string;
//   Reason: string;
//   Department: string;
//   Leave_Start_Date: string;
//   Leave_End_Date: string;
//   Number_of_Days: number;
//   Supporting_Documents: File | null;
//   Reporting_Manager: string;
//   Reporting_ManagerId: number | null;
//   userSuggestions: IUser[];
//   showSuggestions: boolean;
// }

// export default class Leavemanagement extends React.Component<ILeavemanagementProps, IFormData> {
//   constructor(props: ILeavemanagementProps) {
//     super(props);
//     this.state = {
//       Title: '',
//       Employee_Name: '',
//       Email_ID: '',
//       Leave_Type: 'Casual Leaves',
//       Reason: '',
//       Department: 'IT',
//       Leave_Start_Date: '',
//       Leave_End_Date: '',
//       Number_of_Days: 0,
//       Supporting_Documents: null,
//       Reporting_Manager: '',
//       Reporting_ManagerId: null,
//       userSuggestions: [],
//       showSuggestions: false
//     };
//   }

//   public componentDidMount(): void {
//     this.props.spHttpClient.get(
//       `${this.props.siteUrl}/_api/web/currentuser`,
//       SPHttpClient.configurations.v1
//     )
//       .then(res => res.json())
//       .then(user => {
//         this.setState({
//           Employee_Name: user.Title,
//           Email_ID: user.Email
//         });
//       });
//   }

//   private calculateNumberOfDays = (start: string, end: string): number => {
//     const startDate = new Date(start);
//     const endDate = new Date(end);
//     if (!isNaN(startDate.getTime()) && !isNaN(endDate.getTime()) && endDate >= startDate) {
//       const timeDiff = endDate.getTime() - startDate.getTime();
//       return Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;
//     }
//     return 0;
//   };

//   private handleInputChange = (
//     event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
//   ) => {
//     const { name, value } = event.target;
//     const updatedState = { ...this.state, [name]: value } as IFormData;

//     if (name === 'Leave_Start_Date' || name === 'Leave_End_Date') {
//       updatedState.Number_of_Days = this.calculateNumberOfDays(
//         name === 'Leave_Start_Date' ? value : this.state.Leave_Start_Date,
//         name === 'Leave_End_Date' ? value : this.state.Leave_End_Date
//       );
//     }

//     this.setState(updatedState);
//   };

//   // Fixed to handle possible null for files
//   private handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const file = event.target.files?.[0];
//     if (!file) return;
//     this.setState({ Supporting_Documents: file });
//   };

//   private onReportingManagerInputChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
//     const searchText = event.target.value;
//     this.setState({ Reporting_Manager: searchText });

//     if (searchText.length > 2) {
//       const response = await this.props.spHttpClient.get(
//         `${this.props.siteUrl}/_api/web/siteusers?$filter=startswith(Title,'${searchText}')`,
//         SPHttpClient.configurations.v1
//       );
//       const data = await response.json();
//       this.setState({
//         userSuggestions: data.value,
//         showSuggestions: true
//       });
//     } else {
//       this.setState({ userSuggestions: [], showSuggestions: false });
//     }
//   };

//   private onSelectSuggestion = (user: IUser) => {
//     this.setState({
//       Reporting_Manager: user.Title,
//       Reporting_ManagerId: user,
//       showSuggestions: false
//     });
//   };

//   private handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     const {
//       Title, Employee_Name, Email_ID, Leave_Type, Reason, Department,
//       Leave_Start_Date, Leave_End_Date, Number_of_Days,
//       Supporting_Documents, Reporting_Manager
//     } = this.state;

//     // SharePoint field internal names and types to match your list schema
//     const itemPayload: any = {
//       Title,
//       Employee_NameId: null, // We'll set below
//       Email_ID,
//       Leave_Type,
//       Reason,
//       Department,
//       Leave_Start_Date,
//       Leave_End_Date,
//       Number_of_Days,
//       Reporting_Manager: Reporting_Manager || null
//     };

//     // Get current user ID for Employee_Name person field
//     try {
//       const currentUserResponse = await this.props.spHttpClient.get(
//         `${this.props.siteUrl}/_api/web/currentuser`,
//         SPHttpClient.configurations.v1
//       );
//       const currentUser = await currentUserResponse.json();
//       itemPayload.Employee_NameId = currentUser.Id;
//     } catch (error) {
//       alert('Error fetching current user info.');
//       return;
//     }

//     // Post list item
//     const itemResponse = await this.props.spHttpClient.post(
//       `${this.props.siteUrl}/_api/web/lists/getbytitle('Leave Management')/items`,
//       SPHttpClient.configurations.v1,
//       {
//         headers: {
//           'Accept': 'application/json;odata=verbose',
//           'Content-Type': 'application/json;odata=verbose'
//         },
//         body: JSON.stringify(itemPayload)
//       }
//     );

//     if (itemResponse.ok) {
//       const item = await itemResponse.json();
//       const itemId = item.d.ID;

//       if (Supporting_Documents) {
//         const fileBuffer = await Supporting_Documents.arrayBuffer();
//         await this.props.spHttpClient.post(
//           `${this.props.siteUrl}/_api/web/lists/getbytitle('Leave Management')/items(${itemId})/AttachmentFiles/add(FileName='${Supporting_Documents.name}')`,
//           SPHttpClient.configurations.v1,
//           {
//             headers: {
//               'Accept': 'application/json;odata=verbose'
//             },
//             body: fileBuffer
//           }
//         );
//       }

//       alert("Leave request submitted successfully.");
//       this.setState({
//         Title: '',
//         Employee_Name,
//         Email_ID,
//         Leave_Type: 'Casual Leaves',
//         Reason: '',
//         Department: 'IT',
//         Leave_Start_Date: '',
//         Leave_End_Date: '',
//         Number_of_Days: 0,
//         Supporting_Documents: null,
//         Reporting_Manager: '',
//         Reporting_Manager: null,
//         userSuggestions: [],
//         showSuggestions: false
//       });
//     } else {
//       alert("Error submitting leave request.");
//     }
//   };

//   public render(): React.ReactElement<ILeavemanagementProps> {
//     return (
//       <section className={styles.leaveForm}>
//         <h2>Leave Request Form</h2>
//         <form onSubmit={this.handleSubmit}>
//           <label>Title</label>
//           <input type="text" name="Title" value={this.state.Title} onChange={this.handleInputChange} required />

//           <label>Employee Name</label>
//           <input type="text" name="Employee_Name" value={this.state.Employee_Name} readOnly />

//           <label>Email ID</label>
//           <input type="email" name="Email_ID" value={this.state.Email_ID} readOnly />

//           <label>Leave Type</label>
//           <select name="Leave_Type" value={this.state.Leave_Type} onChange={this.handleInputChange}>
//             <option>Casual Leaves</option>
//             <option>Sick Leaves</option>
//             <option>Earned Leaves</option>
//             <option>Paternity Leaves</option>
//             <option>Maternity Leaves</option>
//           </select>

//           <label>Reason</label>
//           <textarea name="Reason" value={this.state.Reason} onChange={this.handleInputChange}></textarea>

//           <label>Department</label>
//           <select name="Department" value={this.state.Department} onChange={this.handleInputChange}>
//             <option>IT</option>
//             <option>SALES</option>
//             <option>HR</option>
//           </select>

//           <label>Leave Start Date</label>
//           <input type="date" name="Leave_Start_Date" value={this.state.Leave_Start_Date} onChange={this.handleInputChange} />

//           <label>Leave End Date</label>
//           <input type="date" name="Leave_End_Date" value={this.state.Leave_End_Date} onChange={this.handleInputChange} />

//           <label>Number of Days</label>
//           <input type="number" name="Number_of_Days" value={this.state.Number_of_Days} readOnly />

//           <label>Reporting Manager</label>
//           <div style={{ position: "relative" }}>
//             <input
//               type="text"
//               name="Reporting_Manager"
//               value={this.state.Reporting_Manager}
//               onChange={this.onReportingManagerInputChange}
//               placeholder="Type to search users..."
//               autoComplete="off"
//             />
//             {this.state.showSuggestions && (
//               <ul className={styles.suggestionsList}>
//                 {this.state.userSuggestions.map(user => (
//                   <li key={user.Id} onClick={() => this.onSelectSuggestion(user)}>{user.Title}</li>
//                 ))}
//               </ul>
//             )}
//           </div>

//           <label>Supporting Documents</label>
//           <input type="file" onChange={this.handleFileChange} accept="image/*" />

//           <button type="submit">Submit</button>
//         </form>
//       </section>
//     );
//   }
// }
