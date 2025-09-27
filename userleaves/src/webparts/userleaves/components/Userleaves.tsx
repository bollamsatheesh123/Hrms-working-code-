// import * as React from 'react';
// import styles from './Userleaves.module.scss';
// import type { IUserleavesProps } from './IUserleavesProps';


// export default class Userleaves extends React.Component<IUserleavesProps> {
//   public render(): React.ReactElement<IUserleavesProps> {
//     const {
//     } = this.props;

//     return (
//       <section>
        
//       </section>
//     );
//   }
// }
import * as React from 'react';
import styles from './Userleaves.module.scss';
import { IUserleavesProps } from './IUserleavesProps';
import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';

interface ILeaveItem {
  Title: string;
  EmployeName: { Title: string };
  CasualLeaves: number;
  SickLeaves: string;
  EarnedLeaves: number;
  MaternityLeaves: number;
  PaternityLeaves: number;
  ConsumedLeaves: number;
  RemainingLeaves: number;
}

interface IUserleavesState {
  leaveItems: ILeaveItem[];
  error: string | null;
}

export default class Userleaves extends React.Component<IUserleavesProps, IUserleavesState> {
  constructor(props: IUserleavesProps) {
    super(props);
    this.state = {
      leaveItems: [],
      error: null
    };
  }

  public componentDidMount(): void {
    this._fetchLeaves();
  }

  private _fetchLeaves(): void {
    const url = `${this.props.context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('MainLeaves')/items?$select=Title,EmployeName/Title,Casual Leaves,Sick Leaves,Earned Leaves,Maternity Leaves,Paternity Leaves,ConsumedLeaves,Remaining Leaves&$expand=EmployeName`;

    this.props.context.spHttpClient.get(url, SPHttpClient.configurations.v1)
      .then((response: SPHttpClientResponse) => {
        if (!response.ok) {
          throw new Error(`HTTP error ${response.status}: ${response.statusText}`);
        }
        return response.json();
      })
      .then(data => {
        this.setState({ leaveItems: data.value, error: null });
      })
      .catch(error => {
        this.setState({ error: error.message });
      });
  }

  public render(): React.ReactElement<IUserleavesProps> {
    const { leaveItems, error } = this.state;

    return (
      <section className={styles.userleaves}>
        <h2>Employee Leaves</h2>
        {error && <div style={{ color: 'red' }}>Error: {error}</div>}
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Employee Name</th>
              <th>Casual Leaves</th>
              <th>Sick Leaves</th>
              <th>Earned Leaves</th>
              <th>Maternity Leaves</th>
              <th>Paternity Leaves</th>
              <th>Consumed Leaves</th>
              <th>Remaining Leaves</th>
            </tr>
          </thead>
          <tbody>
            {leaveItems.length === 0 && !error && (
              <tr><td colSpan={9}>Loading or no data available.</td></tr>
            )}
            {leaveItems.map((item, index) => (
              <tr key={index}>
                <td>{item.Title}</td>
                <td>{item.EmployeName?.Title || '-'}</td>
                <td>{item.CasualLeaves ?? '-'}</td>
                <td>{item.SickLeaves ?? '-'}</td>
                <td>{item.EarnedLeaves ?? '-'}</td>
                <td>{item.MaternityLeaves ?? '-'}</td>
                <td>{item.PaternityLeaves ?? '-'}</td>
                <td>{item.ConsumedLeaves ?? '-'}</td>
                <td>{item.RemainingLeaves ?? '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    );
  }
}
