// //correctt updated code

// import * as React from "react";
// import styles from "./Hrattende.module.scss";
// import type { IHrattendeProps } from "./IHrattendeProps";
// import { spfi, SPFx } from "@pnp/sp";
// import "@pnp/sp/webs";
// import "@pnp/sp/lists";
// import "@pnp/sp/items";
// import "@pnp/sp/site-users/web";
// import "@pnp/sp/profiles";

// interface ISalaryItem {
//   ID: number;
//   EmpName: { Title: string; Id: number } | null;
//   Month: string;
//   year0: number;
//   Paiddays: number;
//   Payabledays: number;
//   Designation: string;
//   Department: string;
//   EmployeeId: number;
//   DOJ: string;
//   BankName: string;
//   PAN: string;
//   Basic: number;
//   HRA: number;
//   OtherAllowance: number;
//   PF: number;
//   professionaltax: number;
//   OtherDeduction: number;
//   GrossSalary: number;
//   NetSalary: number;
// }

// interface IHrattendeState {
//   isHR: boolean;
//   salaryData: ISalaryItem[];
//   searchText: string;
//   showData: boolean;
//   editItem: ISalaryItem | null; // item being edited in modal
// }

// export default class Hrattende extends React.Component<IHrattendeProps, IHrattendeState> {
//   private sp = spfi().using(SPFx(this.props.context));

//   constructor(props: IHrattendeProps) {
//     super(props);
//     this.state = {
//       isHR: false,
//       salaryData: [],
//       searchText: "",
//       showData: false,
//       editItem: null,
//     };
//   }

//   public async componentDidMount(): Promise<void> {
//     await this.checkIfHR();
//   }

//   private async checkIfHR(): Promise<void> {
//     try {
//       const profile = await this.sp.profiles.myProperties();
//       const jobTitle = profile?.UserProfileProperties?.find(
//         (p: any) => p.Key === "SPS-JobTitle"
//       )?.Value;

//       if (jobTitle?.toLowerCase() === "hr") {
//         this.setState({ isHR: true });
//       }
//     } catch (err) {
//       console.error("Error checking HR profile:", err);
//     }
//   }

//   private async loadSalaryData(): Promise<void> {
//     try {
//       const items: ISalaryItem[] = await this.sp.web.lists
//         .getByTitle("Salary monthly")
//         .items.select(
//           "ID,EmpName/Id,EmpName/Title,Month,year0,Paiddays,Payabledays,Designation,Department,EmployeeId,DOJ,BankName,PAN,Basic,HRA,OtherAllowance,PF,professionaltax,OtherDeduction,GrossSalary,NetSalary"
//         )
//         .expand("EmpName")();

//       this.setState({ salaryData: items, showData: true });
//     } catch (err) {
//       console.error("Error loading salary data:", err);
//       alert("Failed to load salary data. Check console.");
//     }
//   }

//   private onSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     this.setState({ searchText: e.target.value });
//   };

//   private handleShowData = async () => {
//     await this.loadSalaryData();
//   };

//   private handleEditClick = (item: ISalaryItem) => {
//     this.setState({ editItem: { ...item } }); // open modal
//   };

//   private handleModalChange = (field: keyof ISalaryItem, value: any) => {
//     this.setState(prev => ({
//       editItem: prev.editItem ? { ...prev.editItem, [field]: value } : null
//     }));
//   };

//   private handleSave = async () => {
//     const { editItem } = this.state;
//     if (!editItem) return;

//     try {
//       await this.sp.web.lists.getByTitle("Salary monthly").items.getById(editItem.ID).update({
//         Paiddays: editItem.Paiddays,
//         Payabledays: editItem.Payabledays,
//         Designation: editItem.Designation,
//         Department: editItem.Department,
//         Basic: editItem.Basic,
//         HRA: editItem.HRA,
//         OtherAllowance: editItem.OtherAllowance,
//         PF: editItem.PF,
//         professionaltax: editItem.professionaltax,
//         OtherDeduction: editItem.OtherDeduction,
//         GrossSalary: editItem.GrossSalary,
//         NetSalary: editItem.NetSalary,
//         EmpNameId: editItem.EmpName?.Id || null,
//       });
//       alert(`Employee ${editItem.EmpName?.Title} updated successfully!`);
//       this.setState({ editItem: null });
//       await this.loadSalaryData(); // refresh table
//     } catch (err) {
//       console.error("Error updating salary data:", err);
//       alert("Failed to update salary data.");
//     }
//   };

