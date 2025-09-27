

// import * as React from 'react';
// import styles from './HRdatamonthwiseslip.module.scss';
// import type { IHRdatamonthwiseslipProps } from './IHRdatamonthwiseslipProps';
// import { sp } from '@pnp/sp/presets/all';
// import "@pnp/sp/webs";
// import "@pnp/sp/lists";
// import "@pnp/sp/items";
// import "@pnp/sp/profiles";

// // PDF libs
// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable";

// export interface IEmployeeSalary {
//   EmpName: string;
//   Department: string;
//   Year: number;
//   EMPID: string;
//   Month: string;
//   DateofJoining: string;
//   Gross: number;
//   PayableDays: number;
//   Daysdeduction: number;
//   Basic: number;
//   Allowance: number;
//   HRA: number;
//   Tax: number;
//   ESI: number;
//   Otherdeduction: number;
//   NET: number;
//   PaidDays: number;
//   Leaves: number;
//   PerDaysalary: number;
// }

// export interface IHRdatamonthwiseslipState {
//   isHR: boolean;
//   userName: string;
//   showData: boolean;
//   salaryData: IEmployeeSalary[];
//   searchText: string;
// }

// export default class HRdatamonthwiseslip extends React.Component<IHRdatamonthwiseslipProps, IHRdatamonthwiseslipState> {
//   constructor(props: IHRdatamonthwiseslipProps) {
//     super(props);

//     sp.setup({ spfxContext: this.props.context as any });

//     this.state = {
//       isHR: false,
//       userName: "",
//       showData: false,
//       salaryData: [],
//       searchText: ""
//     };
//   }

//   public async componentDidMount() {
//     try {
//       const user = await sp.web.currentUser.get();
//       const userProfile = await sp.profiles.myProperties.get();

//       const jobTitleProp = userProfile.UserProfileProperties.find(
//         (p: { Key: string; Value: string }) => p.Key === "SPS-JobTitle"
//       );
//       const jobTitle = jobTitleProp ? jobTitleProp.Value : "";

//       this.setState({
//         isHR: jobTitle === "HR",
//         userName: user.Title
//       });

//     } catch (err) {
//       console.error("Error fetching user profile:", err);
//     }
//   }

//   // Fetch all SharePoint items (up to 5000)
//   private async loadSalaryData() {
//     try {
//       const items: IEmployeeSalary[] = await sp.web.lists
//         .getByTitle("Employeemonthlysalary")
//         .items.select(
//           "EmpName,Department,Year,EMPID,Month,DateofJoining,Gross,PayableDays,Daysdeduction,Basic,Allowance,HRA,Tax,ESI,Otherdeduction,NET,PaidDays,Leaves,PerDaysalary"
//         )
//         .top(5000)
//         .get();

//       this.setState({
//         salaryData: items,
//         showData: true
//       });
//     } catch (err) {
//       console.error("Error loading salary data:", err);
//     }
//   }

//   private handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     this.setState({ searchText: event.target.value });
//   }

//   private formatDate = (dateStr: string) => {
//     if (!dateStr) return "";
//     const date = new Date(dateStr);
//     return date.toLocaleDateString();
//   }

//   private handleDownloadPDF = () => {
//     const { searchText, salaryData } = this.state;

//     const filteredData = salaryData.filter(item =>
//       item.EmpName.toLowerCase().includes(searchText.toLowerCase()) ||
//       item.Department.toLowerCase().includes(searchText.toLowerCase()) ||
//       item.EMPID.toLowerCase().includes(searchText.toLowerCase()) ||
//       item.Month.toLowerCase().includes(searchText.toLowerCase())
//     );

//     const doc = new jsPDF("l", "pt", "a4"); // landscape
//     const columns = [
//       "EmpName", "Department", "Year", "EMPID", "Month", "Date of Joining",
//       "Gross", "PayableDays", "Daysdeduction", "Basic", "Allowance", "HRA",
//       "Tax", "ESI", "Otherdeduction", "NET", "PaidDays", "Leaves", "PerDaysalary"
//     ];

