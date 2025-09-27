import * as React from 'react';
import { TextField, Dropdown, IDropdownOption, PrimaryButton, DatePicker, Spinner, SpinnerSize } from '@fluentui/react';
import styles from './Testinglist.module.scss';
import type { ITestinglistProps } from './ITestinglistProps';

import { sp } from "@pnp/sp/presets/all";
import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";
import "@pnp/sp/site-users";

interface ILeaveFormState {
  title: string;
  employeeName: any;
  leaveType: string;
  startDate: Date | undefined;
  endDate: Date | undefined;
  totalDays: number;
  status: string;
  submitDate: Date;
  reportingManagerEmail: string;
  reportingManagerId: number | null;
  reportingManagerOptions: IDropdownOption[];
  isLoadingUsers: boolean;
}

export default class Testinglist extends React.Component<ITestinglistProps, ILeaveFormState> {
  private userSearchTimeout: any;

  constructor(props: ITestinglistProps) {
    super(props);
    this.state = {
      title: '',
      employeeName: null,
      leaveType: '',
      startDate: undefined,
      endDate: undefined,
      totalDays: 0,
      status: 'Pending',
      submitDate: new Date(),
      reportingManagerEmail: '',
      reportingManagerId: null,
      reportingManagerOptions: [],
      isLoadingUsers: false
    };
  }

  public async componentDidMount() {
    try {
      const currentUser = await sp.web.currentUser();
      const userDetails = await sp.web.siteUsers.getById(currentUser.Id).get();

      this.setState({
        employeeName: userDetails,
        title: `${userDetails.Title} Leave Request`
      });
    } catch (error) {
      console.error("Error fetching current user", error);
    }
  }

  private _calculateTotalDays = () => {
    const { startDate, endDate } = this.state;
    if (startDate && endDate && endDate >= startDate) {
      const diffTime = endDate.getTime() - startDate.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      this.setState({ totalDays: diffDays });
    } else {
      this.setState({ totalDays: 0 });
    }
  };

  private _onSubmit = async () => {
    const {
      title,
      employeeName,
      leaveType,
      startDate,
      endDate,
      totalDays,
      status,
      submitDate,
      reportingManagerId
    } = this.state;

    if (!leaveType || !startDate || !endDate || !reportingManagerId) {
      alert('Please fill all required fields.');
      return;
    }

    try {
      await sp.web.lists.getByTitle("profilelist").items.add({
        Title: title,
        EmployeeNameId: employeeName.Id,
        LeaveType: leaveType,
        StartDate: startDate,
        EndDate: endDate,
        TotalDays: totalDays,
        Status: status,
        SubmitDate: submitDate,
        ReportingManagerId: reportingManagerId
      });

      alert("Leave request submitted successfully!");
      // Optionally reset form here
    } catch (error) {
      console.error("Error submitting leave request", error);
      alert("Error submitting form.");
    }
  };

  private _onReportingManagerFilter = (filterText: string) => {
    if (this.userSearchTimeout) {
      clearTimeout(this.userSearchTimeout);
    }
    this.setState({ isLoadingUsers: true });

    this.userSearchTimeout = setTimeout(async () => {
      try {
        let users: any[] = [];
        if (filterText.length > 0) {
          users = await sp.web.siteUsers
            .filter(`substringof('${filterText}',Email) or substringof('${filterText}',Title)`)
            .top(10)
            .get();
        }
        const options = users.map(u => ({
          key: u.Id,
          text: `${u.Title} (${u.Email})`,
          data: u
        }));
        this.setState({ reportingManagerOptions: options, isLoadingUsers: false });
      } catch (error) {
        console.error("Error fetching users", error);
        this.setState({ isLoadingUsers: false });
      }
    }, 500); // debounce 500ms
  };

  private _onReportingManagerChange = (
    event: React.FormEvent<HTMLDivElement>,
    option?: IDropdownOption
  ) => {
    if (option) {
      this.setState({
        reportingManagerEmail: option.text,
        reportingManagerId: option.key as number
      });
    } else {
      this.setState({
        reportingManagerEmail: '',
        reportingManagerId: null
      });
    }
  };

  public render(): React.ReactElement<ITestinglistProps> {
    const leaveOptions: IDropdownOption[] = [
      { key: 'Sick Leave', text: 'Sick Leave' },
      { key: 'Casual Leave', text: 'Casual Leave' },
      { key: 'Paid Leave', text: 'Paid Leave' }
    ];

    return (
      <section className={styles.testinglist}>
        <h2>Leave Request Form</h2>

        <TextField
          label="Title"
          value={this.state.title}
          onChange={(e, val) => this.setState({ title: val || '' })}
        />

        <TextField
          label="Employee Name"
          value={this.state.employeeName?.Title || ''}
          disabled
        />

        <Dropdown
          label="Leave Type"
          options={leaveOptions}
          selectedKey={this.state.leaveType}
          onChange={(e, option) => this.setState({ leaveType: option?.key as string })}
        />

        <DatePicker
          label="Start Date"
          value={this.state.startDate}
          onSelectDate={(date) => this.setState({ startDate: date ?? undefined }, this._calculateTotalDays)}
          placeholder="Select start date"
        />

        <DatePicker
          label="End Date"
          value={this.state.endDate}
          onSelectDate={(date) => this.setState({ endDate: date ?? undefined }, this._calculateTotalDays)}
          placeholder="Select end date"
        />

        <TextField
          label="Total Days"
          value={this.state.totalDays.toString()}
          disabled
        />

        <TextField
          label="Status"
          value={this.state.status}
          disabled
        />

        <TextField
          label="Submit Date"
          value={this.state.submitDate.toLocaleDateString()}
          disabled
        />

        <TextField
          label="Reporting Manager (Search by name or email)"
          value={this.state.reportingManagerEmail}
          onChange={(e, val) => {
            this.setState({ reportingManagerEmail: val || '', reportingManagerId: null });
            this._onReportingManagerFilter(val || '');
          }}
          placeholder="Type to search users..."
        />

        {this.state.isLoadingUsers && <Spinner size={SpinnerSize.small} label="Loading users..." />}

        <Dropdown
          label="Select Reporting Manager"
          options={this.state.reportingManagerOptions}
          selectedKey={this.state.reportingManagerId ?? undefined}
          onChange={this._onReportingManagerChange}
          placeholder="Select a user"
          styles={{ dropdown: { width: 300 } }}
        />

        <PrimaryButton text="Submit" onClick={this._onSubmit} />
      </section>
    );
  }
}
