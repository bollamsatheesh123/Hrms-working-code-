

// import * as React from 'react';
// import styles from './HRentryemp.module.scss';
// import type { IHRentryempProps } from './IHRentryempProps';

// import { sp } from "@pnp/sp/presets/all";
// import "@pnp/sp/webs";
// import "@pnp/sp/lists";
// import "@pnp/sp/items";
// import "@pnp/sp/profiles";

// import { PeoplePicker, PrincipalType } from "@pnp/spfx-controls-react/lib/PeoplePicker";

// interface IFormData {
//   EmpName: any;
//   EMPID: string;
//   Department: string;
//   Designation: string;
//   Bank: string;
//   PAN: string;
//   DateofJoining: string;
//   Month: string;
//   Year: number;
//   Gross: number;
//   PayableDays: number;
//   Leaves: number;
// }

// export default class HRentryemp extends React.Component<IHRentryempProps, any> {
//   constructor(props: IHRentryempProps) {
//     super(props);
//     this.state = {
//       isHR: false,
//       formData: {
//         EmpName: null,
//         EMPID: "",
//         Department: "IT",
//         Designation: "Technical trainee",
//         Bank: "SBI",
//         PAN: "",
//         DateofJoining: "",
//         Month: "January",
//         Year: new Date().getFullYear(),
//         Gross: 0,
//         PayableDays: 0,
//         Leaves: 0
//       } as IFormData
//     };
//   }

//   public async componentDidMount() {
//     const profile = await sp.profiles.myProperties.get();
//     const jobTitle = profile.UserProfileProperties.find((p: any) => p.Key === "SPS-JobTitle")?.Value;

//     if (jobTitle?.toLowerCase() === "hr") {
//       this.setState({ isHR: true });
//     }
//   }

//   private _getPeoplePickerItems = (items: any[]) => {
//     if (items.length > 0) {
//       this.setState({ formData: { ...this.state.formData, EmpName: items[0] } });
//     }
//   };

//   private handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
//     this.setState({ formData: { ...this.state.formData, [name]: value } });
//   };

//   private handleSubmit = async () => {
//     try {
//       const { formData } = this.state;
//       if (!formData.EmpName) {
//         alert("Please select an Employee Name");
//         return;
//       }

//       await sp.web.lists.getByTitle("EMPbasicsalary").items.add({
//         EmpNameId: formData.EmpName.id,
//         EMPID: formData.EMPID,
//         Department: formData.Department,
//         Designation: formData.Designation,
//         Bank: formData.Bank,
//         PAN: formData.PAN,
//         DateofJoining: formData.DateofJoining,
//         Month: formData.Month,
//         Year: formData.Year,
//         Gross: formData.Gross,
//         PayableDays: formData.PayableDays,
//         Leaves: formData.Leaves
//       });

//       alert("Data saved successfully!");
//     } catch (err: any) {
//       console.error(err);
//       alert("Error saving data: " + err.message);
//     }
//   };

//   public render(): React.ReactElement<IHRentryempProps> {
//     if (!this.state.isHR) {
//       return <div>You are not authorized to view this form.</div>;
//     }

//     const { formData } = this.state;

//     return (
//       <section className={styles.hrentryemp}>
//         <h2>Enter Employee Basic Salary Details</h2>

//         <label>Employee Name:</label>
//         <PeoplePicker
//           context={this.props.context as any}
//           titleText="Select Employee"
//           personSelectionLimit={1}
//           showtooltip={true}
//           required={true}
//           principalTypes={[PrincipalType.User]}
//           resolveDelay={500}
//           webAbsoluteUrl={this.props.absoluteUrl} // ✅ fixed
//           onChange={this._getPeoplePickerItems}
//         />

//         {/* Your other input fields */}
//         <label>EMPID:</label>
//         <input type="text" name="EMPID" value={formData.EMPID} onChange={this.handleChange} />

//         <label>Department:</label>
//         <select name="Department" value={formData.Department} onChange={this.handleChange}>
//           <option>IT</option>
//           <option>SALES</option>
//           <option>HR</option>
//         </select>

//         <label>Designation:</label>
//         <select name="Designation" value={formData.Designation} onChange={this.handleChange}>
//           <option>Technical trainee</option>
//           <option>Developer</option>
//           <option>Senior Developer</option>
//           <option>HR</option>
//         </select>

//         <label>Bank:</label>
//         <select name="Bank" value={formData.Bank} onChange={this.handleChange}>
//           <option>SBI</option>
//           <option>IndusInd Bank</option>
//           <option>HDFC</option>
//         </select>

//         <label>PAN:</label>
//         <input type="text" name="PAN" value={formData.PAN} onChange={this.handleChange} />

//         <label>Date of Joining:</label>
//         <input type="date" name="DateofJoining" value={formData.DateofJoining} onChange={this.handleChange} />

//         <label>Month:</label>
//         <select name="Month" value={formData.Month} onChange={this.handleChange}>
//           {["January","February","March","April","May","June","July","August","September","October","November","December"]
//             .map(m => <option key={m}>{m}</option>)}
//         </select>

//         <label>Year:</label>
//         <input type="number" name="Year" value={formData.Year} onChange={this.handleChange} />

//         <label>Gross:</label>
//         <input type="number" name="Gross" value={formData.Gross} onChange={this.handleChange} />

//         <label>Payable Days:</label>
//         <input type="number" name="PayableDays" value={formData.PayableDays} onChange={this.handleChange} />

//         <label>Leaves:</label>
//         <input type="number" name="Leaves" value={formData.Leaves} onChange={this.handleChange} />

//         <br />
//         <button onClick={this.handleSubmit}>Submit</button>
//       </section>
//     );
//   }
// }






import * as React from 'react';
import styles from './HRentryemp.module.scss';
import type { IHRentryempProps } from './IHRentryempProps';