//     const rows = filteredData.map(item => [
//       item.EmpName,
//       item.Department,
//       item.Year,
//       item.EMPID,
//       item.Month,
//       this.formatDate(item.DateofJoining),
//       Math.round(item.Gross),
//       Math.round(item.PayableDays),
//       Math.round(item.Daysdeduction),
//       Math.round(item.Basic),
//       Math.round(item.Allowance),
//       Math.round(item.HRA),
//       Math.round(item.Tax),
//       Math.round(item.ESI),
//       Math.round(item.Otherdeduction),
//       Math.round(item.NET),
//       Math.round(item.PaidDays),
//       Math.round(item.Leaves),
//       Math.round(item.PerDaysalary)
//     ]);

//     // Dynamic font size based on row count
//     const fontSize = filteredData.length <= 20 ? 10
//                     : filteredData.length <= 50 ? 8
//                     : filteredData.length <= 100 ? 6
//                     : 4;

//     doc.setFontSize(14);
//     doc.text("Employee Salary Report", 40, 40);
//     doc.setFontSize(11);
//     doc.text(`Total Records: ${filteredData.length}`, 40, 55);

//     autoTable(doc, {
//       head: [columns],
//       body: rows,
//       startY: 70,
//       tableWidth: 'wrap',
//       styles: { fontSize: fontSize, cellPadding: 2, overflow: "linebreak" },
//       headStyles: { fillColor: [41, 128, 185], halign: "center" },
//       showHead: 'everyPage',
//       margin: { top: 70, left: 10, right: 10 },
//     });

//     doc.save("EmployeeSalaryReport.pdf");
//   };

//   public render(): React.ReactElement<IHRdatamonthwiseslipProps> {
//     const { isHR, userName, showData, salaryData, searchText } = this.state;

//     const filteredData = salaryData.filter(item =>
//       item.EmpName.toLowerCase().includes(searchText.toLowerCase()) ||
//       item.Department.toLowerCase().includes(searchText.toLowerCase()) ||
//       item.EMPID.toLowerCase().includes(searchText.toLowerCase()) ||
//       item.Month.toLowerCase().includes(searchText.toLowerCase())
//     );

//     return (
//       <section className={styles.hrdatamonthwiseslip}>
//         {isHR ? (
//           <>
//             <h2>{showData ? "This is Employee Salary Data" : "Hello HR, you can see data"}</h2>

//             {!showData && (
//               <button className={styles.loadButton} onClick={() => this.loadSalaryData()}>
//                 Load Employee Salary Data
//               </button>
//             )}

//             {showData && (
//               <>
//                 <input
//                   type="text"
//                   placeholder="Search by Employee Name, Department, EMPID or Month"
//                   value={searchText}
//                   onChange={this.handleSearchChange}
//                   className={styles.searchInput}
//                 />

//                 <p>Total Records: <strong>{filteredData.length}</strong></p>

//                 <button
//                   className={styles.printButton}
//                   onClick={this.handleDownloadPDF}
//                 >
//                   Download PDF
//                 </button>

//                 <div className={styles.tableWrapper}>
//                   <table className={styles.emptable}>
//                     <thead>
//                       <tr>
//                         <th>EmpName</th>
//                         <th>Department</th>
//                         <th>Year</th>
//                         <th>EMPID</th>
//                         <th>Month</th>
//                         <th>Date of Joining</th>
//                         <th>Gross</th>
//                         <th>PayableDays</th>
//                         <th>Daysdeduction</th>
//                         <th>Basic</th>
//                         <th>Allowance</th>
//                         <th>HRA</th>
//                         <th>Tax</th>
//                         <th>ESI</th>
//                         <th>Otherdeduction</th>
//                         <th>NET</th>
//                         <th>PaidDays</th>
//                         <th>Leaves</th>
//                         <th>PerDaysalary</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {filteredData.map((item, index) => (
//                         <tr key={index}>
//                           <td>{item.EmpName}</td>
//                           <td>{item.Department}</td>
//                           <td>{item.Year}</td>
//                           <td>{item.EMPID}</td>
//                           <td>{item.Month}</td>
//                           <td>{this.formatDate(item.DateofJoining)}</td>
//                           <td>{Math.round(item.Gross)}</td>
//                           <td>{Math.round(item.PayableDays)}</td>
//                           <td>{Math.round(item.Daysdeduction)}</td>
//                           <td>{Math.round(item.Basic)}</td>
//                           <td>{Math.round(item.Allowance)}</td>
//                           <td>{Math.round(item.HRA)}</td>
//                           <td>{Math.round(item.Tax)}</td>
//                           <td>{Math.round(item.ESI)}</td>
//                           <td>{Math.round(item.Otherdeduction)}</td>
//                           <td>{Math.round(item.NET)}</td>
//                           <td>{Math.round(item.PaidDays)}</td>
//                           <td>{Math.round(item.Leaves)}</td>
//                           <td>{Math.round(item.PerDaysalary)}</td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </>
//             )}
//           </>
//         ) : (
//           <h2>Hello {userName}, Welcome</h2>
//         )}
//       </section>
//     );
//   }
// }



