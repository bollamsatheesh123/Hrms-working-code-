import * as React from 'react';
import styles from './Displaylf.module.scss';
import type { IDisplaylfProps } from './IDisplaylfProps';
import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';

interface IPerson {
  Title: string;
  EMail: string;
  Id: number;
}

interface ILeaveItem {
  EmployeName: IPerson[] | IPerson; // Can be single or multi-person field
  CasualLeaves: number;
  SickLeaves: number;
  EarnedLeaves: number;
  MaternityLeaves: number;
  PaternityLeaves: number;
  ConsumedLeaves: number;
  RemainingLeaves: number;
  Id: number;
}

interface IDisplaylfState {
  userName: string;
  leaveItem: ILeaveItem | null;
  loading: boolean;
  error: string;
}

export default class Displaylf extends React.Component<IDisplaylfProps, IDisplaylfState> {
  constructor(props: IDisplaylfProps) {
    super(props);
    this.state = {
      userName: '',
      leaveItem: null,
      loading: true,
      error: ''
    };
  }

  public componentDidMount(): void {
    this._loadData();
  }

  private _loadData(): void {
    const { spHttpClient, siteUrl } = this.props;

    // Get current user info
    spHttpClient.get(`${siteUrl}/_api/web/currentuser?$select=Title,Email`, SPHttpClient.configurations.v1)
      .then((res: SPHttpClientResponse) => res.json())
      .then(user => {
        this.setState({ userName: user.Title });
        // Fetch leave items with expanded EmployeName field (can be multi-person or single)
        const url = `${siteUrl}/_api/web/lists/getbytitle('MainLeaves')/items?$select=Id,CasualLeaves,SickLeaves,EarnedLeaves,MaternityLeaves,PaternityLeaves,ConsumedLeaves,RemainingLeaves,EmployeName/Id,EmployeName/Title,EmployeName/EMail&$expand=EmployeName&$top=5000`;
        return spHttpClient.get(url, SPHttpClient.configurations.v1);
      })
      .then((res: SPHttpClientResponse) => res.json())
      .then(data => {
        if (!data.value || data.value.length === 0) {
          this.setState({ error: 'No leave data found.', loading: false });
          return;
        }

        const currentUserEmail = this.props.context.pageContext.user.email.toLowerCase();

        // Find leave item where EmployeName includes current user (handle multi or single person)
        const matchedItem = data.value.find((item: ILeaveItem) => {
          if (!item.EmployeName) return false;

          if (Array.isArray(item.EmployeName)) {
            return item.EmployeName.some(person => person.EMail?.toLowerCase() === currentUserEmail);
          } else {
            return item.EmployeName.EMail?.toLowerCase() === currentUserEmail;
          }
        });

        if (matchedItem) {
          this.setState({ leaveItem: matchedItem, loading: false });
        } else {
          this.setState({ error: 'No leave data found for the current user.', loading: false });
        }
      })
      .catch(() => this.setState({ error: 'Error fetching data.', loading: false }));
  }

  public render(): React.ReactElement<IDisplaylfProps> {
    const { userName, leaveItem, loading, error } = this.state;

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;
    if (!leaveItem) return <div>No leave data found.</div>;

    const displayName = Array.isArray(leaveItem.EmployeName)
      ? leaveItem.EmployeName[0]?.Title ?? ''
      : leaveItem.EmployeName?.Title ?? '';

    return (
      <section className={styles.displaylf}>
        <h2>Hello, {userName}</h2>
        <h3>{displayName}'s Leave Summary</h3>
        <table className={styles.leaveTable}>
          <tbody>
            <tr><td>Casual Leaves</td><td>{leaveItem.CasualLeaves}</td></tr>
            <tr><td>Sick Leaves</td><td>{leaveItem.SickLeaves}</td></tr>
            <tr><td>Earned Leaves</td><td>{leaveItem.EarnedLeaves}</td></tr>
            <tr><td>Maternity Leaves</td><td>{leaveItem.MaternityLeaves}</td></tr>
            <tr><td>Paternity Leaves</td><td>{leaveItem.PaternityLeaves}</td></tr>
            <tr><td>Consumed Leaves</td><td>{leaveItem.ConsumedLeaves}</td></tr>
            <tr><td>Remaining Leaves</td><td>{leaveItem.RemainingLeaves}</td></tr>
          </tbody>
        </table>
      </section>
    );
  }
}
