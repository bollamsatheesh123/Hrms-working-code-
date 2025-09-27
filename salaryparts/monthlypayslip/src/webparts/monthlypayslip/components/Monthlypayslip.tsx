

// import * as React from 'react';
// import styles from './Monthlypayslip.module.scss';
// import type { IMonthlypayslipProps } from './IMonthlypayslipProps';
// import { sp } from '@pnp/sp/presets/all';
// import jsPDF from 'jspdf';
// import html2canvas from 'html2canvas';

// interface IPayslip {
//   EmpName: { Title: string };
//   Month: string;
//   year0: number;
//   Paiddays:number;
//   Payabledays:number;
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

// interface IMonthlypayslipState {
//   currentUser: string;
//   selectedMonth: string;
//   selectedYear: number;
//   payslip: IPayslip | null;
//   loading: boolean;
//   error: string | null;
// }

// export default class Monthlypayslip extends React.Component<IMonthlypayslipProps, IMonthlypayslipState> {
//   constructor(props: IMonthlypayslipProps) {
//     super(props);
//     this.state = {
//       currentUser: '',
//       selectedMonth: 'January',
//       selectedYear: new Date().getFullYear(),
//       payslip: null,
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

//   private async fetchPayslip(): Promise<void> {
//     const { currentUser, selectedMonth, selectedYear } = this.state;
//     this.setState({ loading: true, payslip: null, error: null });

//     try {
//       const items: IPayslip[] = await sp.web.lists.getByTitle("Salary monthly")
//         .items
//         .filter(`EmpName/Title eq '${currentUser}' and Month eq '${selectedMonth}' and year0 eq ${selectedYear}`)
//         .select(
//           "EmpName/Title", "Month", "year0","Paiddays","Payabledays", "Designation", "Department", "EmployeeId", "DOJ", "BankName", "PAN",
//           "Basic", "HRA", "OtherAllowance", "PF", "professionaltax", "OtherDeduction", "GrossSalary", "NetSalary"
//         )
//         .expand("EmpName")
//         .get();

//       if (items.length > 0) {
//         this.setState({ payslip: items[0] });
//       } else {
//         this.setState({ error: "No payslip found for selected month and year." });
//       }
//     } catch (error) {
//       console.error("Error fetching payslip:", error);
//       this.setState({ error: "Error fetching payslip. Check field names and list permissions." });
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
//       pdf.save(`Payslip_${this.state.selectedMonth}_${this.state.selectedYear}.pdf`);
//     } catch (err) {
//       console.error("PDF generation failed:", err);
//     }
//   }

//   public render(): React.ReactElement<IMonthlypayslipProps> {
//     const { selectedMonth, selectedYear, payslip, loading, error } = this.state;
//     const months = [
//       "January", "February", "March", "April", "May", "June",
//       "July", "August", "September", "October", "November", "December"
//     ];

//     return (
//       <section className={styles.payslipContainer}>
//         <h2>Monthly Payslip Viewer</h2>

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

//           <button onClick={() => this.fetchPayslip()}>View Payslip</button>
//         </div>

//         {loading && <p>Loading payslip...</p>}
//         {error && <p style={{ color: 'red' }}>{error}</p>}

//         {payslip && (
//           <div>
//             <div id={this.props.domId} className={styles.payslipCard}>
//               <div className={styles.headerSection}>
//                 <h2>Government of Telangana</h2>
//                 <p>Payslip for {payslip.Month} {payslip.year0}</p>
//               </div>

//               <div className={styles.employeeDetails}>
//                 <p><strong>Name:</strong> {payslip.EmpName.Title}</p>
//                 <p><strong>Designation:</strong> {payslip.Designation}</p>
//                 <p><strong>Employee ID:</strong> {payslip.EmployeeId}</p>
//                 <p><strong>Date of Joining:</strong> {new Date(payslip.DOJ).toLocaleDateString()}</p>
//                 <p><strong>Bank:</strong> {payslip.BankName}</p>
//                 <p><strong>PAN:</strong> {payslip.PAN}</p>
//               </div>

//               <div className={styles.salaryBreakdown}>
//                 <hr />
//                 <p><strong>Basic:</strong> ₹{payslip.Basic}</p>
//                 <p><strong>HRA:</strong> ₹{payslip.HRA}</p>
//                 <p><strong>Other Allowance:</strong> ₹{payslip.OtherAllowance}</p>
//                 <p><strong>PF Deduction:</strong> ₹{payslip.PF}</p>
//                 <p><strong>PT Deduction:</strong> ₹{payslip.professionaltax}</p>
//                 <p><strong>Other Deduction:</strong> ₹{payslip.OtherDeduction}</p>
//                 <hr />
//                 <p><strong>Gross Salary:</strong> ₹{payslip.GrossSalary}</p>
//                 <p><strong>Paid days:</strong> {payslip.Paiddays}</p>
//                 <p><strong>Payable days:</strong> {payslip.Payabledays}</p>
//                 <p><strong>Net Salary:</strong> ₹{payslip.NetSalary}</p>
//               </div>

//               <div className={styles.footerSection}>
//                 <img src="/assets/ts logo.webp" alt="Government of Telangana Logo" />
//                 <h4>Government of Telangana</h4>
//               </div>
//             </div>