//   private handleModalClose = () => {
//     this.setState({ editItem: null });
//   };

//   private formatDate = (dateStr?: string) => {
//     if (!dateStr) return "";
//     const d = new Date(dateStr);
//     return `${d.getDate().toString().padStart(2, "0")}/${(d.getMonth()+1).toString().padStart(2, "0")}/${d.getFullYear()}`;
//   };

//   public render(): React.ReactElement<IHrattendeProps> {
//     const { isHR, salaryData, searchText, showData, editItem } = this.state;
//     const filteredData = salaryData.filter(item =>
//       item.EmpName?.Title.toLowerCase().includes(searchText.toLowerCase())
//     );

//     return (
//       <section className={styles.hrattende}>
//         <h2 className={styles.hrGreeting}>Employee Salary Month-wise Data</h2>

//         {isHR && !showData && (
//           <div className={styles.marqueeMove} onClick={this.handleShowData}>
//             👋 Hello HR! Click here to view employee salary data
//           </div>
//         )}

//         {isHR && showData && (
//           <div className={styles.searchContainer}>
//             <input
//               type="text"
//               placeholder="🔍 Search Employee..."
//               value={searchText}
//               onChange={this.onSearchChange}
//               className={styles.searchInput}
//             />
//           </div>
//         )}

//         {showData && (
//           <div className={styles.tableWrapper}>
//             <table className={styles.salaryTable}>
//               <thead>
//                 <tr>
//                   <th>Emp Name</th>
//                   <th>Month</th>
//                   <th>Year</th>
//                   <th>Paid Days</th>
//                   <th>Payable Days</th>
//                   <th>Designation</th>
//                   <th>Department</th>
//                   <th>DOJ</th>
//                   <th>Bank</th>
//                   <th>PAN</th>
//                   <th>Basic</th>
//                   <th>HRA</th>
//                   <th>Other Allowance</th>
//                   <th>PF</th>
//                   <th>Professional Tax</th>
//                   <th>Other Deduction</th>
//                   <th>Gross Salary</th>
//                   <th>Net Salary</th>
//                   <th>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredData.map(emp => (
//                   <tr key={emp.ID}>
//                     <td>{emp.EmpName?.Title}</td>
//                     <td>{emp.Month}</td>
//                     <td>{emp.year0}</td>
//                     <td>{emp.Paiddays}</td>
//                     <td>{emp.Payabledays}</td>
//                     <td>{emp.Designation}</td>
//                     <td>{emp.Department}</td>
//                     <td>{this.formatDate(emp.DOJ)}</td>
//                     <td>{emp.BankName}</td>
//                     <td>{emp.PAN}</td>
//                     <td>{emp.Basic}</td>
//                     <td>{emp.HRA}</td>
//                     <td>{emp.OtherAllowance}</td>
//                     <td>{emp.PF}</td>
//                     <td>{emp.professionaltax}</td>
//                     <td>{emp.OtherDeduction}</td>
//                     <td>{emp.GrossSalary}</td>
//                     <td>{emp.NetSalary}</td>
//                     <td>
//                       <button className={styles.updateBtn} onClick={() => this.handleEditClick(emp)}>
//                         Update
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}

