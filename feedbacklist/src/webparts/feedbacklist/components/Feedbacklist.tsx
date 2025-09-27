import * as React from 'react';
import styles from './Feedbacklist.module.scss';
import type { IFeedbacklistProps } from './IFeedbacklistProps';
import { sp } from "@pnp/sp/presets/all";

export interface IFeedbacklistState {
  Title: string;
  Name: string;
  Email: string;
  Suggestion: string;
  DateSubmitted: string;  // yyyy-mm-dd for input type="date"
  submitting: boolean;
  errorMessage: string;
  successMessage: string;
}

type InputNames = "Title" | "Name" | "Email" | "Suggestion" | "DateSubmitted";

export default class Feedbacklist extends React.Component<IFeedbacklistProps, IFeedbacklistState> {
  constructor(props: IFeedbacklistProps) {
    super(props);
    this.state = {
      Title: '',
      Name: '',
      Email: '',
      Suggestion: '',
      DateSubmitted: this.getTodayDateString(),
      submitting: false,
      errorMessage: '',
      successMessage: ''
    };
  }

  private getTodayDateString(): string {
    const today = new Date();
    return today.toISOString().substring(0, 10); // yyyy-mm-dd
  }

  private validateEmail(email: string): boolean {
    const re = /\S+@\S+\.\S+/;
    return re.test(email);
  }

  private onInputChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { name, value } = event.target;
    if (
      name === "Title" ||
      name === "Name" ||
      name === "Email" ||
      name === "Suggestion" ||
      name === "DateSubmitted"
    ) {
      this.setState({ [name]: value, errorMessage: '', successMessage: '' } as unknown as Pick<IFeedbacklistState, InputNames>);
    }
  };

  private onSubmit = async (event: React.FormEvent): Promise<void> => {
    event.preventDefault();

    const { Title, Name, Email, Suggestion, DateSubmitted } = this.state;

    if (!Title || !Name || !Email || !Suggestion || !DateSubmitted) {
      this.setState({ errorMessage: "Please fill in all fields." });
      return;
    }

    if (!this.validateEmail(Email)) {
      this.setState({ errorMessage: "Please enter a valid email address." });
      return;
    }

    const dateObj = new Date(DateSubmitted);
    if (isNaN(dateObj.getTime())) {
      this.setState({ errorMessage: "Please enter a valid submission date." });
      return;
    }

    this.setState({ submitting: true, errorMessage: '', successMessage: '' });

    try {
      await sp.web.lists.getByTitle("Feedback List").items.add({
        Title: Title,
        Name: Name,
        Email: Email,
        Suggestion: Suggestion,
        DateSubmitted: dateObj
      });

      this.setState({
        Title: '',
        Name: '',
        Email: '',
        Suggestion: '',
        DateSubmitted: this.getTodayDateString(),
        submitting: false,
        successMessage: "Thank you for your feedback!"
      });

    } catch (error) {
      this.setState({ errorMessage: "Failed to submit feedback.", submitting: false });
      console.error(error);
    }
  };

  public render(): React.ReactElement<IFeedbacklistProps> {
    const { Title, Name, Email, Suggestion, DateSubmitted, submitting, errorMessage, successMessage } = this.state;

    return (
      <section className={styles.feedbacklist}>
        <h2>Submit Feedback</h2>

        <form onSubmit={this.onSubmit} className={styles.feedbackForm}>
          <div>
            <label htmlFor="title">Title:</label><br />
            <input
              type="text"
              id="title"
              name="Title"
              value={Title}
              onChange={this.onInputChange}
              disabled={submitting}
              placeholder="Enter title"
              required
            />
          </div>

          <div>
            <label htmlFor="name">Name:</label><br />
            <input
              type="text"
              id="name"
              name="Name"
              value={Name}
              onChange={this.onInputChange}
              disabled={submitting}
              placeholder="Enter your name"
              required
            />
          </div>

          <div>
            <label htmlFor="email">Email:</label><br />
            <input
              type="email"
              id="email"
              name="Email"
              value={Email}
              onChange={this.onInputChange}
              disabled={submitting}
              placeholder="Enter email"
              required
            />
          </div>

          <div>
            <label htmlFor="suggestion">Suggestion:</label><br />
            <textarea
              id="suggestion"
              name="Suggestion"
              value={Suggestion}
              onChange={this.onInputChange}
              disabled={submitting}
              placeholder="Enter suggestion"
              required
            />
          </div>

          <div>
            <label htmlFor="submittedDate">Date of Submission:</label><br />
            <input
              type="date"
              id="submittedDate"
              name="DateSubmitted"
              value={DateSubmitted}
              onChange={this.onInputChange}
              disabled={submitting}
              required
            />
          </div>

          {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
          {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}

          <button type="submit" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit'}
          </button>
        </form>
      </section>
    );
  }
}
