// import * as React from 'react';
// //import styles from './HelloWorld.module.scss';
// import type { IHelloWorldProps } from './IHelloWorldProps';
// //import { IEmployeeFormProps } from './IEmployeeFormProps';
// import { sp } from "@pnp/sp/presets/all";
// import { TextField, PrimaryButton } from '@fluentui/react';

// //import { escape } from '@microsoft/sp-lodash-subset';

// export default class HelloWorld extends React.Component<IHelloWorldProps> {
//   public render(): React.ReactElement<IHelloWorldProps> {


//     return (
//       <section >
        
          
          
          
        
//       </section>
//     );
//   }
// }


// import * as React from 'react';
// import type { IHelloWorldProps } from './IHelloWorldProps';
// import { sp } from '@pnp/sp/presets/all';
// import { TextField, PrimaryButton } from '@fluentui/react';

// export interface IHelloWorldState {
//   employeeTitle: string;
//   employeeName: string;
//   jobRole: string;
//   message: string;
// }

// export default class HelloWorld extends React.Component<IHelloWorldProps, IHelloWorldState> {
//   constructor(props: IHelloWorldProps) {
//     super(props);

//     this.state = {
//       employeeTitle: '',
//       employeeName: '',
//       jobRole: '',
//       message: ''
//     };

//     sp.setup({
//       spfxContext: this.props.context
//     });
//   }

//   private saveToList = async (): Promise<void> => {
//     try {
//       await sp.web.lists.getByTitle("Employees").items.add({
//         Title: this.state.employeeTitle,
//         EmployeeName: this.state.employeeName,
//         JobRole: this.state.jobRole
//       });

//       this.setState({
//         employeeTitle: '',
//         employeeName: '',
//         jobRole: '',
//         message: 'Employee added successfully!'
//       });
//     } catch (error) {
//       console.error("Error adding employee:", error);
//       this.setState({ message: 'Error saving employee.' });
//     }
//   };

//   public render(): React.ReactElement<IHelloWorldProps> {
//     return (
//       <section>
//         <h2>Add Employee</h2>

//         <TextField
//           label="Employee Title"
//           value={this.state.employeeTitle}
//           onChange={(_, newValue) => this.setState({ employeeTitle: newValue || '' })}
//         />

//         <TextField
//           label="Employee Name"
//           value={this.state.employeeName}
//           onChange={(_, newValue) => this.setState({ employeeName: newValue || '' })}
//         />

//         <TextField
//           label="Job Role"
//           value={this.state.jobRole}
//           onChange={(_, newValue) => this.setState({ jobRole: newValue || '' })}
//         />

//         <PrimaryButton
//           text="Save Employee"
//           onClick={this.saveToList}
//           style={{ marginTop: '10px' }}
//         />

//         {this.state.message && <p>{this.state.message}</p>}
//       </section>
//     );
//   }
// }



// import * as React from 'react';
// import type { IHelloWorldProps } from './IHelloWorldProps';
// import { sp } from '@pnp/sp/presets/all';
// import { TextField, PrimaryButton } from '@fluentui/react';

// interface IHelloWorldState {
//   employeeTitle: string;
//   employeeName: string;
//   jobRole: string;
//   message: string;
// }

// export default class HelloWorld extends React.Component<IHelloWorldProps, IHelloWorldState> {

//   constructor(props: IHelloWorldProps) {
//     super(props);

//     this.state = {
//       employeeTitle: '',
//       employeeName: '',
//       jobRole: '',
//       message: ''
//     };

//     sp.setup({
//       spfxContext: this.props.context
//     });
//   }

//   private saveToList = async (): Promise<void> => {
//     try {
//       await sp.web.lists.getByTitle("Employees").items.add({
//         Title: this.state.employeeTitle,
//         EmployeeName: this.state.employeeName,
//         JobRole: this.state.jobRole
//       });

//       this.setState({
//         employeeTitle: '',
//         employeeName: '',
//         jobRole: '',
//         message: 'Employee added successfully!'
//       });
//     } catch (error) {
//       console.error("Error saving employee:", error);
//       this.setState({ message: 'Error saving employee.' });
//     }
//   };

//   public render(): React.ReactElement<IHelloWorldProps> {
//     return (
//       <section>
//         <h2>Add Employee</h2>

//         <TextField
//           label="Employee Title"
//           value={this.state.employeeTitle}
//           onChange={(_, newValue) => this.setState({ employeeTitle: newValue || '' })}
//         />

//         <TextField
//           label="Employee Name"
//           value={this.state.employeeName}
//           onChange={(_, newValue) => this.setState({ employeeName: newValue || '' })}
//         />

//         <TextField
//           label="Job Role"
//           value={this.state.jobRole}
//           onChange={(_, newValue) => this.setState({ jobRole: newValue || '' })}
//         />

//         <PrimaryButton
//           text="Save Employee"
//           onClick={this.saveToList}
//           style={{ marginTop: '10px' }}
//         />

//         {this.state.message && <p>{this.state.message}</p>}
//       </section>
//     );
//   }
// }

// correct code

// import * as React from 'react';
// import { IHelloWorldProps } from './IHelloWorldProps';
// import { sp } from '@pnp/sp/presets/all';
// import { TextField, PrimaryButton } from '@fluentui/react';

// interface IHelloWorldState {
//   employeeTitle: string;
//   employeeName: string;
//   jobRole: string;
//   message: string;
//   listItemCount: number; // Store the count of list items here
// }

// export default class HelloWorld extends React.Component<IHelloWorldProps, IHelloWorldState> {

//   constructor(props: IHelloWorldProps) {
//     super(props);

