import * as React from 'react';
import styles from './Userdisplay.module.scss';
import type { IUserdisplayProps } from './IUserdisplayProps';
import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';

interface ILeaveItem {
  EmployeName: {
    Title: string;
  };
  SickLeaves: number;
}

interface IUserdisplayState {
  leaveItems: ILeaveItem[];
}

export default class Userdisplay extends React.Component<IUserdisplayProps, IUserdisplayState> {
  constructor(props: IUserdisplayProps) {
    super(props);
    this.state = {
      leaveItems: []
    };
  }

  public componentDidMount(): void {
    this._fetchLeaveData();
  }

  private _fetchLeaveData(): void {
    const url = `${this.props.context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('MainLeaves')/items?$select=EmployeName/Title,SickLeaves&$expand=EmployeName`;

    this.props.context.spHttpClient.get(url, SPHttpClient.configurations.v1)
      .then((response: SPHttpClientResponse) => response.json())
      .then((data) => {
        this.setState({ leaveItems: data.value });
      })
      .catch((error) => {
        console.error("Error fetching data: ", error);
      });
  }

  public render(): React.ReactElement<IUserdisplayProps> {
    return (
      <section className={styles.userdisplay}>
        <h2>Sick Leave Report</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Sick Leaves</th>
            </tr>
          </thead>
          <tbody>
            {this.state.leaveItems.map((item, index) => (
              <tr key={index}>
                <td>{item.EmployeName?.Title}</td>
                <td>{item.SickLeaves}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    );
  }
}