import * as React from 'react';
import styles from './HRdatamonthwiseslip.module.scss';
import type { IHRdatamonthwiseslipProps } from './IHRdatamonthwiseslipProps';
import { sp } from '@pnp/sp/presets/all';
import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";
import "@pnp/sp/profiles";

// PDF libs
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export interface IEmployeeSalary {
  EmpName: string;
  Department: string;
  Year: number;
  EMPID: string;
  Month: string;
  DateofJoining: string;
  Gross: number;
  PayableDays: number;
  Daysdeduction: number;
  Basic: number;
  Allowance: number;
  HRA: number;
  Tax: number;
  ESI: number;
  Otherdeduction: number;
  NET: number;
  PaidDays: number;
  Leaves: number;
  PerDaysalary: number;
}

export interface IHRdatamonthwiseslipState {
  isHR: boolean;
  userName: string;
  showData: boolean;
  salaryData: IEmployeeSalary[];
  searchText: string;
}

export default class HRdatamonthwiseslip extends React.Component<IHRdatamonthwiseslipProps, IHRdatamonthwiseslipState> {
  constructor(props: IHRdatamonthwiseslipProps) {
    super(props);

    sp.setup({ spfxContext: this.props.context as any });

    this.state = {
      isHR: false,
      userName: "",
      showData: false,
      salaryData: [],
      searchText: ""
    };
  }

  public async componentDidMount() {
    try {
      const user = await sp.web.currentUser.get();
      const userProfile = await sp.profiles.myProperties.get();

      const jobTitleProp = userProfile.UserProfileProperties.find(
        (p: { Key: string; Value: string }) => p.Key === "SPS-JobTitle"
      );
      const jobTitle = jobTitleProp ? jobTitleProp.Value : "";

      this.setState({
        isHR: jobTitle === "HR",
        userName: user.Title
      });

    } catch (err) {
      console.error("Error fetching user profile:", err);
    }
  }

  private async loadSalaryData() {
    try {
      const items: IEmployeeSalary[] = await sp.web.lists
        .getByTitle("Employeemonthlysalary")
        .items.select(
          "EmpName,Department,Year,EMPID,Month,DateofJoining,Gross,PayableDays,Daysdeduction,Basic,Allowance,HRA,Tax,ESI,Otherdeduction,NET,PaidDays,Leaves,PerDaysalary"
        )
        .top(5000)
        .get();

      this.setState({
        salaryData: items,
        showData: true
      });
    } catch (err) {
      console.error("Error loading salary data:", err);
    }
  }