//         {/* Modal */}
//         {editItem && (
//           <div className={styles.modalOverlay}>
//             <div className={styles.modal}>
//               <h3>Edit Salary - {editItem.EmpName?.Title}</h3>
//               <div className={styles.modalContent}>
//                 <label>
//                   Paid Days: 
//                   <input type="number" value={editItem.Paiddays} onChange={e => this.handleModalChange("Paiddays", Number(e.target.value))} />
//                 </label>
//                 <label>
//                   Payable Days: 
//                   <input type="number" value={editItem.Payabledays} onChange={e => this.handleModalChange("Payabledays", Number(e.target.value))} />
//                 </label>
//                 <label>
//                   Designation: 
//                   <input value={editItem.Designation} onChange={e => this.handleModalChange("Designation", e.target.value)} />
//                 </label>
//                 <label>
//                   Department: 
//                   <input value={editItem.Department} onChange={e => this.handleModalChange("Department", e.target.value)} />
//                 </label>
//                 <label>
//                   Basic: 
//                   <input type="number" value={editItem.Basic} onChange={e => this.handleModalChange("Basic", Number(e.target.value))} />
//                 </label>
//                 <label>
//                   HRA: 
//                   <input type="number" value={editItem.HRA} onChange={e => this.handleModalChange("HRA", Number(e.target.value))} />
//                 </label>
//                 <label>
//                   Other Allowance: 
//                   <input type="number" value={editItem.OtherAllowance} onChange={e => this.handleModalChange("OtherAllowance", Number(e.target.value))} />
//                 </label>
//                 <label>
//                   PF: 
//                   <input type="number" value={editItem.PF} onChange={e => this.handleModalChange("PF", Number(e.target.value))} />
//                 </label>
//                 <label>
//                   Professional Tax: 
//                   <input type="number" value={editItem.professionaltax} onChange={e => this.handleModalChange("professionaltax", Number(e.target.value))} />
//                 </label>
//                 <label>
//                   Other Deduction: 
//                   <input type="number" value={editItem.OtherDeduction} onChange={e => this.handleModalChange("OtherDeduction", Number(e.target.value))} />
//                 </label>
//                 <label>
//                   Gross Salary: 
//                   <input type="number" value={editItem.GrossSalary} onChange={e => this.handleModalChange("GrossSalary", Number(e.target.value))} />
//                 </label>
//                 <label>
//                   Net Salary: 
//                   <input type="number" value={editItem.NetSalary} onChange={e => this.handleModalChange("NetSalary", Number(e.target.value))} />
//                 </label>
//               </div>
//               <div className={styles.modalFooter}>
//                 <button onClick={this.handleSave} className={styles.updateBtn}>Save</button>
//                 <button onClick={this.handleModalClose}>Cancel</button>
//               </div>
//             </div>
//           </div>
//         )}
//       </section>
//     );
//   }
// }



// import * as React from "react";
// import styles from "./Hrattende.module.scss";
// import type { IHrattendeProps } from "./IHrattendeProps";
// import { spfi, SPFx } from "@pnp/sp";
// import "@pnp/sp/webs";
// import "@pnp/sp/lists";
// import "@pnp/sp/items";
// import "@pnp/sp/site-users/web";
// import "@pnp/sp/profiles";

// interface ISalaryItem {
//   ID: number;
//   EmpName: { Title: string; Id: number } | null;
//   Month: string;
//   year0: number;
//   Paiddays: number;
//   Payabledays: number;
//   Designation: string;
//   Department: string;
//   EmployeeId: number;
//   DOJ: string;
//   BankName: string;
//   PAN: string;
//   Basic: number;
//   HRA: number;
//   OtherAllowance: number;
//   PF: number;
//   professionaltax: number;
//   OtherDeduction: number;
//   GrossSalary: number;
//   NetSalary: number;
// }

// interface IHrattendeState {
//   isHR: boolean;
//   salaryData: ISalaryItem[];
//   searchText: string;
//   showData: boolean;
//   editItem: ISalaryItem | null;
//   currentUserName: string;
// }

// export default class Hrattende extends React.Component<IHrattendeProps, IHrattendeState> {
//   private sp = spfi().using(SPFx(this.props.context));

//   constructor(props: IHrattendeProps) {
//     super(props);
//     this.state = {
//       isHR: false,
//       salaryData: [],
//       searchText: "",
//       showData: false,
//       editItem: null,
//       currentUserName: ""
//     };
//   }

//   public async componentDidMount(): Promise<void> {
//     await this.checkIfHR();
//   }

//   private async checkIfHR(): Promise<void> {
//     try {
//       const profile = await this.sp.profiles.myProperties();

