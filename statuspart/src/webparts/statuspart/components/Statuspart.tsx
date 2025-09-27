// import * as React from 'react';
// import styles from './Statuspart.module.scss';
// import type { IStatuspartProps } from './IStatuspartProps';


// export default class Statuspart extends React.Component<IStatuspartProps> {
//   public render(): React.ReactElement<IStatuspartProps> {
//     const {
//     } = this.props;

//     return (
//       <section>
        
        
//       </section>
//     );
//   }
// }


import * as React from 'react';
import styles from './Statuspart.module.scss';
import type { IStatuspartProps } from './IStatuspartProps';
import { Dialog, DialogFooter, PrimaryButton, TextField } from '@fluentui/react';
import { DetailsList, IColumn } from '@fluentui/react/lib/DetailsList';

interface IEmployeeDetails {
  loginDate: string;
  spentTime: string;
  status: string;
}

interface IStatuspartState {
  isDialogOpen: boolean;
  employeeName: string;
  employeeDetails: IEmployeeDetails[];
}

export default class Statuspart extends React.Component<IStatuspartProps, IStatuspartState> {
  constructor(props: IStatuspartProps) {
    super(props);
    this.state = {
      isDialogOpen: true,
      employeeName: '',
      employeeDetails: []
    };
  }

  private handleEmployeeSubmit = () => {
    const { employeeName } = this.state;
    if (!employeeName) {
      alert('Please enter employee name.');
      return;
    }

    // Mock fetch data from SQL API
    const mockData: IEmployeeDetails[] = [
      { loginDate: '2025-08-19', spentTime: '8h 30m', status: 'Active' },
      { loginDate: '2025-08-18', spentTime: '7h 45m', status: 'Inactive' }
    ];

    // Here you can replace with actual API call to fetch SQL data
    // fetch(`https://<your-api>/employee?name=${employeeName}`)
    //   .then(res => res.json())
    //   .then(data => this.setState({ employeeDetails: data, isDialogOpen: false }));

    this.setState({ employeeDetails: mockData, isDialogOpen: false });
  }

  public render(): React.ReactElement<IStatuspartProps> {
    const { isDialogOpen, employeeName, employeeDetails } = this.state;

    const columns: IColumn[] = [
      { key: 'loginDate', name: 'Login Date', fieldName: 'loginDate', minWidth: 100 },
      { key: 'spentTime', name: 'Spent Time', fieldName: 'spentTime', minWidth: 100 },
      { key: 'status', name: 'Status', fieldName: 'status', minWidth: 100 }
    ];

    return (
      <section className={styles.statuspart}>
        {/* Employee Selection Dialog */}
        <Dialog
          hidden={!isDialogOpen}
          onDismiss={() => this.setState({ isDialogOpen: false })}
          title="Enter Employee Name"
        >
          <TextField
            label="Employee Name"
            value={employeeName}
            onChange={(e, value) => this.setState({ employeeName: value || '' })}
          />
          <DialogFooter>
            <PrimaryButton text="Submit" onClick={this.handleEmployeeSubmit} />
          </DialogFooter>
        </Dialog>

        {/* Employee Details Table */}
        {employeeDetails.length > 0 && (
          <DetailsList
            items={employeeDetails}
            columns={columns}
            setKey="employeeDetails"
          />
        )}
      </section>
    );
  }
}