  private handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ searchText: event.target.value });
  }

  private formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString();
  }

  private handleDownloadPDF = () => {
    const { searchText, salaryData } = this.state;

    const filteredData = salaryData.filter(item =>
      item.EmpName.toLowerCase().includes(searchText.toLowerCase()) ||
      item.Department.toLowerCase().includes(searchText.toLowerCase()) ||
      item.EMPID.toLowerCase().includes(searchText.toLowerCase()) ||
      item.Month.toLowerCase().includes(searchText.toLowerCase())
    );

    // A3 landscape
    const doc = new jsPDF("l", "pt", "a3");

    const columns = [
      "EmpName", "Department", "Year", "EMPID", "Month", "Date of Joining",
      "Gross", "PayableDays", "Daysdeduction", "Basic", "Allowance", "HRA",
      "Tax", "ESI", "Otherdeduction", "NET", "PaidDays", "Leaves", "PerDaysalary"
    ];

    const rows = filteredData.map(item => [
      item.EmpName,
      item.Department,
      item.Year,
      item.EMPID,
      item.Month,
      this.formatDate(item.DateofJoining),
      Math.round(item.Gross),
      Math.round(item.PayableDays),
      Math.round(item.Daysdeduction),
      Math.round(item.Basic),
      Math.round(item.Allowance),
      Math.round(item.HRA),
      Math.round(item.Tax),
      Math.round(item.ESI),
      Math.round(item.Otherdeduction),
      Math.round(item.NET),
      Math.round(item.PaidDays),
      Math.round(item.Leaves),
      Math.round(item.PerDaysalary)
    ]);

    // Dynamic font size based on row count
    let fontSize = 10; // default
    if (filteredData.length > 30) fontSize = 8;
    if (filteredData.length > 60) fontSize = 6;
    if (filteredData.length > 100) fontSize = 5;

    doc.setFontSize(14);
    doc.text("Employee Salary Report", 40, 40);
    doc.setFontSize(11);
    doc.text(`Total Records: ${filteredData.length}`, 40, 55);

    autoTable(doc, {
      head: [columns],
      body: rows,
      startY: 70,
      tableWidth: 'wrap',
      styles: { fontSize: fontSize, cellPadding: 2, overflow: "linebreak" },
      headStyles: { fillColor: [41, 128, 185], halign: "center" },
      showHead: 'everyPage',
      margin: { top: 70, left: 10, right: 10 },
    });

    doc.save("EmployeeSalaryReport.pdf");
  };

  public render(): React.ReactElement<IHRdatamonthwiseslipProps> {
    const { isHR, userName, showData, salaryData, searchText } = this.state;

    const filteredData = salaryData.filter(item =>
      item.EmpName.toLowerCase().includes(searchText.toLowerCase()) ||
      item.Department.toLowerCase().includes(searchText.toLowerCase()) ||
      item.EMPID.toLowerCase().includes(searchText.toLowerCase()) ||
      item.Month.toLowerCase().includes(searchText.toLowerCase())
    );

    return (
      <section className={styles.hrdatamonthwiseslip}>
        {isHR ? (
          <>
            <h2>{showData ? "This is Employee Salary Data" : "Hello HR, you can see data"}</h2>

            {!showData && (
              <button className={styles.loadButton} onClick={() => this.loadSalaryData()}>
                Load Employee Salary Data
              </button>
            )}

            {showData && (
              <>
                <input
                  type="text"
                  placeholder="Search by Employee Name, Department, EMPID or Month"
                  value={searchText}
                  onChange={this.handleSearchChange}
                  className={styles.searchInput}
                />

                <p>Total Records: <strong>{filteredData.length}</strong></p>

                <button
                  className={styles.printButton}
                  onClick={this.handleDownloadPDF}
                >
                  Download PDF
                </button>

                <div className={styles.tableWrapper}>
                  <table className={styles.emptable}>
                    <thead>
                      <tr>
                        <th>EmpName</th>
                        <th>Department</th>
                        <th>Year</th>
                        <th>EMPID</th>
                        <th>Month</th>
                        <th>Date of Joining</th>
                        <th>Gross</th>
                        <th>PayableDays</th>
                        <th>Daysdeduction</th>
                        <th>Basic</th>
                        <th>Allowance</th>
                        <th>HRA</th>
                        <th>Tax</th>
                        <th>ESI</th>
                        <th>Otherdeduction</th>
                        <th>NET</th>
                        <th>PaidDays</th>
                        <th>Leaves</th>
                        <th>PerDaysalary</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredData.map((item, index) => (
                        <tr key={index}>
                          <td>{item.EmpName}</td>
                          <td>{item.Department}</td>
                          <td>{item.Year}</td>
                          <td>{item.EMPID}</td>
                          <td>{item.Month}</td>
                          <td>{this.formatDate(item.DateofJoining)}</td>
                          <td>{Math.round(item.Gross)}</td>
                          <td>{Math.round(item.PayableDays)}</td>
                          <td>{Math.round(item.Daysdeduction)}</td>
                          <td>{Math.round(item.Basic)}</td>
                          <td>{Math.round(item.Allowance)}</td>
                          <td>{Math.round(item.HRA)}</td>
                          <td>{Math.round(item.Tax)}</td>
                          <td>{Math.round(item.ESI)}</td>
                          <td>{Math.round(item.Otherdeduction)}</td>
                          <td>{Math.round(item.NET)}</td>
                          <td>{Math.round(item.PaidDays)}</td>
                          <td>{Math.round(item.Leaves)}</td>
                          <td>{Math.round(item.PerDaysalary)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </>
        ) : (
          <h2>Hello {userName}, Welcome</h2>
        )}
      </section>
    );
  }
}
