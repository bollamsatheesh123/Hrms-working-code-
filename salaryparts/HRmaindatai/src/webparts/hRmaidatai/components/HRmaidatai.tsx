


// import * as React from 'react';
// import styles from './HRmaidatai.module.scss';
// import type { IHRmaidataiProps } from './IHRmaidataiProps';
// import { sp } from "@pnp/sp/presets/all";
// import "@pnp/sp/profiles";
// import jsPDF from "jspdf";
// import "jspdf-autotable";

// export interface IEmployee {
//   Id: number;
//   EmpName: { Title: string; Id: number };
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

// export interface IHRmaidataiState {
//   currentUser?: { Id: number; Title: string; JobTitle?: string };
//   isHR: boolean;
//   showData: boolean;
//   employees: IEmployee[];
//   filteredEmployees: IEmployee[];
//   editingId?: number;
//   searchQuery: string;
// }

// export default class HRmaidatai extends React.Component<IHRmaidataiProps, IHRmaidataiState> {
//   constructor(props: IHRmaidataiProps) {
//     super(props);
//     this.state = {
//       currentUser: undefined,
//       isHR: false,
//       showData: false,
//       employees: [],
//       filteredEmployees: [],
//       editingId: undefined,
//       searchQuery: ""
//     };

//     sp.setup({ spfxContext: this.props.context });
//   }

//   public componentDidMount(): void {
//     void this.getCurrentUser();
//   }

//   private formatDate = (dateStr: string | undefined): string => {
//     if (!dateStr) return "";
//     const d = new Date(dateStr);
//     const day = d.getDate().toString().padStart(2, "0");
//     const month = (d.getMonth() + 1).toString().padStart(2, "0");
//     const year = d.getFullYear();
//     return `${day}/${month}/${year}`;
//   }

//   private getCurrentUser = async (): Promise<void> => {
//     try {
//       const user = await sp.web.currentUser();
//       const jobTitle = await sp.profiles.getUserProfilePropertyFor(user.LoginName, "Title");

//       const currentUserWithJobTitle = {
//         Id: user.Id,
//         Title: user.Title,
//         JobTitle: jobTitle
//       };

//       this.setState({ currentUser: currentUserWithJobTitle });

//       const groups = await sp.web.currentUser.groups();
//       const inHRGroup = groups.some(g => g.Title === "HR");

//       const isHR = inHRGroup || jobTitle === "HR";
//       this.setState({ isHR });

//       if (isHR) {
//         void this.loadEmployees();
//       }
//     } catch (error) {
//       console.error("Error fetching current user or groups", error);
//     }
//   }

//   private loadEmployees = async (): Promise<void> => {
//     try {
//       const items: IEmployee[] = await sp.web.lists
//         .getByTitle("EMPbasicsalary")
//         .items.select(
//           "Id",
//           "EMPID",
//           "Department",
//           "Designation",
//           "Bank",
//           "PAN",
//           "DateofJoining",
//           "Month",
//           "Year",
//           "Gross",
//           "PayableDays",
//           "Leaves",
//           "EmpName/Id",
//           "EmpName/Title"
//         )
//         .expand("EmpName")
//         .get();
//       this.setState({ employees: items, filteredEmployees: items });
//     } catch (error) {
//       console.error("Error loading employee list", error);
//     }
//   }

//   private handleSearch = (event: React.ChangeEvent<HTMLInputElement>): void => {
//     const query = event.target.value.toLowerCase();
//     const filtered = this.state.employees.filter(emp =>
//       emp.EmpName?.Title?.toLowerCase().includes(query)
//     );
//     this.setState({ searchQuery: query, filteredEmployees: filtered });
//   };

//   private downloadPDF = (): void => {
//     const { filteredEmployees } = this.state;
//     const doc = new jsPDF();
//     doc.text("Employee Salary Data", 14, 10);