//             <div style={{ textAlign: 'center', marginTop: '20px' }}>
//               <button onClick={() => this.downloadPDF()} className={styles.downloadButton}>
//                 Download as PDF
//               </button>
//             </div>
//           </div>
//         )}
//       </section>
//     );
//   }
// }



import * as React from 'react';
import styles from './Monthlypayslip.module.scss';
import type { IMonthlypayslipProps } from './IMonthlypayslipProps';
import { sp } from '@pnp/sp/presets/all';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface IPayslip {
  EmpName: { Title: string };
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

interface IMonthlypayslipState {
  currentUser: string;
  selectedMonth: string;
  selectedYear: number;
  payslip: IPayslip | null;
  loading: boolean;
  error: string | null;
}

export default class Monthlypayslip extends React.Component<IMonthlypayslipProps, IMonthlypayslipState> {
  constructor(props: IMonthlypayslipProps) {
    super(props);
    this.state = {
      currentUser: '',
      selectedMonth: 'January',
      selectedYear: new Date().getFullYear(),
      payslip: null,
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

  private async fetchPayslip(): Promise<void> {
    const { currentUser, selectedMonth, selectedYear } = this.state;
    this.setState({ loading: true, payslip: null, error: null });

    try {
      const items: IPayslip[] = await sp.web.lists.getByTitle("Salary monthly")
        .items
        .filter(`EmpName/Title eq '${currentUser}' and Month eq '${selectedMonth}' and year0 eq ${selectedYear}`)
        .select(
          "EmpName/Title", "Month", "year0", "Paiddays", "Payabledays", "Designation", "Department", "EmployeeId", "DOJ", "BankName", "PAN",
          "Basic", "HRA", "OtherAllowance", "PF", "professionaltax", "OtherDeduction", "GrossSalary", "NetSalary"
        )
        .expand("EmpName")
        .get();

      if (items.length > 0) {
        this.setState({ payslip: items[0] });
      } else {
        this.setState({ error: "No payslip found for selected month and year." });
      }
    } catch (error) {
      console.error("Error fetching payslip:", error);
      this.setState({ error: "Error fetching payslip. Check field names and list permissions." });
    }

    this.setState({ loading: false });
  }

  private async downloadPDF(): Promise<void> {
    const element = document.getElementById(this.props.domId);
    if (!element) return;

    try {
      const canvas = await html2canvas(element, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 10, pdfWidth, pdfHeight);
      pdf.save(`Payslip_${this.state.selectedMonth}_${this.state.selectedYear}.pdf`);
    } catch (err) {
      console.error("PDF generation failed:", err);
    }
  }

  public render(): React.ReactElement<IMonthlypayslipProps> {
    const { selectedMonth, selectedYear, payslip, loading, error } = this.state;
    const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];

    return (
      <section className={styles.payslipContainer}>
        <h2>Monthly Payslip Viewer</h2>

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

          <button onClick={() => this.fetchPayslip()}>View Payslip</button>
        </div>

        {loading && <p>Loading payslip...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}

        {payslip && (
          <div>
            <div id={this.props.domId} className={styles.payslipCard}>
              <div className={styles.headerSection}>
                <h2>Government of Telangana</h2>
                <p>Payslip for {payslip.Month} {payslip.year0}</p>
              </div>

              <div className={styles.employeeDetails}>
                <p><strong>Name:</strong> {payslip.EmpName.Title}</p>
                <p><strong>Designation:</strong> {payslip.Designation}</p>
                <p><strong>Employee ID:</strong> {payslip.EmployeeId}</p>
                <p><strong>Date of Joining:</strong> {new Date(payslip.DOJ).toLocaleDateString()}</p>
                <p><strong>Bank:</strong> {payslip.BankName}</p>
                <p><strong>PAN:</strong> {payslip.PAN}</p>
              </div>

              <div className={styles.salaryBreakdown}>
                <div className={styles.allowanceDeductionRow}>
                  <div className={styles.summaryBlock}>
                    <h4>Allowances</h4>
                    <p><strong>Basic:</strong> ₹{payslip.Basic}</p>
                    <p><strong>HRA:</strong> ₹{payslip.HRA}</p>
                    <p><strong>Other Allowance:</strong> ₹{payslip.OtherAllowance}</p>
                  </div>

                  <div className={styles.summaryBlock}>
                    <h4>Deductions</h4>
                    <p><strong>PF Deduction:</strong> ₹{payslip.PF}</p>
                    <p><strong>PT Deduction:</strong> ₹{payslip.professionaltax}</p>
                    <p><strong>Other Deduction:</strong> ₹{payslip.OtherDeduction}</p>
                  </div>
                </div>

                <div className={styles.summaryRow}>
                  <div className={styles.summaryBlock}>
                    <h4>Attendance</h4>
                    <p><strong>Paid Days:</strong> {payslip.Paiddays}</p>
                    <p><strong>Payable Days:</strong> {payslip.Payabledays}</p>
                  </div>

                  <div className={styles.summaryBlock}>
                    <h4>Salary Summary</h4>
                    <p><strong>Gross Salary:</strong> ₹{payslip.GrossSalary}</p>
                    <p><strong>Net Salary:</strong> ₹{payslip.NetSalary}</p>
                  </div>
                </div>
              </div>

              <div className={styles.footerSection}>
                <img src="/assets/ts logo.webp" alt="Government of Telangana Logo" />
                <h4>Government of Telangana</h4>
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