//       const jobTitle = profile?.UserProfileProperties?.find(
//         (p: any) => p.Key === "SPS-JobTitle"
//       )?.Value;

//       const displayName = profile?.DisplayName || "User";

//       this.setState({ 
//         currentUserName: displayName,
//         isHR: jobTitle?.trim().toLowerCase() === "hr"
//       });
//     } catch (err) {
//       console.error("Error checking HR profile:", err);
//     }
//   }

//   private async loadSalaryData(): Promise<void> {
//     try {
//       const items: ISalaryItem[] = await this.sp.web.lists
//         .getByTitle("Salary monthly")
//         .items.select(
//           "ID,EmpName/Id,EmpName/Title,Month,year0,Paiddays,Payabledays,Designation,Department,EmployeeId,DOJ,BankName,PAN,Basic,HRA,OtherAllowance,PF,professionaltax,OtherDeduction,GrossSalary,NetSalary"
//         )
//         .expand("EmpName")();

//       this.setState({ salaryData: items, showData: true });
//     } catch (err) {
//       console.error("Error loading salary data:", err);
//       alert("Failed to load salary data. Check console.");
//     }
//   }

//   private onSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     this.setState({ searchText: e.target.value });
//   };

//   private handleShowData = async () => {
//     await this.loadSalaryData();
//   };

//   private handleEditClick = (item: ISalaryItem) => {
//     this.setState({ editItem: { ...item } });
//   };


//   private handleSave = async () => {
//     const { editItem } = this.state;
//     if (!editItem) return;

//     try {
//       await this.sp.web.lists.getByTitle("Salary monthly").items.getById(editItem.ID).update({
//         Paiddays: editItem.Paiddays,
//         Payabledays: editItem.Payabledays,
//         Designation: editItem.Designation,
//         Department: editItem.Department,
//         Basic: editItem.Basic,
//         HRA: editItem.HRA,
//         OtherAllowance: editItem.OtherAllowance,
//         PF: editItem.PF,
//         professionaltax: editItem.professionaltax,
//         OtherDeduction: editItem.OtherDeduction,
//         GrossSalary: editItem.GrossSalary,
//         NetSalary: editItem.NetSalary,
//         EmpNameId: editItem.EmpName?.Id || null,
//       });
//       alert(`Employee ${editItem.EmpName?.Title} updated successfully!`);
//       this.setState({ editItem: null });
//       await this.loadSalaryData();
//     } catch (err) {
//       console.error("Error updating salary data:", err);
//       alert("Failed to update salary data.");
//     }
//   };

//   private handleModalClose = () => {
//     this.setState({ editItem: null });
//   };

//   private formatDate = (dateStr?: string) => {
//     if (!dateStr) return "";
//     const d = new Date(dateStr);
//     return `${d.getDate().toString().padStart(2, "0")}/${(d.getMonth()+1).toString().padStart(2, "0")}/${d.getFullYear()}`;
//   };

// public render(): React.ReactElement<IHrattendeProps> {
//   const { isHR, salaryData, searchText, showData, editItem, currentUserName } = this.state;
//   const filteredData = salaryData.filter(item =>
//     item.EmpName?.Title.toLowerCase().includes(searchText.toLowerCase())
//   );

//   return (
//     <section className={styles.hrattende}>

//       {/* Greeting Section */}
//       {!showData && (
//         <div>
//           {isHR ? (
//             <div className={styles.marqueeMove} onClick={this.handleShowData}>
//               <span>👋 Hello HR! You can customize list data</span>
//             </div>
//           ) : (
//             <div className={styles.simpleGreeting}>
//               👋 Hello {currentUserName}, your payslips have been received successfully. Thank you!"
//             </div>
//           )}
//         </div>
//       )}

//       {/* Only show title, search, and table after clicking marquee */}
//       {showData && (
//         <>
//           <h2 className={styles.hrGreeting}>Employee Salary Month-wise Data</h2>

//           {/* HR Search Input */}
//           {isHR && (
//             <div className={styles.searchContainer}>
//               <input
//                 type="text"
//                 placeholder="🔍 Search Employee..."
//                 value={searchText}
//                 onChange={this.onSearchChange}
//                 className={styles.searchInput}
//               />
//             </div>
//           )}