//     (doc as any).autoTable({
//       head: [["EmpName", "EMPID", "Department", "Designation", "Bank", "PAN", "Date of Joining", "Month", "Year", "Gross", "PayableDays", "Leaves"]],
//       body: filteredEmployees.map(emp => [
//         emp.EmpName?.Title,
//         emp.EMPID,
//         emp.Department,
//         emp.Designation,
//         emp.Bank,
//         emp.PAN,
//         this.formatDate(emp.DateofJoining),
//         emp.Month,
//         emp.Year,
//         emp.Gross,
//         emp.PayableDays,
//         emp.Leaves
//       ]),
//     });

//     doc.save("EmployeeSalaryData.pdf");
//   };

//   private handleEdit = (id: number): void => {
//     this.setState({ editingId: id });
//   }

//   private handleSave = async (item: IEmployee): Promise<void> => {
//     try {
//       await sp.web.lists.getByTitle("EMPbasicsalary").items.getById(item.Id).update({
//         EMPID: item.EMPID,
//         Department: item.Department,
//         Designation: item.Designation,
//         Bank: item.Bank,
//         PAN: item.PAN,
//         DateofJoining: item.DateofJoining,
//         Month: item.Month,
//         Year: item.Year,
//         Gross: item.Gross,
//         PayableDays: item.PayableDays,
//         Leaves: item.Leaves
//       });
//       this.setState({ editingId: undefined });
//       void this.loadEmployees();
//     } catch (error) {
//       console.error("Error saving employee", error);
//     }
//   }

//   private handleDelete = async (id: number): Promise<void> => {
//     try {
//       await sp.web.lists.getByTitle("EMPbasicsalary").items.getById(id).delete();
//       void this.loadEmployees();
//     } catch (error) {
//       console.error("Error deleting employee", error);
//     }
//   }

//   private handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>, id: number): void => {
//     const { name, value } = e.target;
//     this.setState(prev => ({
//       employees: prev.employees.map(emp =>
//         emp.Id === id ? { ...emp, [name]: value } : emp
//       )
//     }));
//   }

//   private toggleShowData = (): void => {
//     this.setState(prev => ({ showData: !prev.showData }));
//   }

//   public render(): React.ReactElement<IHRmaidataiProps> {
//     const { currentUser, isHR, showData, filteredEmployees, editingId, searchQuery } = this.state;

//     if (!currentUser) return <div>Loading...</div>;

//     const cellStyle: React.CSSProperties = { border: "1px solid black", padding: "5px" };

//     return (
//       <section className={styles.hrmaidatai}>
//         {isHR ? (
//           <>
//             {!showData && (
//               <div
//                 className={styles.scrollMessage}
//                 onClick={this.toggleShowData}
//               >
//                 👋 Hello HR! Click here to see employee salary data.
//               </div>
//             )}

//             {showData && (
//               <>
//                 {/* Search and Download Bar */}
//                 <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px" }}>
//                   <input
//                     type="text"
//                     placeholder="🔍 Search employee..."
//                     value={searchQuery}
//                     onChange={this.handleSearch}
//                     style={{
//                       padding: "8px",
//                       borderRadius: "5px",
//                       border: "1px solid #ccc",
//                       width: "250px"
//                     }}
//                   />
//                   <button
//                     onClick={this.downloadPDF}
//                     style={{
//                       padding: "8px 15px",
//                       backgroundColor: "#0078d4",
//                       color: "white",
//                       border: "none",
//                       borderRadius: "5px",
//                       cursor: "pointer"
//                     }}
//                   >
//                     ⬇ Download PDF
//                   </button>
//                 </div>

