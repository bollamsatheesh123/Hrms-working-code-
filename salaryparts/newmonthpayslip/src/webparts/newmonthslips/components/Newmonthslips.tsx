// import * as React from 'react';
// import styles from './Newmonthslips.module.scss';
// import type { INewmonthslipsProps } from './INewmonthslipsProps';
// import { sp } from '@pnp/sp/presets/all';
// import { Dropdown, IDropdownOption, TextField, PrimaryButton, MessageBar, MessageBarType } from '@fluentui/react';

// interface INewmonthslipsState {
//   isHR: boolean;
//   userName: string;
//   selectedMonth: string;
//   year: string;
//   payableDays: number;
//   statusMessage: string;
//   showForm: boolean;
// }

// const months: IDropdownOption[] = [
//   { key: 'January', text: 'January' },
//   { key: 'February', text: 'February' },
//   { key: 'March', text: 'March' },
//   { key: 'April', text: 'April' },
//   { key: 'May', text: 'May' },
//   { key: 'June', text: 'June' },
//   { key: 'July', text: 'July' },
//   { key: 'August', text: 'August' },
//   { key: 'September', text: 'September' },
//   { key: 'October', text: 'October' },
//   { key: 'November', text: 'November' },
//   { key: 'December', text: 'December' },
// ];

// export default class Newmonthslips extends React.Component<INewmonthslipsProps, INewmonthslipsState> {
//   constructor(props: INewmonthslipsProps) {
//     super(props);
//     this.state = {
//       isHR: false,
//       userName: '',
//       selectedMonth: '',
//       year: '',
//       payableDays: 0,
//       statusMessage: '',
//       showForm: false
//     };
//   }

//   componentDidMount() {
//     this.getCurrentUser();
//   }

//   private async getCurrentUser() {
//     try {
//       const user = await sp.web.currentUser.get();
//       const profile = await sp.profiles.myProperties.get();
//       const jobTitle = profile.UserProfileProperties.find((prop: { Key: string; }) => prop.Key === 'SPS-JobTitle')?.Value || '';
//       this.setState({ 
//   userName: user.Title,
//   isHR: jobTitle === 'HR'  // Case-sensitive comparison
// });

//     } catch (error) {
//       console.error('Error fetching user info:', error);
//     }
//   }

//   private toggleForm = () => {
//     this.setState({ showForm: !this.state.showForm, statusMessage: '' });
//   }

//   private handleMonthChange = (event: React.FormEvent<HTMLDivElement>, option?: IDropdownOption) => {
//     this.setState({ selectedMonth: option?.key as string });
//   }

//   private handleYearChange = (event: React.ChangeEvent<HTMLInputElement>, newValue?: string) => {
//     this.setState({ year: newValue || '' });
//   }

//   private handlePayableDaysChange = (event: React.ChangeEvent<HTMLInputElement>, newValue?: string) => {
//     this.setState({ payableDays: Number(newValue) });
//   }

//   private submitData = async () => {
//     const { selectedMonth, year, payableDays } = this.state;
//     if (!selectedMonth || !year || !payableDays) {
//       this.setState({ statusMessage: 'Please fill all fields.' });
//       return;
//     }

//     try {
//       // Check if entry exists
//       const items = await sp.web.lists.getByTitle('EMPbasicsalary')
//         .items.filter(`Month eq '${selectedMonth}' and Year eq '${year}'`).get();

//       if (items.length > 0) {
//         // Update existing
//         await sp.web.lists.getByTitle('EMPbasicsalary').items.getById(items[0].Id).update({
//           PayableDays: payableDays
//         });
//       } else {
//         // Create new
//         await sp.web.lists.getByTitle('EMPbasicsalary').items.add({
//           Month: selectedMonth,
//           Year: year,
//           PayableDays: payableDays
//         });
//       }

//       this.setState({ statusMessage: 'Data submitted successfully.' });
//     } catch (error) {
//       console.error(error);
//       this.setState({ statusMessage: 'Error submitting data.' });
//     }
//   }

//   public render(): React.ReactElement<INewmonthslipsProps> {
//     const { isHR, userName, showForm, statusMessage } = this.state;

//     return (
//       <section className={styles.newmonthslips} style={{ padding: 20, border: '1px solid #ccc', borderRadius: 8, maxWidth: 450 }}>
//         {isHR ? (
//           <>
//             <div style={{ marginBottom: 10 }}>
//               <h3>Hello HR, you can update payslips month</h3>
//               <PrimaryButton text={showForm ? "Close Form" : "Open Form"} onClick={this.toggleForm} />
//             </div>

//             {showForm && (
//               <div style={{ marginTop: 20 }}>
//                 <Dropdown
//                   label="Select Month"
//                   options={months}
//                   onChange={this.handleMonthChange}
//                 />
//                 <TextField label="Year" onChange={this.handleYearChange} />
//                 <TextField label="Payable Days" type="number" onChange={this.handlePayableDaysChange} />
//                 <PrimaryButton text="Submit" onClick={this.submitData} style={{ marginTop: 10 }} />
//               </div>
//             )}
//           </>
//         ) : (
//           <div>
//             <h3>Hello {userName}</h3>
//           </div>
//         )}

