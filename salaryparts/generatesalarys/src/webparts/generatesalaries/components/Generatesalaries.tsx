// import * as React from 'react';
// import styles from './Generatesalaries.module.scss';
// import type { IGeneratesalariesProps } from './IGeneratesalariesProps';
// import { sp } from '@pnp/sp/presets/all';
// import jsPDF from 'jspdf';
// import html2canvas from 'html2canvas';

// interface IEmployeeSalary {
//   EmpName: string;
//   Department: string;
//   PAN: string;
//   Designation: string;
//   Bank: string;
//   DateofJoining:string;
//   Year: number;
//   EMPID: string;
//   Month: string;
//   Gross: number;
//   PayableDays: number;
//   Basic: number;
//   Allowance: number;
//   HRA: number;
//   Tax: number;
//   ESI: number;
//   Otherdeduction: number;
//   NET: number;
//   PaidDays: number;
// }

// interface IGeneratesalariesState {
//   currentUser: string;
//   selectedMonth: string;
//   selectedYear: number;
//   salary: IEmployeeSalary | null;
//   loading: boolean;
//   error: string | null;
// }

// export default class Generatesalaries extends React.Component<IGeneratesalariesProps, IGeneratesalariesState> {
//   constructor(props: IGeneratesalariesProps) {
//     super(props);
//     this.state = {
//       currentUser: '',
//       selectedMonth: 'January',
//       selectedYear: new Date().getFullYear(),
//       salary: null,
//       loading: false,
//       error: null
//     };
//   }

//   public async componentDidMount(): Promise<void> {
//     try {
//       const user = await sp.web.currentUser();
//       if (user?.Title) {
//         this.setState({ currentUser: user.Title });
//       } else {
//         this.setState({ error: "User information not available." });
//       }
//     } catch (err) {
//       console.error("Error fetching current user:", err);
//       this.setState({ error: "Unable to fetch current user. Ensure SPFx context is configured." });
//     }
//   }

//   private async fetchSalary(): Promise<void> {
//     const { currentUser, selectedMonth, selectedYear } = this.state;
//     this.setState({ loading: true, salary: null, error: null });

//     try {
//       const items: IEmployeeSalary[] = await sp.web.lists.getByTitle("Employeemonthlysalary")
//         .items
//         .filter(`EmpName eq '${currentUser}' and Month eq '${selectedMonth}' and Year eq ${selectedYear}`)
//         .get();

//       if (items.length > 0) {
//         this.setState({ salary: items[0] });
//       } else {
//         this.setState({ error: "No salary record found for selected month and year." });
//       }
//     } catch (error) {
//       console.error("Error fetching salary:", error);
//       this.setState({ error: "Error fetching salary. Check field names and list permissions." });
//     }

//     this.setState({ loading: false });
//   }

//   private async downloadPDF(): Promise<void> {
//     const element = document.getElementById(this.props.domId);
//     if (!element) return;

//     try {
//       const canvas = await html2canvas(element, { scale: 2 });
//       const imgData = canvas.toDataURL('image/png');
//       const pdf = new jsPDF('p', 'mm', 'a4');
//       const pdfWidth = pdf.internal.pageSize.getWidth();
//       const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

//       pdf.addImage(imgData, 'PNG', 0, 10, pdfWidth, pdfHeight);
//       pdf.save(`Salary_${this.state.selectedMonth}_${this.state.selectedYear}.pdf`);
//     } catch (err) {
//       console.error("PDF generation failed:", err);
//     }
//   }

//   public render(): React.ReactElement<IGeneratesalariesProps> {
//     const { selectedMonth, selectedYear, salary, loading, error } = this.state;
//     const months = [
//       "January", "February", "March", "April", "May", "June",
//       "July", "August", "September", "October", "November", "December"
//     ];

//     return (
//       <section className={styles.salaryContainer}>
//         <h2>Monthly Salary Viewer</h2>

//         <div className={styles.controls}>
//           <label>Month:</label>
//           <select value={selectedMonth} onChange={e => this.setState({ selectedMonth: e.target.value })}>
//             {months.map(m => <option key={m} value={m}>{m}</option>)}
//           </select>

//           <label>Year:</label>
//           <input
//             type="number"
//             value={selectedYear}
//             onChange={e => this.setState({ selectedYear: parseInt(e.target.value) })}
//           />

//           <button onClick={() => this.fetchSalary()}>View Salary</button>
//         </div>

//         {loading && <p>Loading salary...</p>}
//         {error && <p style={{ color: 'red' }}>{error}</p>}

//         {salary && (
//           <div>
//   <div id={this.props.domId} className={styles.salaryCard}>
//     <div className={styles.headerSection}>
//       <h2>Government of Telangana</h2>
//       <p>Employee payslip for {salary.Month} {salary.Year}</p>
//     </div>

