import * as React from 'react';
import styles from './Peoplepicker.module.scss';
import { IPeoplepickerProps } from './IPeoplepickerProps';
import { TextField, PrimaryButton } from '@fluentui/react';
import { PeoplePicker, PrincipalType, IPeoplePickerContext } from '@pnp/spfx-controls-react/lib/PeoplePicker';
import { sp } from '@pnp/sp/presets/all';
import '@pnp/sp/webs';
import '@pnp/sp/lists';
import '@pnp/sp/items';

interface IPeoplepickerState {
  title: string;
  employeeEmail: string;
  managerEmail: string;
}

export default class Peoplepicker extends React.Component<IPeoplepickerProps, IPeoplepickerState> {

  constructor(props: IPeoplepickerProps) {
    super(props);
    this.state = {
      title: '',
      employeeEmail: '',
      managerEmail: ''
    };
  }

  private handleSubmit = async () => {
    const { title, employeeEmail, managerEmail } = this.state;

    try {
      const employeeUser = await sp.web.ensureUser(employeeEmail);
      const managerUser = await sp.web.ensureUser(managerEmail);

      await sp.web.lists.getByTitle("peoplepicker").items.add({
        Title: title,
        EmployeeNameId: employeeUser.data.Id,
        ReportingManagerId: managerUser.data.Id
      });

      alert("Submitted successfully!");
      this.setState({ title: '', employeeEmail: '', managerEmail: '' });
    }
    catch (error: any) {
      console.error("Error submitting item:", error);
      alert("Error: " + (error.message || error));
    }
  };

  private onEmployeeChange = (items: any[]) => {
    const email = items.length > 0 ? items[0].secondaryText : '';
    this.setState({ employeeEmail: email });
  };

  private onManagerChange = (items: any[]) => {
    const email = items.length > 0 ? items[0].secondaryText : '';
    this.setState({ managerEmail: email });
  };

  public render(): React.ReactElement<IPeoplepickerProps> {

    // Workaround: cast spHttpClient to 'any' to avoid SPHttpClient type conflicts
    const peoplePickerContext: IPeoplePickerContext = {
      absoluteUrl: this.props.context.pageContext.web.absoluteUrl,
      msGraphClientFactory: this.props.context.msGraphClientFactory,
      spHttpClient: this.props.context.spHttpClient as any
    };

    return (
      <section className={styles.peoplepicker}>
        <TextField
          label="Title"
          value={this.state.title}
          onChange={(e, newValue) => this.setState({ title: newValue || '' })}
          required
        />

        <PeoplePicker
          context={peoplePickerContext}
          titleText="Employee Name"
          personSelectionLimit={1}
          required={true}
          showtooltip={true}
          principalTypes={[PrincipalType.User]}
          onChange={this.onEmployeeChange}
        />

        <PeoplePicker
          context={peoplePickerContext}
          titleText="Reporting Manager"
          personSelectionLimit={1}
          required={true}
          showtooltip={true}
          principalTypes={[PrincipalType.User]}
          onChange={this.onManagerChange}
        />

        <PrimaryButton
          text="Submit"
          onClick={this.handleSubmit}
          disabled={!this.state.title || !this.state.employeeEmail || !this.state.managerEmail}
        />
      </section>
    );
  }
}
