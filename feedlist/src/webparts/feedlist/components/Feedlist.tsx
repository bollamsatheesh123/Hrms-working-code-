import * as React from 'react';
import styles from './Feedlist.module.scss';
import type { IFeedlistProps } from './IFeedlistProps';
import { sp } from '@pnp/sp/presets/all';

export interface IFeedbackItem {
  Id: number;
  Title: string;
  Name: string;
  Email: string;
  Suggestion: string;
  DateSubmitted?: string | null;
}

export interface IFeedlistState {
  feedbacks: IFeedbackItem[];
  loading: boolean;
  error: string;
}

export default class Feedlist extends React.Component<IFeedlistProps, IFeedlistState> {
  constructor(props: IFeedlistProps) {
    super(props);

    this.state = {
      feedbacks: [],
      loading: true,
      error: ''
    };
  }

  public componentDidMount(): void {
    sp.web.lists.getByTitle('Feedback List').items
      .select('Id', 'Title', 'Name', 'Email', 'Suggestion', 'DateSubmitted')
      .get()
      .then((items: IFeedbackItem[]) => {
        this.setState({ feedbacks: items, loading: false });
      })
      .catch((error: { message: string }) => {
        this.setState({ error: error.message, loading: false });
      });
  }

  public render(): React.ReactElement<IFeedlistProps> {
    const { feedbacks, loading, error } = this.state;
    const { description } = this.props;

    return (
      <section className={styles.feedlist}>
        <h2>{description || 'Feedback List'}</h2>
        {loading && <div>Loading feedback...</div>}
        {error && <div style={{ color: 'red' }}>Error: {error}</div>}
        {!loading && !error && feedbacks.length === 0 && <div>No feedback items found.</div>}
        {!loading && !error && feedbacks.length > 0 && (
          <table className={styles.feedbackTable} style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ border: '1px solid black', padding: '8px' }}>Title</th>
                <th style={{ border: '1px solid black', padding: '8px' }}>Name</th>
                <th style={{ border: '1px solid black', padding: '8px' }}>Email</th>
                <th style={{ border: '1px solid black', padding: '8px' }}>Suggestion</th>
                <th style={{ border: '1px solid black', padding: '8px' }}>Date Submitted</th>
              </tr>
            </thead>
            <tbody>
              {feedbacks.map(item => (
                <tr key={item.Id}>
                  <td style={{ border: '1px solid black', padding: '8px' }}>{item.Title}</td>
                  <td style={{ border: '1px solid black', padding: '8px' }}>{item.Name}</td>
                  <td style={{ border: '1px solid black', padding: '8px' }}>{item.Email}</td>
                  <td style={{ border: '1px solid black', padding: '8px' }}>{item.Suggestion}</td>
                  <td style={{ border: '1px solid black', padding: '8px' }}>
                    {item.DateSubmitted ? new Date(item.DateSubmitted).toLocaleDateString() : ''}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    );
  }
}
