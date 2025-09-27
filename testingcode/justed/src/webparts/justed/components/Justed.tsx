import * as React from 'react';
import styles from './Justed.module.scss';
import type { IJustedProps } from './IJustedProps';
import { sp } from "@pnp/sp/presets/all";
import { graphfi, GraphFI } from "@pnp/graph/presets/all";
import { SPFx as GraphSPFx } from "@pnp/graph";

interface IJustedState {
  title: string;
  employeeName: string;
  employeeId: number | null;
  reportingManager: string;
  isSubmitting: boolean;
  allUsers: string[];
}

export default class Justed extends React.Component<IJustedProps, IJustedState> {
  private graph: GraphFI;

  constructor(props: IJustedProps) {
    super(props);
    this.state = {
      title: '',
      employeeName: '',
      employeeId: null,
      reportingManager: '',
      isSubmitting: false,
      allUsers: []
    };

    sp.setup({ spfxContext: this.props.context });
    this.graph = graphfi().using(GraphSPFx(this.props.context));
  }

  public async componentDidMount() {
    try {
      const user = await sp.web.currentUser.get();
      const ensuredUser = await sp.web.ensureUser(user.LoginName);

      const users = await this.graph.users();
      const emailList: string[] = users
        .filter(u => u.mail)
        .map(u => u.mail as string);

      this.setState({
        employeeName: user.Title,
        employeeId: ensuredUser.data.Id,  // <-- Fixed here
        allUsers: emailList
      });
    } catch (error) {
      console.error("Error loading user or users list:", error);
    }
  }

  private handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ title: event.target.value });
  };

  private handleManagerChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    this.setState({ reportingManager: event.target.value });
  };

  private handleSubmit = async () => {
    const { title, employeeId, reportingManager } = this.state;

    if (!title || !employeeId || !reportingManager) {
      alert("Please complete all fields.");
      return;
    }

    this.setState({ isSubmitting: true });

    try {
      await sp.web.lists.getByTitle("justed").items.add({
        Title: title,
        EmployeeNameId: employeeId,
        ReportingManager: reportingManager
      });

      alert("Item submitted successfully!");
      this.setState({ title: '', reportingManager: '' });
    } catch (error) {
      console.error("Error submitting item: ", error);
      alert("Submission failed.");
    } finally {
      this.setState({ isSubmitting: false });
    }
  };

  public render(): React.ReactElement<IJustedProps> {
    const {
      title,
      employeeName,
      reportingManager,
      isSubmitting,
      allUsers
    } = this.state;

    return (
      <section className={styles.justed}>
        <h3>Submit to Justed List</h3>

        <p><strong>Employee Name:</strong> {employeeName || 'Loading...'}</p>

        <input
          type="text"
          placeholder="Enter Title"
          value={title}
          onChange={this.handleInputChange}
          style={{ padding: '8px', width: '250px', marginBottom: '10px' }}
        />

        <div>
          <label><strong>Select Reporting Manager (Email):</strong></label><br />
          <select
            value={reportingManager}
            onChange={this.handleManagerChange}
            style={{ padding: '8px', width: '260px' }}
          >
            <option value="">-- Select Manager --</option>
            {allUsers.map(email => (
              <option key={email} value={email}>{email}</option>
            ))}
          </select>
        </div>

        <div style={{ marginTop: '15px' }}>
          <button
            disabled={isSubmitting}
            onClick={this.handleSubmit}
            style={{ padding: '10px 20px' }}
          >
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>
        </div>
      </section>
    );
  }
}