//     this.state = {
//       employeeTitle: '',
//       employeeName: '',
//       jobRole: '',
//       message: '',
//       listItemCount: 0 // Initialize count to 0
//     };

//     sp.setup({
//       spfxContext: this.props.context  // Initialize PnP JS with the context passed from the web part
//     });
//   }

//   // Method to fetch count of items in the list
//   private getListItemCount = async (): Promise<void> => {
//     try {
//       const listItems = await sp.web.lists.getByTitle(this.props.ListName).items.select('Id').get();
//       this.setState({
//         listItemCount: listItems.length  // Set the number of items in the list
//       });
//     } catch (error) {
//       console.error('Error fetching item count:', error);
//       this.setState({ listItemCount: 0 });
//     }
//   };

//   // Call this method when the component is mounted to fetch the list item count
//   public componentDidMount(): void {
//     this.getListItemCount();
//   }

//   private saveToList = async (): Promise<void> => {
//     try {
//       await sp.web.lists.getByTitle(this.props.ListName).items.add({
//         Title: this.state.employeeTitle,
//         EmployeeName: this.state.employeeName,
//         JobRole: this.state.jobRole
//       });

//       // After saving an item, fetch the updated list item count
//       this.getListItemCount();

//       this.setState({
//         employeeTitle: '',
//         employeeName: '',
//         jobRole: '',
//         message: 'Employee added successfully!'
//       });
//     } catch (error) {
//       console.error('Error saving employee:', error);
//       this.setState({ message: 'Error saving employee.' });
//     }
//   };

//   public render(): React.ReactElement<IHelloWorldProps> {
//     return (
//       <section>
//         <h2>Add Employee</h2>

//         <TextField
//           label="Employee Title"
//           value={this.state.employeeTitle}
//           onChange={(_, newValue) => this.setState({ employeeTitle: newValue || '' })}
//         />

//         <TextField
//           label="Employee Name"
//           value={this.state.employeeName}
//           onChange={(_, newValue) => this.setState({ employeeName: newValue || '' })}
//         />

//         <TextField
//           label="Job Role"
//           value={this.state.jobRole}
//           onChange={(_, newValue) => this.setState({ jobRole: newValue || '' })}
//         />

//         <PrimaryButton
//           text="Save Employee"
//           onClick={this.saveToList}
//           style={{ marginTop: '10px' }}
//         />

//         {this.state.message && <p>{this.state.message}</p>}

//         {/* Display the count of list items */}
//         <div>
//           <p>Total number of employees: {this.state.listItemCount}</p>
//         </div>
//       </section>
//     );
//   }
// }


import * as React from 'react';
import { IHelloWorldProps } from './IHelloWorldProps';
import { sp } from '@pnp/sp/presets/all';
import { TextField, PrimaryButton } from '@fluentui/react';

interface IHelloWorldState {
  employeeTitle: string;
  employeeName: string;
  jobRole: string;
  message: string;
  listItemCount: number;
}

export default class HelloWorld extends React.Component<IHelloWorldProps, IHelloWorldState> {

  constructor(props: IHelloWorldProps) {
    super(props);

    this.state = {
      employeeTitle: '',
      employeeName: '',
      jobRole: '',
      message: '',
      listItemCount: 0
    };

    // Initialize PnPjs with SPFx context
    sp.setup({
      spfxContext: this.props.context
    });
  }

  // Fetch total number of items in the list
  private getListItemCount = async (): Promise<void> => {
    try {
      const listItems = await sp.web.lists.getByTitle(this.props.ListName).items.select('Id').get();
      this.setState({
        listItemCount: listItems.length
      });
    } catch (error) {
      console.error('Error fetching item count:', error);
      this.setState({ listItemCount: 0 });
    }
  };

  // On mount, fetch count
  public componentDidMount(): void {
    this.getListItemCount();
  }

  // Save employee to list
  private saveToList = async (): Promise<void> => {
    try {
      await sp.web.lists.getByTitle(this.props.ListName).items.add({
        Title: this.state.employeeTitle,
        EmployeeName: this.state.employeeName,
        JobRole: this.state.jobRole
      });

      this.setState({
        employeeTitle: '',
        employeeName: '',
        jobRole: '',
        message: 'Employee added successfully!'
      });

      this.getListItemCount();
    } catch (error) {
      console.error('Error saving employee:', error);
      this.setState({ message: 'Error saving employee.' });
    }
  };

  public render(): React.ReactElement<IHelloWorldProps> {
    return (
      <section
        style={{
          backgroundColor: '#e6f7ff',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 0 8px rgba(0, 0, 0, 0.1)',
          maxWidth: '600px',
          margin: '0 auto'
        }}
      >
        <h2>Add Employee</h2>

        <TextField
          label="Employee Title"
          value={this.state.employeeTitle}
          onChange={(_, newValue) => this.setState({ employeeTitle: newValue || '' })}
        />

        <TextField
          label="Employee Name"
          value={this.state.employeeName}
          onChange={(_, newValue) => this.setState({ employeeName: newValue || '' })}
        />

        <TextField
          label="Job Role"
          value={this.state.jobRole}
          onChange={(_, newValue) => this.setState({ jobRole: newValue || '' })}
        />

        <PrimaryButton
          text="Save Employee"
          onClick={this.saveToList}
          style={{ marginTop: '10px' }}
        />

        {this.state.message && (
          <p
            style={{
              marginTop: '10px',
              color: this.state.message.indexOf('successfully') !== -1 ? 'green' : 'red'
            }}
          >
            {this.state.message}
          </p>
        )}

        <div style={{ marginTop: '20px' }}>
          <p><strong>Total number of employees:</strong> {this.state.listItemCount}</p>
        </div>
      </section>
    );
  }
}