//           {/* Salary Table */}
//           <div className={styles.tableWrapper}>
//             <table className={styles.salaryTable}>
//               <thead>
//                 <tr>
//                   <th>Emp Name</th>
//                   <th>Month</th>
//                   <th>Year</th>
//                   <th>Paid Days</th>
//                   <th>Payable Days</th>
//                   <th>Designation</th>
//                   <th>Department</th>
//                   <th>DOJ</th>
//                   <th>Bank</th>
//                   <th>PAN</th>
//                   <th>Basic</th>
//                   <th>HRA</th>
//                   <th>Other Allowance</th>
//                   <th>PF</th>
//                   <th>Professional Tax</th>
//                   <th>Other Deduction</th>
//                   <th>Gross Salary</th>
//                   <th>Net Salary</th>
//                   <th>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredData.map(emp => (
//                   <tr key={emp.ID}>
//                     <td>{emp.EmpName?.Title}</td>
//                     <td>{emp.Month}</td>
//                     <td>{emp.year0}</td>
//                     <td>{emp.Paiddays}</td>
//                     <td>{emp.Payabledays}</td>
//                     <td>{emp.Designation}</td>
//                     <td>{emp.Department}</td>
//                     <td>{this.formatDate(emp.DOJ)}</td>
//                     <td>{emp.BankName}</td>
//                     <td>{emp.PAN}</td>
//                     <td>{emp.Basic}</td>
//                     <td>{emp.HRA}</td>
//                     <td>{emp.OtherAllowance}</td>
//                     <td>{emp.PF}</td>
//                     <td>{emp.professionaltax}</td>
//                     <td>{emp.OtherDeduction}</td>
//                     <td>{emp.GrossSalary}</td>
//                     <td>{emp.NetSalary}</td>
//                     <td>
//                       <button className={styles.updateBtn} onClick={() => this.handleEditClick(emp)}>
//                         Update
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </>
//       )}

//       {/* Modal */}
//       {editItem && (
//         <div className={styles.modalOverlay}>
//           <div className={styles.modal}>
//             <h3>Edit Salary - {editItem.EmpName?.Title}</h3>
//             <div className={styles.modalContent}>
//               {/* Your input fields here */}
//             </div>
//             <div className={styles.modalFooter}>
//               <button onClick={this.handleSave} className={styles.updateBtn}>Save</button>
//               <button onClick={this.handleModalClose}>Cancel</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </section>
//   );
// }
// }



import * as React from "react";
import styles from "./Hrattende.module.scss";
import type { IHrattendeProps } from "./IHrattendeProps";
import { spfi, SPFx } from "@pnp/sp";
import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";
import "@pnp/sp/site-users/web";
import "@pnp/sp/profiles";

interface ISalaryItem {
  ID: number;
  EmpName: { Title: string; Id: number } | null;
  Month: string;
  year0: number;
  Paiddays: number;
  Payabledays: number;
  Designation: string;
  Department: string;
  EmployeeId: number;
  DOJ: string;
  BankName: string;
  PAN: string;
  Basic: number;
  HRA: number;
  OtherAllowance: number;
  PF: number;
  professionaltax: number;
  OtherDeduction: number;
  GrossSalary: number;
  NetSalary: number;
}

interface IHrattendeState {
  isHR: boolean;
  salaryData: ISalaryItem[];
  searchText: string;
  showData: boolean;
  editItem: ISalaryItem | null;
  currentUser: string;
}

export default class Hrattende extends React.Component<IHrattendeProps, IHrattendeState> {
  private sp = spfi().using(SPFx(this.props.context));

  constructor(props: IHrattendeProps) {
    super(props);
    this.state = {
      isHR: false,
      salaryData: [],
      searchText: "",
      showData: false,
      editItem: null,
      currentUser: "",
    };
  }

  public async componentDidMount(): Promise<void> {
    await this.getCurrentUser();
  }