import { sp } from "@pnp/sp/presets/all";
import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";
import "@pnp/sp/profiles";
import { PeoplePicker, PrincipalType } from "@pnp/spfx-controls-react/lib/PeoplePicker";

interface IFormData {
  EmpName: any;
  EMPID: string;
  Department: string;
  Designation: string;
  Bank: string;
  PAN: string;
  DateofJoining: string;
  Month: string;
  Year: number;
  Gross: number;
  PayableDays: number;
  Leaves: number;
}

export default class HRentryemp extends React.Component<IHRentryempProps, any> {
  constructor(props: IHRentryempProps) {
    super(props);
    this.state = {
      isHR: false,
      formData: {
        EmpName: null,
        EMPID: "",
        Department: "IT",
        Designation: "Technical trainee",
        Bank: "SBI",
        PAN: "",
        DateofJoining: "",
        Month: "January",
        Year: new Date().getFullYear(),
        Gross: 0,
        PayableDays: 0,
        Leaves: 0
      } as IFormData
    };
  }

  // Check if current user is HR
  public async componentDidMount() {
    try {
      const profile = await sp.profiles.myProperties.get();
      const jobTitle = profile.UserProfileProperties.find((p: any) => p.Key === "SPS-JobTitle")?.Value;

      if (jobTitle?.toLowerCase() === "hr") {
        this.setState({ isHR: true });
      }
    } catch (err) {
      console.error("Error fetching profile:", err);
    }
  }

  // Handle PeoplePicker selection
  private _getPeoplePickerItems = (items: any[]) => {
    if (items.length > 0) {
      this.setState({ formData: { ...this.state.formData, EmpName: items[0] } });
    }
  };

  // Handle text/select/number input changes
  private handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    this.setState({ formData: { ...this.state.formData, [name]: value } });
  };

  // Submit form
  private handleSubmit = async () => {
    try {
      const { formData } = this.state;

      if (!formData.EmpName) {
        alert("Please select an Employee Name");
        return;
      }

      // Resolve Person column
      const user = await sp.web.ensureUser(formData.EmpName.loginName);

      // Add item to SharePoint list
      await sp.web.lists.getByTitle("EMPbasicsalary").items.add({
        EmpNameId: user.data.Id, // Person/Group column
        EMPID: formData.EMPID,
        Department: formData.Department,
        Designation: formData.Designation,
        Bank: formData.Bank,
        PAN: formData.PAN,
        DateofJoining: formData.DateofJoining,
        Month: formData.Month,
        Year: Number(formData.Year), // Ensure number
        Gross: Number(formData.Gross),
        PayableDays: Number(formData.PayableDays),
        Leaves: Number(formData.Leaves)
      });

      alert("Data saved successfully ✅");
      // Reset form if needed
      this.setState({ formData: { ...formData, EmpName: null, EMPID: "", PAN: "", Gross: 0, PayableDays: 0, Leaves: 0 } });
    } catch (err: any) {
      console.error(err);
      alert("Error saving data: " + err?.message || err);
    }
  };

  public render(): React.ReactElement<IHRentryempProps> {
    if (!this.state.isHR) {
      return <div>You are not authorized to view this form.</div>;
    }

    const { formData } = this.state;

    return (
      <section className={styles.hrentryemp}>
        <h2>Enter Employee Basic Salary Details</h2>

        <label>Employee Name:</label>
        
<PeoplePicker
  context={this.getPeoplePickerContext()}
  titleText="Select Employee"
  personSelectionLimit={1}
  groupName={""}
  showtooltip={true}
  required={true}
  principalTypes={[PrincipalType.User]}
  resolveDelay={500}
  onChange={this._getPeoplePickerItems}
/>



        <label>EMPID:</label>
        <input type="text" name="EMPID" value={formData.EMPID} onChange={this.handleChange} />

        <label>Department:</label>
        <select name="Department" value={formData.Department} onChange={this.handleChange}>
          <option>IT</option>
          <option>SALES</option>
          <option>HR</option>
        </select>

        <label>Designation:</label>
        <select name="Designation" value={formData.Designation} onChange={this.handleChange}>
          <option>Technical trainee</option>
          <option>Developer</option>
          <option>Senior Developer</option>
          <option>HR</option>
        </select>

        <label>Bank:</label>
        <select name="Bank" value={formData.Bank} onChange={this.handleChange}>
          <option>SBI</option>
          <option>IndusInd Bank</option>
          <option>HDFC</option>
        </select>

        <label>PAN:</label>
        <input type="text" name="PAN" value={formData.PAN} onChange={this.handleChange} />

        <label>Date of Joining:</label>
        <input type="date" name="DateofJoining" value={formData.DateofJoining} onChange={this.handleChange} />

        <label>Month:</label>
        <select name="Month" value={formData.Month} onChange={this.handleChange}>
          {["January","February","March","April","May","June","July","August","September","October","November","December"]
            .map(m => <option key={m}>{m}</option>)}
        </select>

        <label>Year:</label>
        <input type="number" name="Year" value={formData.Year} onChange={this.handleChange} />

        <label>Gross:</label>
        <input type="number" name="Gross" value={formData.Gross} onChange={this.handleChange} />

        <label>Payable Days:</label>
        <input type="number" name="PayableDays" value={formData.PayableDays} onChange={this.handleChange} />

        <label>Leaves:</label>
        <input type="number" name="Leaves" value={formData.Leaves} onChange={this.handleChange} />

        <br />
        <button onClick={this.handleSubmit}>Submit</button>
      </section>
    );
  }
  getPeoplePickerContext(): import("@pnp/spfx-controls-react/lib/PeoplePicker").IPeoplePickerContext {
    throw new Error('Method not implemented.');
  }
}
