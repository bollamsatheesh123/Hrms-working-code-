import * as React from 'react';
import styles from './Testing.module.scss';
import type { ITestingProps } from './ITestingProps';
import { sp } from '@pnp/sp/presets/all';

interface ITestingState {
  title: string;
  employeeName: string;
  email: string;
  leaveStartDate: string;
  leaveEndDate: string;
  totalDays: number;
  message: string;
}

export default class Testing extends React.Component<ITestingProps, ITestingState> {
  constructor(props: ITestingProps) {
    super(props);

    this.state = {
      title: '',
      employeeName: '',
      email: '',
      leaveStartDate: '',
      leaveEndDate: '',
      totalDays: 0,
      message: ''
    };
  }

  public async componentDidMount() {
    try {
      const user = await sp.web.currentUser.get();
      this.setState({
        employeeName: user.Title,
        email: user.Email
      });
    } catch (error) {
      this.setState({ message: 'Failed to fetch user info.' });
    }
  }

  private onTitleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ title: event.target.value });
  };

  private onLeaveStartDateChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ leaveStartDate: event.target.value }, this.calculateTotalDays);
  };

  private onLeaveEndDateChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ leaveEndDate: event.target.value }, this.calculateTotalDays);
  };

  private calculateTotalDays = () => {
    const { leaveStartDate, leaveEndDate } = this.state;
    if (leaveStartDate && leaveEndDate) {
      const start = new Date(leaveStartDate);
      const end = new Date(leaveEndDate);
      const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
      this.setState({ totalDays: diff > 0 ? diff : 0 });
    }
  };

  private saveData = async () => {
    const { title, employeeName, email, leaveStartDate, leaveEndDate, totalDays } = this.state;

    if (!title || !leaveStartDate || !leaveEndDate || totalDays <= 0) {
      this.setState({ message: "Please fill all fields correctly." });
      return;
    }

    try {
      await sp.web.lists.getByTitle("testingg").items.add({
        Title: title,
        employeeName,
        email,
        leaveStartDate,
        leaveEndDate,
        totalDays
      });

      this.setState({
        message: "Data saved successfully!",
        title: '',
        leaveStartDate: '',
        leaveEndDate: '',
        totalDays: 0
      });
    } catch (error) {
      this.setState({ message: "Error saving data: " + error });
    }
  };

  public render(): React.ReactElement<ITestingProps> {
    const { title, employeeName, email, leaveStartDate, leaveEndDate, totalDays, message } = this.state;

    return (
      <section className={styles.testing}>
        <h2>Leave Request Form</h2>

        <div>
          <label htmlFor="title">Title:</label><br />
          <input type="text" id="title" value={title} onChange={this.onTitleChange} />
        </div>

        <div>
          <label>Employee Name:</label><br />
          <input type="text" value={employeeName} readOnly />
        </div>

        <div>
          <label>Email:</label><br />
          <input type="email" value={email} readOnly />
        </div>

        <div>
          <label>Leave Start Date:</label><br />
          <input type="date" value={leaveStartDate} onChange={this.onLeaveStartDateChange} />
        </div>

        <div>
          <label>Leave End Date:</label><br />
          <input type="date" value={leaveEndDate} onChange={this.onLeaveEndDateChange} />
        </div>

        <div>
          <label>Total Days:</label><br />
          <input type="number" value={totalDays} readOnly />
        </div>

        <button onClick={this.saveData}>Save</button>

        {message && <p>{message}</p>}
      </section>
    );
  }
}
