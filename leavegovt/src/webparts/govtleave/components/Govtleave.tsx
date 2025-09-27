// import * as React from 'react';
// import styles from './Govtleave.module.scss';
// import type { IGovtleaveProps } from './IGovtleaveProps';
// import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';

// interface ILeaveItem {
//   Title: string;
//   EmployeName: string;
//   ['CasualLeaves']: number;
//   ['SickLeaves']: number;
//   ['EarnedLeaves']: number;
//   ['MaternityLeaves']: number;
//   ['PaternityLeaves']: number;
//   ['ConsumedLeaves']: number;
//   ['RemainingLeaves']: number;
// }

// interface IGovtleaveState {
//   items: ILeaveItem[];
//   error: string;
// }

// export default class Govtleave extends React.Component<IGovtleaveProps, IGovtleaveState> {
//   constructor(props: IGovtleaveProps) {
//     super(props);
//     this.state = {
//       items: [],
//       error: ''
//     };
//   }

//   public componentDidMount(): void {
//     this._loadListData();
//   }

//   private _loadListData(): void {
//     const url = `${this.props.context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('MainLeaves')/items`;

//     this.props.context.spHttpClient.get(url, SPHttpClient.configurations.v1)
//       .then((response: SPHttpClientResponse) => response.json())
//       .then(data => {
//         this.setState({ items: data.value });
//       })
//       .catch(error => {
//         console.error("Error fetching data: ", error);
//         this.setState({ error: "Failed to load leave data." });
//       });
//   }

//   public render(): React.ReactElement<IGovtleaveProps> {
//     const { items, error } = this.state;

//     return (
//       <section className={styles.govtleave}>
//         <h2>Leave Dashboard</h2>
//         {error && <div style={{ color: 'red' }}>{error}</div>}
//         <table className={styles.table}>
//           <thead>
//             <tr>
//               <th>Title</th>
//               <th>Employe Name</th>
//               <th>Casual Leaves</th>
//               <th>Sick Leaves</th>
//               <th>Earned Leaves</th>
//               <th>Maternity Leaves</th>
//               <th>Paternity Leaves</th>
//               <th>Consumed Leaves</th>
//               <th>Remaining Leaves</th>
//             </tr>
//           </thead>
//           <tbody>
//             {items.map((item, index) => (
//               <tr key={index}>
//                 <td>{item.Title}</td>
//                 <td>{item.EmployeName}</td>
//                 <td>{item['CasualLeaves']}</td>
//                 <td>{item['SickLeaves']}</td>
//                 <td>{item['EarnedLeaves']}</td>
//                 <td>{item['MaternityLeaves']}</td>
//                 <td>{item['PaternityLeaves']}</td>
//                 <td>{item['ConsumedLeaves']}</td>
//                 <td>{item['RemainingLeaves']}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </section>
//     );
//   }
// }




import * as React from 'react';
import styles from './Govtleave.module.scss';
import type { IGovtleaveProps } from './IGovtleaveProps';
import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';

interface ILeaveItem {
  Title: string;
  EmployeName: string;
  ['CasualLeaves']: number;
  ['SickLeaves']: number;
  ['EarnedLeaves']: number;
  ['MaternityLeaves']: number;
  ['PaternityLeaves']: number;
  ['ConsumedLeaves']: number;
  ['RemainingLeaves']: number;
}

interface IGovtleaveState {
  items: ILeaveItem[];
  error: string;
}

export default class Govtleave extends React.Component<IGovtleaveProps, IGovtleaveState> {
  constructor(props: IGovtleaveProps) {
    super(props);
    this.state = {
      items: [],
      error: ''
    };
  }

  public componentDidMount(): void {
    this._loadListData();
  }

  private _loadListData(): void {
    const url = `${this.props.context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('MainLeaves')/items`;

    this.props.context.spHttpClient.get(url, SPHttpClient.configurations.v1)
      .then((response: SPHttpClientResponse) => response.json())
      .then(data => {
        this.setState({ items: data.value });
      })
      .catch(error => {
        console.error("Error fetching data: ", error);
        this.setState({ error: "Failed to load leave data." });
      });
  }

  public render(): React.ReactElement<IGovtleaveProps> {
    const { items, error } = this.state;

    return (
      <section className={styles.govtleave}>
        <h2>Leave Dashboard</h2>
        {error && <div style={{ color: 'red' }}>{error}</div>}
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Employe Name</th>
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
            {items.map((item, index) => (
              <tr key={index}>
                <td>{item.Title}</td>
                <td>{item.EmployeName}</td>
                <td>{item['CasualLeaves']}</td>
                <td>{item['SickLeaves']}</td>
                <td>{item['EarnedLeaves']}</td>
                <td>{item['MaternityLeaves']}</td>
                <td>{item['PaternityLeaves']}</td>
                <td>{item['ConsumedLeaves']}</td>
                <td>{item['RemainingLeaves']}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    );
  }
}
