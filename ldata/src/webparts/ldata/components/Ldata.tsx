import * as React from 'react';
import styles from './Ldata.module.scss';
import type { ILdataProps } from './ILdataProps';

import { sp } from "@pnp/sp";
import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";

export interface ILeaveData {
  Id: number;
  Title: string;
  EmployeName?: {
    Title: string; // Person or lookup display name
  };
  CasualLeaves?: number;
  SickLeaves?: number;
  EarnedLeaves?: number;
  MaternityLeaves?: number;
  PaternityLeaves?: number;
  ConsumedLeaves?: number;
  RemainingLeaves?: number;
  Email?: string;
}

export interface ILdataState {
  leaves: ILeaveData[];
  loading: boolean;
  error: string;
}

export default class Ldata extends React.Component<ILdataProps, ILdataState> {

  constructor(props: ILdataProps) {
    super(props);
    this.state = {
      leaves: [],
      loading: true,
      error: ''
    };
  }

  public componentDidMount(): void {
    sp.setup({
      spfxContext: this.props.context as any
    });

    sp.web.lists.getByTitle("MainLeaves").items.select(
      "Id",
      "Title",
      "EmployeName/Title",
      "CasualLeaves",
      "SickLeaves",
      "EarnedLeaves",
      "MaternityLeaves",
      "PaternityLeaves",
      "ConsumedLeaves",
      "RemainingLeaves",
      "Email"
    ).expand("EmployeName").get()
      .then((items: ILeaveData[]) => {
        this.setState({ leaves: items, loading: false });
      })
      .catch((err: Error) => {
        this.setState({ error: err.message || String(err), loading: false });
      });
  }

  public render(): React.ReactElement<ILdataProps> {
    const { leaves, loading, error } = this.state;

    if (loading) {
      return <section className={styles.ldatasection}>Loading leave data...</section>;
    }

    if (error) {
      return <section className={styles.ldatasection} style={{ color: 'red' }}>Error: {error}</section>;
    }

    if (leaves.length === 0) {
      return <section className={styles.ldatasection}>No leave data found.</section>;
    }

    return (
      <section className={styles.ldatasection}>
        <h2>Employee Leaves</h2>
        <table
          className={styles.leaveTable}
          style={{
            borderCollapse: 'collapse',
            width: '100%',
            border: '1px solid black' // Table border applied via CSS
          }}
          cellPadding={5}
          cellSpacing={0}
        >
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
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {leaves.map((leave) => (
              <tr key={leave.Id}>
                <td>{leave.Title}</td>
                <td>{leave.EmployeName?.Title || ""}</td>
                <td>{leave.CasualLeaves ?? 0}</td>
                <td>{leave.SickLeaves ?? 0}</td>
                <td>{leave.EarnedLeaves ?? 0}</td>
                <td>{leave.MaternityLeaves ?? 0}</td>
                <td>{leave.PaternityLeaves ?? 0}</td>
                <td>{leave.ConsumedLeaves ?? 0}</td>
                <td>{leave.RemainingLeaves ?? 0}</td>
                <td>{leave.Email || ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    );
  }
}
