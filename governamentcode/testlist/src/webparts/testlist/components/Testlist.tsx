import * as React from 'react';
import styles from './Testlist.module.scss';
import type { ITestlistProps } from './ITestlistProps';

import { sp } from '@pnp/sp/presets/all';
import { PeoplePicker, PrincipalType } from '@pnp/spfx-controls-react/lib/PeoplePicker';

interface ITestlistState {
  title: string;
  employeeName: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  status: string;
  submitDate: string;
  reportingManager: any[];
  submitting: boolean;
}

const leaveTypes = [
  { key: 'CasualLeave', text: 'Casual Leave' },
  { key: 'SickLeave', text: 'Sick Leave' },
  { key: 'PaidLeave', text: 'Paid Leave' },
];

export default class Testlist extends React.Component<ITestlistProps, ITestlistState> {
  peoplePickerContext: IPeoplePickerContext;
  constructor(props: ITestlistProps) {
    super(props);
    this.state = {
      title: '',
      employeeName: '',
      leaveType: '',
      startDate: '',
      endDate: '',
      totalDays: 0,
      status: 'Pending',
      submitDate: new Date().toISOString().substring(0, 10),
      reportingManager: [],
      submitting: false,
    };
  }

  componentDidMount() {
    this.loadCurrentUser();
  }

  private async loadCurrentUser() {
    try {
      const user = await sp.web.currentUser();
      this.setState({ employeeName: user.Title });
    } catch (error) {
      console.error('Error fetching current user:', error);
    }
  }

  private handleInputChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    this.setState({ [name]: value } as unknown as Pick<ITestlistState, keyof ITestlistState>, () => {
      if (name === 'startDate' || name === 'endDate') {
        this.calculateTotalDays();
      }
    });
  };

  private calculateTotalDays() {
    const { startDate, endDate } = this.state;
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const diff = end.getTime() - start.getTime();
      const days = diff >= 0 ? Math.floor(diff / (1000 * 3600 * 24)) + 1 : 0;
      this.setState({ totalDays: days });
    } else {
      this.setState({ totalDays: 0 });
    }
  }

  private onPeoplePickerChange = (items: any[]) => {
    this.setState({ reportingManager: items });
  };

  private submitForm = async () => {
    const { title, leaveType, startDate, endDate, totalDays, reportingManager } = this.state;

    if (!title || !leaveType || !startDate || !endDate || totalDays <= 0 || reportingManager.length === 0) {
      alert('Please fill all required fields.');
      return;
    }

    this.setState({ submitting: true });

    try {
      const currentUser = await sp.web.currentUser();

      await sp.web.lists.getByTitle('LeaveRequests').items.add({
        Title: title,
        EmployeeNameId: currentUser.Id, // Person or Group field requires Id
        LeaveType: leaveType,
        StartDate: startDate,
        EndDate: endDate,
        TotalDays: totalDays,
        Status: 'Pending',
        SubmitDate: this.state.submitDate,
        ReportingManagerId: reportingManager[0].id,
      });

      alert('Leave request submitted successfully.');

      this.setState({
        title: '',
        leaveType: '',
        startDate: '',
        endDate: '',
        totalDays: 0,
        status: 'Pending',
        submitDate: new Date().toISOString().substring(0, 10),
        reportingManager: [],
        submitting: false,
      });
    } catch (error) {
      console.error('Error submitting leave request:', error);
      alert('Error submitting leave request, check console for details.');
      this.setState({ submitting: false });
    }
  };

  public render(): React.ReactElement<ITestlistProps> {
    const {
      title,
      employeeName,
      leaveType,
      startDate,
      endDate,
      totalDays,
      status,
      submitDate,
      reportingManager,
      submitting,
    } = this.state;

    return (
      <section className={styles.testlist}>
        <h2>Leave Request Form</h2>

        <label>Title:</label>
        <input
          type="text"
          name="title"
          value={title}
          onChange={this.handleInputChange}
          required
        />
        <br />

        <label>Employee Name:</label>
        <input type="text" value={employeeName} disabled />
        <br />

        <label>Leave Type:</label>
        <select name="leaveType" value={leaveType} onChange={this.handleInputChange} required>
          <option value="">Select Leave Type</option>
          {leaveTypes.map((lt) => (
            <option key={lt.key} value={lt.key}>
              {lt.text}
            </option>
          ))}
        </select>
        <br />

        <label>Start Date:</label>
        <input
          type="date"
          name="startDate"
          value={startDate}
          onChange={this.handleInputChange}
          required
        />
        <br />

        <label>End Date:</label>
        <input
          type="date"
          name="endDate"
          value={endDate}
          onChange={this.handleInputChange}
          required
        />
        <br />

        <label>Total Days:</label>
        <input type="number" value={totalDays} readOnly />
        <br />

        <label>Status:</label>
        <input type="text" value={status} disabled />
        <br />

        <label>Submit Date:</label>
        <input type="date" value={submitDate} disabled />
        <br />

        <label>Reporting Manager:</label>
        <PeoplePicker
  context={this.peoplePickerContext}
  personSelectionLimit={1}
  showtooltip={true}
  required={true}
  principalTypes={[PrincipalType.User]}
  onChange={this.onPeoplePickerChange}
  ensureUser={true}
  resolveDelay={500}
  defaultSelectedUsers={reportingManager.map((user) => user.loginName)}
/>

        <br />

        <button onClick={this.submitForm} disabled={submitting}>
          {submitting ? 'Submitting...' : 'Submit Leave Request'}
        </button>
      </section>
    );
  }
}