//         {statusMessage && (
//           <MessageBar messageBarType={MessageBarType.info} styles={{ root: { marginTop: 10 } }}>
//             {statusMessage}
//           </MessageBar>
//         )}
//       </section>
//     );
//   }
// }



import * as React from 'react';
import styles from './Newmonthslips.module.scss';
import type { INewmonthslipsProps } from './INewmonthslipsProps';
import { sp } from '@pnp/sp/presets/all';
import { Dropdown, IDropdownOption, TextField, PrimaryButton, MessageBar, MessageBarType } from '@fluentui/react';

interface INewmonthslipsState {
  isHR: boolean;
  userName: string;
  selectedMonth: string;
  year: string;
  payableDays: number;
  statusMessage: string;
  showForm: boolean;
}

const months: IDropdownOption[] = [
  { key: 'January', text: 'January' },
  { key: 'February', text: 'February' },
  { key: 'March', text: 'March' },
  { key: 'April', text: 'April' },
  { key: 'May', text: 'May' },
  { key: 'June', text: 'June' },
  { key: 'July', text: 'July' },
  { key: 'August', text: 'August' },
  { key: 'September', text: 'September' },
  { key: 'October', text: 'October' },
  { key: 'November', text: 'November' },
  { key: 'December', text: 'December' },
];

export default class Newmonthslips extends React.Component<INewmonthslipsProps, INewmonthslipsState> {
  constructor(props: INewmonthslipsProps) {
    super(props);
    this.state = {
      isHR: false,
      userName: '',
      selectedMonth: '',
      year: '',
      payableDays: 0,
      statusMessage: '',
      showForm: false
    };
  }

  componentDidMount() {
    this.getCurrentUser();
  }

  private async getCurrentUser() {
    try {
      const user = await sp.web.currentUser.get();
      const profile = await sp.profiles.myProperties.get();
      const jobTitle = profile.UserProfileProperties.find((prop: { Key: string }) => prop.Key === 'SPS-JobTitle')?.Value || '';
      this.setState({ 
        userName: user.Title,
        isHR: jobTitle === 'HR' // Case-sensitive
      });
    } catch (error) {
      console.error('Error fetching user info:', error);
    }
  }

  private toggleForm = () => {
    this.setState({ showForm: !this.state.showForm, statusMessage: '' });
  }

  private handleMonthChange = (event: React.FormEvent<HTMLDivElement>, option?: IDropdownOption) => {
    this.setState({ selectedMonth: option?.key as string });
  }

  private handleYearChange = (event: React.ChangeEvent<HTMLInputElement>, newValue?: string) => {
    this.setState({ year: newValue || '' });
  }

  private handlePayableDaysChange = (event: React.ChangeEvent<HTMLInputElement>, newValue?: string) => {
    this.setState({ payableDays: Number(newValue) });
  }

  private submitData = async () => {
    const { selectedMonth, year, payableDays } = this.state;

    if (!selectedMonth || !year || !payableDays) {
      this.setState({ statusMessage: 'Please fill all fields.' });
      return;
    }

    try {
      // Get all items in the EMPbasicsalary list
      const items = await sp.web.lists.getByTitle('EMPbasicsalary').items.get();

      if (items.length > 0) {
        // Update all existing items with HR inputs in parallel
        await Promise.all(
          items.map(item =>
            sp.web.lists.getByTitle('EMPbasicsalary').items.getById(item.Id).update({
              Month: selectedMonth,
              Year: year,
              PayableDays: payableDays
            })
          )
        );
        this.setState({ statusMessage: `Updated ${items.length} entries successfully.` });
      } else {
        // If list is empty, create one item
        await sp.web.lists.getByTitle('EMPbasicsalary').items.add({
          Month: selectedMonth,
          Year: year,
          PayableDays: payableDays
        });
        this.setState({ statusMessage: 'List was empty. One entry created successfully.' });
      }

    } catch (error) {
      console.error(error);
      this.setState({ statusMessage: 'Error updating data.' });
    }
  }

  public render(): React.ReactElement<INewmonthslipsProps> {
    const { isHR, userName, showForm, statusMessage } = this.state;

    return (
      <section className={styles.newmonthslips} style={{ padding: 20, border: '1px solid #ccc', borderRadius: 8, maxWidth: 450 }}>
        {isHR ? (
          <>
            <div style={{ marginBottom: 10 }}>
              <h3>Hello HR, you can update payslips month</h3>
              <PrimaryButton text={showForm ? "Close Form" : "Open Form"} onClick={this.toggleForm} />
            </div>

            {showForm && (
              <div style={{ marginTop: 20 }}>
                <Dropdown
                  label="Select Month"
                  options={months}
                  onChange={this.handleMonthChange}
                />
                <TextField label="Year" onChange={this.handleYearChange} />
                <TextField label="Payable Days" type="number" onChange={this.handlePayableDaysChange} />
                <PrimaryButton text="Submit" onClick={this.submitData} style={{ marginTop: 10 }} />
              </div>
            )}
          </>
        ) : (
          <div>
            <h3>Hello {userName}</h3>
          </div>
        )}

        {statusMessage && (
          <MessageBar messageBarType={MessageBarType.info} styles={{ root: { marginTop: 10 } }}>
            {statusMessage}
          </MessageBar>
        )}
      </section>
    );
  }
}