//                 <h2>Employee Salary List</h2>
//                 <table style={{ borderCollapse: "collapse", width: "100%", border: "1px solid black" }}>
//                   <thead>
//                     <tr>
//                       {["EmpName","EMPID","Department","Designation","Bank","PAN","DateofJoining","Month","Year","Gross","PayableDays","Leaves","Actions"].map(header => (
//                         <th key={header} style={cellStyle}>{header}</th>
//                       ))}
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {filteredEmployees.map(emp => (
//                       <tr key={emp.Id}>
//                         <td style={cellStyle}>{emp.EmpName?.Title}</td>
//                         {editingId === emp.Id ? (
//                           <>
//                             <td style={cellStyle}><input name="EMPID" value={emp.EMPID} onChange={e => this.handleChange(e, emp.Id)} /></td>
//                             <td style={cellStyle}>
//                               <select name="Department" value={emp.Department} onChange={e => this.handleChange(e, emp.Id)}>
//                                 <option>IT</option>
//                                 <option>SALES</option>
//                                 <option>HR</option>
//                               </select>
//                             </td>
//                             <td style={cellStyle}>
//                               <select name="Designation" value={emp.Designation} onChange={e => this.handleChange(e, emp.Id)}>
//                                 <option>Technical trainee</option>
//                                 <option>Developer</option>
//                                 <option>Senior developer</option>
//                                 <option>HR</option>
//                               </select>
//                             </td>
//                             <td style={cellStyle}>
//                               <select name="Bank" value={emp.Bank} onChange={e => this.handleChange(e, emp.Id)}>
//                                 <option>SBI</option>
//                                 <option>INDILAND</option>
//                               </select>
//                             </td>
//                             <td style={cellStyle}><input name="PAN" value={emp.PAN} onChange={e => this.handleChange(e, emp.Id)} /></td>
//                             <td style={cellStyle}>
//                               <input 
//                                 type="date" 
//                                 name="DateofJoining" 
//                                 value={emp.DateofJoining ? new Date(emp.DateofJoining).toISOString().split('T')[0] : ''} 
//                                 onChange={e => this.handleChange(e, emp.Id)} 
//                               />
//                             </td>
//                             <td style={cellStyle}>
//                               <select name="Month" value={emp.Month} onChange={e => this.handleChange(e, emp.Id)}>
//                                 {["January","February","March","April","May","June","July","August","September","October","November","December"].map(m => <option key={m}>{m}</option>)}
//                               </select>
//                             </td>
//                             <td style={cellStyle}><input type="number" name="Year" value={emp.Year} onChange={e => this.handleChange(e, emp.Id)} /></td>
//                             <td style={cellStyle}><input type="number" name="Gross" value={emp.Gross} onChange={e => this.handleChange(e, emp.Id)} /></td>
//                             <td style={cellStyle}><input type="number" name="PayableDays" value={emp.PayableDays} onChange={e => this.handleChange(e, emp.Id)} /></td>
//                             <td style={cellStyle}><input type="number" name="Leaves" value={emp.Leaves} onChange={e => this.handleChange(e, emp.Id)} /></td>
//                             <td style={cellStyle}>
//                               <button onClick={() => void this.handleSave(emp)}>Save</button>
//                               <button onClick={() => this.setState({ editingId: undefined })}>Cancel</button>
//                             </td>
//                           </>
//                         ) : (
//                           <>
//                             <td style={cellStyle}>{emp.EMPID}</td>
//                             <td style={cellStyle}>{emp.Department}</td>
//                             <td style={cellStyle}>{emp.Designation}</td>
//                             <td style={cellStyle}>{emp.Bank}</td>
//                             <td style={cellStyle}>{emp.PAN}</td>
//                             <td style={cellStyle}>{this.formatDate(emp.DateofJoining)}</td>
//                             <td style={cellStyle}>{emp.Month}</td>
//                             <td style={cellStyle}>{emp.Year}</td>
//                             <td style={cellStyle}>{emp.Gross}</td>
//                             <td style={cellStyle}>{emp.PayableDays}</td>
//                             <td style={cellStyle}>{emp.Leaves}</td>
//                             <td style={cellStyle}>
//                               <button onClick={() => this.handleEdit(emp.Id)}>Edit</button>
//                               <button onClick={() => void this.handleDelete(emp.Id)}>Delete</button>
//                             </td>
//                           </>
//                         )}
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </>
//             )}
//           </>
//         ) : (
//           <div className={styles.nonHRMessage}>
//             Hello {currentUser.Title}, welcome!
//           </div>
//         )}
//       </section>
//     );
//   }
// }




import * as React from 'react';
import styles from './HRmaidatai.module.scss';
import { IHRmaidataiProps } from './IHRmaidataiProps';
import { sp } from "@pnp/sp/presets/all";
import "@pnp/sp/profiles";
import jsPDF from "jspdf";
import "jspdf-autotable";

export interface IEmployee {
  Id: number;
  EmpName: { Title: string; Id: number };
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

export interface IHRmaidataiState {
  currentUser?: { Id: number; Title: string; JobTitle?: string };
  isHR: boolean;
  showData: boolean;
  employees: IEmployee[];
  filteredEmployees: IEmployee[];
  editingId?: number;
  searchQuery: string;
  uniqueId: string;
}

export default class HRmaidatai extends React.Component<IHRmaidataiProps, IHRmaidataiState> {
  constructor(props: IHRmaidataiProps) {
    super(props);
    this.state = {
      currentUser: undefined,
      isHR: false,
      showData: false,
      employees: [],
      filteredEmployees: [],
      editingId: undefined,
      searchQuery: "",
      uniqueId: `hrmaidatai-${props.instanceId}`
    };

    sp.setup({ spfxContext: this.props.context });
  }

  public componentDidMount(): void {
    void this.getCurrentUser();
  }

  private formatDate = (dateStr: string | undefined): string => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    const day = d.getDate().toString().padStart(2, "0");
    const month = (d.getMonth() + 1).toString().padStart(2, "0");
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  }

  private getCurrentUser = async (): Promise<void> => {
    try {
      const user = await sp.web.currentUser();
      const jobTitle = await sp.profiles.getUserProfilePropertyFor(user.LoginName, "Title");

      this.setState({
        currentUser: { Id: user.Id, Title: user.Title, JobTitle: jobTitle }
      });

      const groups = await sp.web.currentUser.groups();
      const inHRGroup = groups.some(g => g.Title === "HR");

      const isHR = inHRGroup || jobTitle === "HR";
      this.setState({ isHR });

      if (isHR) {
        void this.loadEmployees();
      }
    } catch (error) {
      console.error("Error fetching current user or groups", error);
    }
  }

  private loadEmployees = async (): Promise<void> => {
    try {
      const items: IEmployee[] = await sp.web.lists
        .getByTitle("EMPbasicsalary")
        .items.select(
          "Id",
          "EMPID",
          "Department",
          "Designation",
          "Bank",
          "PAN",
          "DateofJoining",
          "Month",
          "Year",
          "Gross",
          "PayableDays",
          "Leaves",
          "EmpName/Id",
          "EmpName/Title"
        )
        .expand("EmpName")
        .get();
      this.setState({ employees: items, filteredEmployees: items });
    } catch (error) {
      console.error("Error loading employee list", error);
    }
  }

  private handleSearch = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const query = event.target.value.toLowerCase();
    const filtered = this.state.employees.filter(emp =>
      emp.EmpName?.Title?.toLowerCase().includes(query)
    );
    this.setState({ searchQuery: query, filteredEmployees: filtered });
  }

  private downloadPDF = (): void => {
    const { filteredEmployees, uniqueId } = this.state;

    if (!filteredEmployees || filteredEmployees.length === 0) {
      alert("No employee data to download!");
      return;
    }

    const doc = new jsPDF("p", "pt");
    doc.setFontSize(12);
    doc.text("Employee Salary Data", 40, 40);

    const tableColumn = [
      "EmpName",
      "EMPID",
      "Department",
      "Designation",
      "Bank",
      "PAN",
      "Date of Joining",
      "Month",
      "Year",
      "Gross",
      "PayableDays",
      "Leaves"
    ];

    const tableRows: any[] = [];

    filteredEmployees.forEach(emp => {
      const empData = [
        emp.EmpName?.Title || "",
        emp.EMPID || "",
        emp.Department || "",
        emp.Designation || "",
        emp.Bank || "",
        emp.PAN || "",
        this.formatDate(emp.DateofJoining),
        emp.Month || "",
        emp.Year || "",
        emp.Gross || 0,
        emp.PayableDays || 0,
        emp.Leaves || 0
      ];
      tableRows.push(empData);
    });

    // @ts-ignore
    doc.autoTable({
      head: [tableColumn],
      body: tableRows,
      startY: 60,
      theme: 'grid',
      headStyles: { fillColor: [0, 123, 255], textColor: 255 },
      styles: { fontSize: 10 }
    });

    doc.save(`EmployeeSalaryData-${uniqueId}.pdf`);
  }

  private handleEdit = (id: number): void => {
    this.setState({ editingId: id });
  }

  private handleSave = async (item: IEmployee): Promise<void> => {
    try {
      await sp.web.lists.getByTitle("EMPbasicsalary").items.getById(item.Id).update({
        EMPID: item.EMPID,
        Department: item.Department,
        Designation: item.Designation,
        Bank: item.Bank,
        PAN: item.PAN,
        DateofJoining: item.DateofJoining,
        Month: item.Month,
        Year: item.Year,
        Gross: item.Gross,
        PayableDays: item.PayableDays,
        Leaves: item.Leaves
      });
      this.setState({ editingId: undefined });
      void this.loadEmployees();
    } catch (error) {
      console.error("Error saving employee", error);
    }
  }

  private handleDelete = async (id: number): Promise<void> => {
    try {
      await sp.web.lists.getByTitle("EMPbasicsalary").items.getById(id).delete();
      void this.loadEmployees();
    } catch (error) {
      console.error("Error deleting employee", error);
    }
  }

  private handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>, id: number): void => {
    const { name, value } = e.target;
    this.setState(prev => ({
      employees: prev.employees.map(emp =>
        emp.Id === id ? { ...emp, [name]: value } : emp
      )
    }));
  }

  private toggleShowData = (): void => {
    this.setState(prev => ({ showData: !prev.showData }));
  }

  public render(): React.ReactElement<IHRmaidataiProps> {
    const { currentUser, isHR, showData, filteredEmployees, editingId, searchQuery } = this.state;

    if (!currentUser) return <div>Loading...</div>;

    const cellStyle: React.CSSProperties = { border: "1px solid black", padding: "5px" };

    return (
      <section id={this.state.uniqueId} className={styles.hrmaidatai}>
        {isHR ? (
          <>
            {!showData && (
              <div className={styles.scrollMessage} onClick={this.toggleShowData}>
                👋 Hello HR! Click here to see employee salary data.
              </div>
            )}

            {showData && (
              <>
                {/* Title above search/download */}
                <h2 style={{ marginBottom: "10px" }}>Employee Salary List</h2>

                {/* Search bar and download button above the table */}
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                  <input
                    type="text"
                    placeholder="🔍 Search employee..."
                    value={searchQuery}
                    onChange={this.handleSearch}
                    style={{ padding: "6px", borderRadius: "4px", border: "1px solid #ccc", width: "250px" }}
                  />
                  <button
                    onClick={this.downloadPDF}
                    style={{ padding: "6px 12px", backgroundColor: "#0078d4", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}
                  >
                    ⬇ Download PDF
                  </button>
                </div>

                <table style={{ borderCollapse: "collapse", width: "100%", border: "1px solid black" }}>
                  <thead>
                    <tr>
                      {["EmpName","EMPID","Department","Designation","Bank","PAN","DateofJoining","Month","Year","Gross","PayableDays","Leaves","Actions"].map(header => (
                        <th key={header} style={cellStyle}>{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredEmployees.map(emp => (
                      <tr key={emp.Id}>
                        <td style={cellStyle}>{emp.EmpName?.Title}</td>
                        {editingId === emp.Id ? (
                          <>
                            <td style={cellStyle}><input name="EMPID" value={emp.EMPID} onChange={e => this.handleChange(e, emp.Id)} /></td>
                            <td style={cellStyle}>
                              <select name="Department" value={emp.Department} onChange={e => this.handleChange(e, emp.Id)}>
                                <option>IT</option>
                                <option>SALES</option>
                                <option>HR</option>
                              </select>
                            </td>
                            <td style={cellStyle}>
                              <select name="Designation" value={emp.Designation} onChange={e => this.handleChange(e, emp.Id)}>
                                <option>Technical trainee</option>
                                <option>Developer</option>
                                <option>Senior developer</option>
                                <option>HR</option>
                              </select>
                            </td>
                            <td style={cellStyle}>
                              <select name="Bank" value={emp.Bank} onChange={e => this.handleChange(e, emp.Id)}>
                                <option>SBI</option>
                                <option>INDILAND</option>
                              </select>
                            </td>
                            <td style={cellStyle}><input name="PAN" value={emp.PAN} onChange={e => this.handleChange(e, emp.Id)} /></td>
                            <td style={cellStyle}>
                              <input 
                                type="date" 
                                name="DateofJoining" 
                                value={emp.DateofJoining ? new Date(emp.DateofJoining).toISOString().split('T')[0] : ''} 
                                onChange={e => this.handleChange(e, emp.Id)} 
                              />
                            </td>
                            <td style={cellStyle}>
                              <select name="Month" value={emp.Month} onChange={e => this.handleChange(e, emp.Id)}>
                                {["January","February","March","April","May","June","July","August","September","October","November","December"].map(m => <option key={m}>{m}</option>)}
                              </select>
                            </td>
                            <td style={cellStyle}><input type="number" name="Year" value={emp.Year} onChange={e => this.handleChange(e, emp.Id)} /></td>
                            <td style={cellStyle}><input type="number" name="Gross" value={emp.Gross} onChange={e => this.handleChange(e, emp.Id)} /></td>
                            <td style={cellStyle}><input type="number" name="PayableDays" value={emp.PayableDays} onChange={e => this.handleChange(e, emp.Id)} /></td>
                            <td style={cellStyle}><input type="number" name="Leaves" value={emp.Leaves} onChange={e => this.handleChange(e, emp.Id)} /></td>
                            <td style={cellStyle}>
                              <button onClick={() => void this.handleSave(emp)}>Save</button>
                              <button onClick={() => this.setState({ editingId: undefined })}>Cancel</button>
                            </td>
                          </>
                        ) : (
                          <>
                            <td style={cellStyle}>{emp.EMPID}</td>
                            <td style={cellStyle}>{emp.Department}</td>
                            <td style={cellStyle}>{emp.Designation}</td>
                            <td style={cellStyle}>{emp.Bank}</td>
                            <td style={cellStyle}>{emp.PAN}</td>
                            <td style={cellStyle}>{this.formatDate(emp.DateofJoining)}</td>
                            <td style={cellStyle}>{emp.Month}</td>
                            <td style={cellStyle}>{emp.Year}</td>
                            <td style={cellStyle}>{emp.Gross}</td>
                            <td style={cellStyle}>{emp.PayableDays}</td>
                            <td style={cellStyle}>{emp.Leaves}</td>
                            <td style={cellStyle}>
                              <button onClick={() => this.handleEdit(emp.Id)}>Edit</button>
                              <button onClick={() => void this.handleDelete(emp.Id)}>Delete</button>
                            </td>
                          </>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}
          </>
        ) : (
          <div className={styles.nonHRMessage}>
            Hello {currentUser.Title}, welcome!
          </div>
        )}
      </section>
    );
  }
}