  private async getCurrentUser(): Promise<void> {
    try {
      const profile = await this.sp.profiles.myProperties();
      const jobTitle = profile?.UserProfileProperties?.find(
        (p: any) => p.Key === "SPS-JobTitle"
      )?.Value;

      const userName = profile?.DisplayName || "User";

      this.setState({ currentUser: userName });

      if (jobTitle?.toLowerCase() === "hr") {
        this.setState({ isHR: true });
      }
    } catch (err) {
      console.error("Error getting user profile:", err);
    }
  }

  private async loadSalaryData(): Promise<void> {
    try {
      const items: ISalaryItem[] = await this.sp.web.lists
        .getByTitle("Salary monthly")
        .items.select(
          "ID,EmpName/Id,EmpName/Title,Month,year0,Paiddays,Payabledays,Designation,Department,EmployeeId,DOJ,BankName,PAN,Basic,HRA,OtherAllowance,PF,professionaltax,OtherDeduction,GrossSalary,NetSalary"
        )
        .expand("EmpName")();

      this.setState({ salaryData: items, showData: true });
    } catch (err) {
      console.error("Error loading salary data:", err);
      alert("Failed to load salary data. Check console.");
    }
  }

  private onSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ searchText: e.target.value });
  };

  private handleShowData = async () => {
    await this.loadSalaryData();
  };

  private handleEditClick = (item: ISalaryItem) => {
    this.setState({ editItem: { ...item } });
  };

  private handleModalChange = (field: keyof ISalaryItem, value: any) => {
    this.setState(prev => ({
      editItem: prev.editItem ? { ...prev.editItem, [field]: value } : null
    }));
  };

  private handleSave = async () => {
    const { editItem } = this.state;
    if (!editItem) return;

    try {
      await this.sp.web.lists.getByTitle("Salary monthly").items.getById(editItem.ID).update({
        Paiddays: editItem.Paiddays,
        Payabledays: editItem.Payabledays,
        Designation: editItem.Designation,
        Department: editItem.Department,
        Basic: editItem.Basic,
        HRA: editItem.HRA,
        OtherAllowance: editItem.OtherAllowance,
        PF: editItem.PF,
        professionaltax: editItem.professionaltax,
        OtherDeduction: editItem.OtherDeduction,
        GrossSalary: editItem.GrossSalary,
        NetSalary: editItem.NetSalary,
        EmpNameId: editItem.EmpName?.Id || null,
      });
      alert(`Employee ${editItem.EmpName?.Title} updated successfully!`);
      this.setState({ editItem: null });
      await this.loadSalaryData();
    } catch (err) {
      console.error("Error updating salary data:", err);
      alert("Failed to update salary data.");
    }
  };

  private handleModalClose = () => {
    this.setState({ editItem: null });
  };

  private formatDate = (dateStr?: string) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    return `${d.getDate().toString().padStart(2, "0")}/${(d.getMonth()+1).toString().padStart(2, "0")}/${d.getFullYear()}`;
  };

  public render(): React.ReactElement<IHrattendeProps> {
    const { isHR, salaryData, searchText, showData, editItem, currentUser } = this.state;
    const filteredData = salaryData.filter(item =>
      item.EmpName?.Title.toLowerCase().includes(searchText.toLowerCase())
    );

    return (
      <section className={styles.hrattende}>
        

{!showData && (
    <div className={styles.greeting}>
      {isHR ? (
        <div className={styles.marqueeMove} onClick={this.handleShowData}>
          👋 Hello HR! Click here to view employee salary data
        </div>
      ) : (
        <div className={styles.simpleGreeting}>
          👋 Hello {currentUser}, your payslips have been received successfully. Thank you!"
        </div>
      )}
    </div>
  )}

  {showData && isHR && (
    <>
      <h2 className={styles.hrGreeting}>Employee Salary Month-wise Data</h2>
      <div className={styles.searchContainer}>
        <input
          type="text"
          placeholder="🔍 Search Employee..."
          value={searchText}
          onChange={this.onSearchChange}
          className={styles.searchInput}
        />
      </div>
    </>
  )}

        {showData && (
          <div className={styles.tableWrapper}>
            <table className={styles.salaryTable}>
              <thead>
                <tr>
                  <th>Emp Name</th>
                  <th>Month</th>
                  <th>Year</th>
                  <th>Paid Days</th>
                  <th>Payable Days</th>
                  <th>Designation</th>
                  <th>Department</th>
                  <th>DOJ</th>
                  <th>Bank</th>
                  <th>PAN</th>
                  <th>Basic</th>
                  <th>HRA</th>
                  <th>Other Allowance</th>
                  <th>PF</th>
                  <th>Professional Tax</th>
                  <th>Other Deduction</th>
                  <th>Gross Salary</th>
                  <th>Net Salary</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map(emp => (
                  <tr key={emp.ID}>
                    <td>{emp.EmpName?.Title}</td>
                    <td>{emp.Month}</td>
                    <td>{emp.year0}</td>
                    <td>{emp.Paiddays}</td>
                    <td>{emp.Payabledays}</td>
                    <td>{emp.Designation}</td>
                    <td>{emp.Department}</td>
                    <td>{this.formatDate(emp.DOJ)}</td>
                    <td>{emp.BankName}</td>
                    <td>{emp.PAN}</td>
                    <td>{emp.Basic}</td>
                    <td>{emp.HRA}</td>
                    <td>{emp.OtherAllowance}</td>
                    <td>{emp.PF}</td>
                    <td>{emp.professionaltax}</td>
                    <td>{emp.OtherDeduction}</td>
                    <td>{emp.GrossSalary}</td>
                    <td>{emp.NetSalary}</td>
                    <td>
                      {isHR && (
                        <button className={styles.updateBtn} onClick={() => this.handleEditClick(emp)}>
                          Update
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {editItem && (
          <div className={styles.modalOverlay}>
            <div className={styles.modal}>
              <h3>Edit Salary - {editItem.EmpName?.Title}</h3>
              <div className={styles.modalContent}>
                <label>
                  Paid Days:
                  <input type="number" value={editItem.Paiddays} onChange={e => this.handleModalChange("Paiddays", Number(e.target.value))} />
                </label>
                <label>
                  Payable Days:
                  <input type="number" value={editItem.Payabledays} onChange={e => this.handleModalChange("Payabledays", Number(e.target.value))} />
                </label>
                <label>
                  Designation:
                  <input value={editItem.Designation} onChange={e => this.handleModalChange("Designation", e.target.value)} />
                </label>
                <label>
                  Department:
                  <input value={editItem.Department} onChange={e => this.handleModalChange("Department", e.target.value)} />
                </label>
                <label>
                  Basic:
                  <input type="number" value={editItem.Basic} onChange={e => this.handleModalChange("Basic", Number(e.target.value))} />
                </label>
                <label>
                  HRA:
                  <input type="number" value={editItem.HRA} onChange={e => this.handleModalChange("HRA", Number(e.target.value))} />
                </label>
                <label>
                  Other Allowance:
                  <input type="number" value={editItem.OtherAllowance} onChange={e => this.handleModalChange("OtherAllowance", Number(e.target.value))} />
                </label>
                <label>
                  PF:
                  <input type="number" value={editItem.PF} onChange={e => this.handleModalChange("PF", Number(e.target.value))} />
                </label>
                <label>
                  Professional Tax:
                  <input type="number" value={editItem.professionaltax} onChange={e => this.handleModalChange("professionaltax", Number(e.target.value))} />
                </label>
                <label>
                  Other Deduction:
                  <input type="number" value={editItem.OtherDeduction} onChange={e => this.handleModalChange("OtherDeduction", Number(e.target.value))} />
                </label>
                <label>
                  Gross Salary:
                  <input type="number" value={editItem.GrossSalary} onChange={e => this.handleModalChange("GrossSalary", Number(e.target.value))} />
                </label>
                <label>
                  Net Salary:
                  <input type="number" value={editItem.NetSalary} onChange={e => this.handleModalChange("NetSalary", Number(e.target.value))} />
                </label>
              </div>
              <div className={styles.modalFooter}>
                <button onClick={this.handleSave} className={styles.updateBtn}>Save</button>
                <button onClick={this.handleModalClose}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </section>
    );
  }
}
