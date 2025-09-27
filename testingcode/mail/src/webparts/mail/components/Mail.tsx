import * as React from 'react';
import { sp } from "@pnp/sp/presets/all";
import { PeoplePicker, PrincipalType } from "@pnp/spfx-controls-react/lib/PeoplePicker";
import { DatePicker, DayOfWeek } from 'office-ui-fabric-react/lib/DatePicker';
import { PrimaryButton, TextField, Label } from 'office-ui-fabric-react';
import { IMailProps } from './IMailProps';
import styles from './Mail.module.scss';

interface IMailState {
  title: string;
  employeeName: string;
  employeeEmail: string;
  reportingManager: any;
  submitDate: Date | undefined;
  saving: boolean;
}

export default class Mail extends React.Component<IMailProps, IMailState> {
  constructor(props: IMailProps) {
    super(props);

    this.state = {
      title: '',
      employeeName: '',
      employeeEmail: '',
      reportingManager: null,
      submitDate: new Date(),
      saving: false
    };

    sp.setup({ spfxContext: this.props.context });
  }

  componentDidMount() {
    sp.web.currentUser.get().then(user => {
      this.setState({ employeeName: user.Title, employeeEmail: user.Email });
    });
  }

  private onTitleChange = (_ev: any, val?: string) => {
    this.setState({ title: val || '' });
  };

  private onManagerChange = (items?: any[]) => {
    if (items && items.length > 0) {
      this.setState({ reportingManager: items[0] });
    } else {
      this.setState({ reportingManager: null });
    }
  };

  private onDateChange = (date?: Date | null) => {
    this.setState({ submitDate: date ?? undefined });
  };

  private onSubmit = async () => {
    const { title, employeeEmail, reportingManager, submitDate } = this.state;
    if (!title) {
      alert("Please enter a title.");
      return;
    }
    if (!reportingManager) {
      alert("Please select a reporting manager.");
      return;
    }

    this.setState({ saving: true });

    try {
      await sp.web.lists.getByTitle("YourListName").items.add({
        Title: title,
        EmployeeName: employeeEmail,
        ReportingManager: reportingManager.secondaryText || reportingManager.text,
        SubmitDate: submitDate ? submitDate.toISOString() : null,
      });
      alert("Data submitted successfully!");
      this.setState({
        title: '',
        reportingManager: null,
        submitDate: new Date(),
        saving: false
      });
    } catch (error) {
      console.error(error);
      alert("Error submitting data.");
      this.setState({ saving: false });
    }
  };

  public render() {
    return (
      <section className={styles.section}>
        <Label className={styles.label}>Title</Label>
        <TextField
          className={styles.input}
          value={this.state.title}
          onChange={this.onTitleChange}
          placeholder="Enter title"
        />

        <Label className={styles.label}>Employee Name (auto-filled)</Label>
        <TextField
          className={styles.input}
          value={this.state.employeeName}
          disabled
        />

        <Label className={styles.label}>Reporting Manager</Label>
        <PeoplePicker
          context={this.props.context}
          personSelectionLimit={1}
          showtooltip={true}
          required={true}
          onChange={this.onManagerChange}
          principalTypes={[PrincipalType.User]}
          resolveDelay={500}
          className={styles.input}
        />

        <Label className={styles.label}>Submit Date</Label>
        <DatePicker
          className={styles.input}
          value={this.state.submitDate}
          onSelectDate={this.onDateChange}
          firstDayOfWeek={DayOfWeek.Monday}
        />

        <PrimaryButton
          text={this.state.saving ? "Submitting..." : "Submit"}
          onClick={this.onSubmit}
          disabled={this.state.saving}
          style={{ marginTop: 20 }}
        />
      </section>
    );
  }
}