//     <div className={styles.employeeDetails}>
//       <p><strong>Name:</strong> {salary.EmpName}</p>
//       <p><strong>Designation:</strong> {salary.Designation}</p>
//       <p><strong>Date of Joining:</strong> {new Date(salary.DateofJoining).toLocaleDateString()}</p>
//       <p><strong>Department:</strong> {salary.Department}</p>
//       <p><strong>Bank:</strong> {salary.Bank}</p>
//       <p><strong>Employee ID:</strong> {salary.EMPID}</p>
//       <p><strong>PAN:</strong> {salary.PAN}</p>
//     </div>

//     {/* Salary Breakdown */}
//     <div className={styles.salaryBreakdown}>
//       {/* Row 1: Allowances + Deductions */}
//       <div className={styles.allowanceDeductionRow}>
//         <div className={styles.summaryBlock}>
//           <h4>Allowances</h4>
//           <p><strong>Basic:</strong> ₹{Math.round(salary.Basic)}</p>
//           <p><strong>HRA:</strong> ₹{Math.round(salary.HRA)}</p>
//           <p><strong>Other Allowance:</strong> ₹{Math.round(salary.Allowance)}</p>
//         </div>

//         <div className={styles.summaryBlock}>
//           <h4>Deductions</h4>
//           <p><strong>Tax:</strong> ₹{Math.round(salary.Tax)}</p>
//           <p><strong>ESI:</strong> ₹{Math.round(salary.ESI)}</p>
//           <p><strong>Other Deduction:</strong> ₹{Math.round(salary.Otherdeduction)}</p>
//         </div>
//       </div>

//       {/* Row 2: Attendance + Salary Summary */}
//       <div className={styles.summaryRow}>
//         <div className={styles.summaryBlock}>
//           <h4>Attendance</h4>
//           <p><strong>Paid Days:</strong> {Math.round(salary.PaidDays)}</p>
//           <p><strong>Payable Days:</strong> {Math.round(salary.PayableDays)}</p>
//         </div>

//         <div className={styles.summaryBlock}>
//           <h4>Salary Summary</h4>
//           <p><strong>Gross:</strong> ₹{Math.round(salary.Gross)}</p>
//           <p><strong>Net:</strong> ₹{Math.round(salary.NET)}</p>
//         </div>
//       </div>
//     </div>
  
//     {/* Footer Section */}
//     <div className={styles.footerSection}>
//       <h4>Government of Telangana</h4>
//       <p>Department of Employees</p>
//     </div>
//   </div>
  

//   <div style={{ textAlign: 'center', marginTop: '20px' }}>
//     <button onClick={() => this.downloadPDF()} className={styles.downloadButton}>
//       Download as PDF
//     </button>
//   </div>
// </div>

//         )}
//       </section>
//     );
//   }
// }


import * as React from 'react';
import styles from './Generatesalaries.module.scss';
import type { IGeneratesalariesProps } from './IGeneratesalariesProps';
import { sp } from '@pnp/sp/presets/all';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface IEmployeeSalary {
  EmpName: string;
  Department: string;
  PAN: string;
  Designation: string;
  Bank: string;
  DateofJoining: string;
  Year: number;
  EMPID: string;
  Month: string;
  Gross: number;
  PayableDays: number;
  Basic: number;
  Allowance: number;
  HRA: number;
  Tax: number;
  ESI: number;
  Otherdeduction: number;
  NET: number;
  PaidDays: number;
}

interface IGeneratesalariesState {
  currentUser: string;
  selectedMonth: string;
  selectedYear: number;
  salary: IEmployeeSalary | null;
  loading: boolean;
  error: string | null;
}

export default class Generatesalaries extends React.Component<IGeneratesalariesProps, IGeneratesalariesState> {
  constructor(props: IGeneratesalariesProps) {
    super(props);
    this.state = {
      currentUser: '',
      selectedMonth: 'January',
      selectedYear: new Date().getFullYear(),
      salary: null,
      loading: false,
      error: null
    };
  }

  public async componentDidMount(): Promise<void> {
    try {
      const user = await sp.web.currentUser();
      if (user?.Title) {
        this.setState({ currentUser: user.Title });
      } else {
        this.setState({ error: "User information not available." });
      }
    } catch (err) {
      console.error("Error fetching current user:", err);
      this.setState({ error: "Unable to fetch current user. Ensure SPFx context is configured." });
    }
  }

  private async fetchSalary(): Promise<void> {
    const { currentUser, selectedMonth, selectedYear } = this.state;
    this.setState({ loading: true, salary: null, error: null });

    try {
      const items: IEmployeeSalary[] = await sp.web.lists.getByTitle("Employeemonthlysalary")
        .items
        .filter(`EmpName eq '${currentUser}' and Month eq '${selectedMonth}' and Year eq ${selectedYear}`)
        .get();

      if (items.length > 0) {
        this.setState({ salary: items[0] });
      } else {
        this.setState({ error: "No salary record found for selected month and year." });
      }
    } catch (error) {
      console.error("Error fetching salary:", error);
      this.setState({ error: "Error fetching salary. Check field names and list permissions." });
    }

    this.setState({ loading: false });
  }

