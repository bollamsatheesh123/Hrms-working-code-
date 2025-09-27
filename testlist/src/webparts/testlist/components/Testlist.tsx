import * as React from 'react';
import styles from './Testlist.module.scss';
import type { ITestlistProps } from './ITestlistProps';
import { sp } from '@pnp/sp/presets/all';

interface IUser {
  Id: number;
  Title: string;
  Email: string;
}

interface ITestlistState {
  employeeName: string;
  emailId: string;
  leaveType: string;
  reason: string;
  department: string;
  leaveStartDate: string;
  leaveEndDate: string;
  numberOfDays: number;
  reportingManagerId: number;
  reportingManagerName: string;
  allUsers: IUser[];
  isSaving: boolean;
}

export default class Testlist extends React.Component<ITestlistProps, ITestlistState> {
  constructor(props: ITestlistProps) {
    super(props);
    this.state = {
      employeeName: '',
      emailId: '',
      leaveType: 'sick',
      reason: '',
      department: 'IT',
      leaveStartDate: '',
      leaveEndDate: '',
      numberOfDays: 0,
      reportingManagerId: 0,
      reportingManagerName: '',
      allUsers: [],
      isSaving: false,
    };
  }

  componentDidMount() {
    sp.setup({ spfxContext: this.props.context });
    this.loadCurrentUser();
    this.loadAllUsers();
  }

  async loadCurrentUser() {
    try {
      const user = await sp.web.currentUser.get();
      this.setState({
        employeeName: user.Title,
        emailId: user.Email,
      });
    } catch (error) {
      console.error('Error fetching user info', error);
    }
  }

  async loadAllUsers() {
    try {
      const users = await sp.web.siteUsers();
      const peopleOnly = users.filter((u: any) => u.PrincipalType === 1 && u.Email);
      this.setState({ allUsers: peopleOnly });
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  }

  calculateNumberOfDays = (startDate: string, endDate: string) => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const diffTime = end.getTime() - start.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 3600 * 24)) + 1;
      return diffDays > 0 ? diffDays : 0;
    }
    return 0;
  };

  handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    this.setState(
      { [name]: value } as unknown as Pick<ITestlistState, keyof ITestlistState>,
      () => {
        if (name === 'leaveStartDate' || name === 'leaveEndDate') {
          const numberOfDays = this.calculateNumberOfDays(
            this.state.leaveStartDate,
            this.state.leaveEndDate
          );
          this.setState({ numberOfDays });
        }
      }
    );
  };

  handleManagerChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = parseInt(event.target.value, 10);
    const selectedUser = this.state.allUsers.find((u) => u.Id === selectedId);
    this.setState({
      reportingManagerId: selectedId,
      reportingManagerName: selectedUser ? selectedUser.Title : '',
    });
  };

  handleSubmit = async () => {
    const {
      employeeName,
      emailId,
      leaveType,
      reason,
      department,
      leaveStartDate,
      leaveEndDate,
      numberOfDays,
      reportingManagerId,
    } = this.state;

    if (!leaveStartDate || !leaveEndDate || !reason || !reportingManagerId) {
      alert('Please fill all required fields: Start Date, End Date, Reason, and Reporting Manager.');
      return;
    }

    this.setState({ isSaving: true });

    try {
      await sp.web.lists.getByTitle('Testlist').items.add({
  Title: `${employeeName} - Leave Request`,
  EmployeeNameId: (this.props.context.pageContext.user as any).id,
  EmailId: emailId,
  LeaveType: leaveType,
  Reason: reason,
  Department: department,
  LeaveStartDate: leaveStartDate,
  LeaveEndDate: leaveEndDate,
  NumberOfDays: numberOfDays,
  ReportingManagerNameId: reportingManagerId,
  ApprovalStatus: 'Pending',
  SubmitDate: new Date(),
});


      alert('Leave request submitted successfully!');
      this.setState({
        leaveType: 'sick',
        reason: '',
        department: 'IT',
        leaveStartDate: '',
        leaveEndDate: '',
        numberOfDays: 0,
        reportingManagerId: 0,
        reportingManagerName: '',
      });
    } catch (error) {
      console.error('Error submitting leave request:', error);
      alert('Failed to submit leave request.');
    } finally {
      this.setState({ isSaving: false });
    }
  };

  public render(): React.ReactElement<ITestlistProps> {
    const {
      employeeName,
      emailId,
      leaveType,
      reason,
      department,
      leaveStartDate,
      leaveEndDate,
      numberOfDays,
      reportingManagerId,
      allUsers,
      isSaving,
    } = this.state;

    return (
      <section className={styles.testlist}>
        <h2>Leave Request Form</h2>
        <div>
          <label>Employee Name:</label>
          <input type="text" value={employeeName} disabled />
        </div>
        <div>
          <label>Email ID:</label>
          <input type="email" value={emailId} disabled />
        </div>
        <div>
          <label>Leave Type:</label>
          <select name="leaveType" value={leaveType} onChange={this.handleInputChange}>
            <option value="sick">Sick</option>
            <option value="casual">Casual</option>
            <option value="paternity">Paternity</option>
            <option value="maternity">Maternity</option>
          </select>
        </div>
        <div>
          <label>Reason:</label>
          <textarea name="reason" value={reason} onChange={this.handleInputChange} />
        </div>
        <div>
          <label>Department:</label>
          <select name="department" value={department} onChange={this.handleInputChange}>
            <option value="IT">IT</option>
            <option value="SALES">SALES</option>
            <option value="HR">HR</option>
          </select>
        </div>
        <div>
          <label>Leave Start Date:</label>
          <input type="date" name="leaveStartDate" value={leaveStartDate} onChange={this.handleInputChange} />
        </div>
        <div>
          <label>Leave End Date:</label>
          <input type="date" name="leaveEndDate" value={leaveEndDate} onChange={this.handleInputChange} />
        </div>
        <div>
          <label>Number of Days:</label>
          <input type="number" value={numberOfDays} readOnly />
        </div>
        <div>
          <label>Reporting Manager:</label>
          <select value={reportingManagerId} onChange={this.handleManagerChange}>
            <option value={0}>-- Select Manager --</option>
            {allUsers.map((user) => (
              <option key={user.Id} value={user.Id}>
                {user.Title}
              </option>
            ))}
          </select>
        </div>
        <div>
          <button disabled={isSaving} onClick={this.handleSubmit}>
            {isSaving ? 'Submitting...' : 'Submit Leave Request'}
          </button>
        </div>
      </section>
    );
  }
}
