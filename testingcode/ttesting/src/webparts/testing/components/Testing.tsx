import * as React from 'react';
import styles from './Testing.module.scss';
import type { ITestingProps } from './ITestingProps';
import { sp } from "@pnp/sp/presets/all";

interface ITestingState {
  title: string;
  employeeName: string;
  email: string;
}

export default class Testing extends React.Component<ITestingProps, ITestingState> {
  constructor(props: ITestingProps) {
    super(props);
    this.state = {
      title: '',
      employeeName: '',
      email: ''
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
      console.error("Error fetching user profile", error);
    }
  }

  private handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    this.setState({ [name]: value } as unknown as Pick<ITestingState, keyof ITestingState>);
  };

  private handleSubmit = async () => {
    const { title, employeeName, email } = this.state;
    try {
      await sp.web.lists.getByTitle("profile").items.add({
        Title: title,
        EmployeeName: employeeName,
        Email: email
      });
      alert("Item submitted successfully");
      this.setState({ title: '' }); // reset form title only
    } catch (error) {
      console.error("Error saving item:", error);
      alert("Error submitting item");
    }
  };

  public render(): React.ReactElement<ITestingProps> {
    return (
      <section className={styles.testing}>
        <h2>Submit Employee Info</h2>
        <div>
          <label>Title:</label><br />
          <input
            type="text"
            name="title"
            value={this.state.title}
            onChange={this.handleInputChange}
          /><br /><br />

          <label>Employee Name:</label><br />
          <input
            type="text"
            name="employeeName"
            value={this.state.employeeName}
            disabled
          /><br /><br />

          <label>Email:</label><br />
          <input
            type="email"
            name="email"
            value={this.state.email}
            disabled
          /><br /><br />

          <button onClick={this.handleSubmit}>Submit</button>
        </div>
      </section>
    );
  }
}