  /** 🔹 Improved PDF Quality */
  private async downloadPDF(): Promise<void> {
    const element = document.getElementById(this.props.domId);
    if (!element) return;

    try {
      // Increase scale for sharper output
      const canvas = await html2canvas(element, { scale: 3 });
      const imgData = canvas.toDataURL('image/png', 1.0);

      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgHeight = (canvas.height * pdfWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight, undefined, 'FAST');
      heightLeft -= pdfHeight;

      // Handle multipage if needed
      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight, undefined, 'FAST');
        heightLeft -= pdfHeight;
      }

      pdf.save(`Salary_${this.state.selectedMonth}_${this.state.selectedYear}.pdf`);
    } catch (err) {
      console.error("PDF generation failed:", err);
    }
  }

  public render(): React.ReactElement<IGeneratesalariesProps> {
    const { selectedMonth, selectedYear, salary, loading, error } = this.state;
    const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];

    return (
      <section className={styles.salaryContainer}>
        <h2>Monthly Salary Viewer</h2>

        <div className={styles.controls}>
          <label>Month:</label>
          <select value={selectedMonth} onChange={e => this.setState({ selectedMonth: e.target.value })}>
            {months.map(m => <option key={m} value={m}>{m}</option>)}
          </select>

          <label>Year:</label>
          <input
            type="number"
            value={selectedYear}
            onChange={e => this.setState({ selectedYear: parseInt(e.target.value) })}
          />

          <button onClick={() => this.fetchSalary()}>View Salary</button>
        </div>

        {loading && <p>Loading salary...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}

        {salary && (
          <div>
            <div id={this.props.domId} className={styles.salaryCard}>
              <div className={styles.headerSection}>
                <h2>Government of Telangana</h2>
                <p>Employee payslip for {salary.Month} {salary.Year}</p>
              </div>

              <div className={styles.employeeDetails}>
                <p><strong>Name:</strong> {salary.EmpName}</p>
                <p><strong>Designation:</strong> {salary.Designation}</p>
                <p><strong>Date of Joining:</strong> {new Date(salary.DateofJoining).toLocaleDateString()}</p>
                <p><strong>Department:</strong> {salary.Department}</p>
                <p><strong>Bank:</strong> {salary.Bank}</p>
                <p><strong>Employee ID:</strong> {salary.EMPID}</p>
                <p><strong>PAN:</strong> {salary.PAN}</p>
              </div>

              {/* Salary Breakdown */}
              <div className={styles.salaryBreakdown}>
                {/* Row 1: Allowances + Deductions */}
                <div className={styles.allowanceDeductionRow}>
                  <div className={styles.summaryBlock}>
                    <h4>Allowances</h4>
                    <p><strong>Basic:</strong> ₹{Math.round(salary.Basic)}</p>
                    <p><strong>HRA:</strong> ₹{Math.round(salary.HRA)}</p>
                    <p><strong>Other Allowance:</strong> ₹{Math.round(salary.Allowance)}</p>
                  </div>

                  <div className={styles.summaryBlock}>
                    <h4>Deductions</h4>
                    <p><strong>Tax:</strong> ₹{Math.round(salary.Tax)}</p>
                    <p><strong>ESI:</strong> ₹{Math.round(salary.ESI)}</p>
                    <p><strong>Other Deduction:</strong> ₹{Math.round(salary.Otherdeduction)}</p>
                  </div>
                </div>

                {/* Row 2: Attendance + Salary Summary */}
                <div className={styles.summaryRow}>
                  <div className={styles.summaryBlock}>
                    <h4>Attendance</h4>
                    <p><strong>Paid Days:</strong> {Math.round(salary.PaidDays)}</p>
                    <p><strong>Payable Days:</strong> {Math.round(salary.PayableDays)}</p>
                  </div>

                  <div className={styles.summaryBlock}>
                    <h4>Salary Summary</h4>
                    <p><strong>Gross:</strong> ₹{Math.round(salary.Gross)}</p>
                    <p><strong>Net:</strong> ₹{Math.round(salary.NET)}</p>
                  </div>
                </div>
              </div>

              {/* Footer Section */}
              <div className={styles.footerSection}>
                <h4>Government of Telangana</h4>
                <p>Department of Employees</p>
              </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: '20px' }}>
              <button onClick={() => this.downloadPDF()} className={styles.downloadButton}>
                Download as PDF
              </button>
            </div>
          </div>
        )}
      </section>
    );
  }
}
