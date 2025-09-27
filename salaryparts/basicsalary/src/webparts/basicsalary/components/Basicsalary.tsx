

// import * as React from "react";
// import styles from "./Basicsalary.module.scss";
// import type { IBasicsalaryProps } from "./IBasicsalaryProps";

// import { spfi, SPFx } from "@pnp/sp";
// import "@pnp/sp/webs";
// import "@pnp/sp/lists";
// import "@pnp/sp/items";
// import "@pnp/sp/site-users/web";

// import jsPDF from "jspdf";
// import html2canvas from "html2canvas";

// interface ISalaryDetails {
//   EmployeeName?: { Id: number; Title: string };
//   Designation?: string;
//   Department?: string;
//   EMPID?: string;
//   DOJ?: string;
//   Basic?: number;
//   HRA?: number;
//   Allowance?: number;
//   PF?: number;
//   ESI?: number;
//   OtherDeduction?: number;
//   PTdeduction?: number;
//   Gross?: number;
//   Net?: number;
// }

// interface IBasicsalaryState {
//   salary: ISalaryDetails | undefined;
//   loading: boolean;
// }

// export default class Basicsalary extends React.Component<
//   IBasicsalaryProps,
//   IBasicsalaryState
// > {
//   private _sp = spfi().using(SPFx(this.props.context));

//   constructor(props: IBasicsalaryProps) {
//     super(props);
//     this.state = {
//       salary: undefined,
//       loading: true,
//     };
//   }

//   public async componentDidMount(): Promise<void> {
//     try {
//       const currentUser = await this._sp.web.currentUser();
//       const currentUserName = currentUser.Title?.trim().toLowerCase();

//       const items: Partial<ISalaryDetails>[] = await this._sp.web.lists
//         .getByTitle("Employeesalary")
//         .items.select(
//           "Id,EmployeeName/Id,EmployeeName/Title,Designation,Department,EMPID,DOJ,Basic,HRA,Allowance,PF,ESI,OtherDeduction,PTdeduction,Gross,Net"
//         )
//         .expand("EmployeeName")();

//       const userItem = items.find(
//         (i) => i.EmployeeName?.Title?.trim().toLowerCase() === currentUserName
//       );

//       this.setState({
//         salary: userItem,
//         loading: false,
//       });
//     } catch (error) {
//       console.error("Error fetching salary details:", error);
//       this.setState({ salary: undefined, loading: false });
//     }
//   }

//   private handleDownload = async (): Promise<void> => {
//     const payslipElement = document.getElementById("payslip-content");
//     if (!payslipElement) return;

//     const canvas = await html2canvas(payslipElement);
//     const imgData = canvas.toDataURL("image/png");

//     const pdf = new jsPDF();
//     const imgProps = pdf.getImageProperties(imgData);
//     const pdfWidth = pdf.internal.pageSize.getWidth();
//     const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

//     pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
//     pdf.save("EmployeePayslip.pdf");
//   };

//   public render(): React.ReactElement<IBasicsalaryProps> {
//     const { salary, loading } = this.state;

//     if (loading) {
//       return <div>Loading your payslip...</div>;
//     }

//     if (!salary) {
//       return <div>No salary details found for your account.</div>;
//     }

//     return (
//       <div>
//         <button onClick={this.handleDownload} className={styles.downloadBtn}>
//           Download Payslip as PDF
//         </button>

//         <section id="payslip-content" className={styles.payslip}>
//           <h2 className={styles.header}>Employee Payslip</h2>
//           <div className={styles.details}>
//             <p><b>Name:</b> {salary.EmployeeName?.Title ?? "-"}</p>
//             <p><b>Employee ID:</b> {salary.EMPID ?? "-"}</p>
//             <p><b>Designation:</b> {salary.Designation ?? "-"}</p>
//             <p><b>Department:</b> {salary.Department ?? "-"}</p>
//             <p>
//               <b>Date of Joining:</b>{" "}
//               {salary.DOJ
//                 ? new Date(salary.DOJ).toLocaleDateString()
//                 : "-"}
//             </p>
//           </div>

//           <h3>Earnings</h3>
//           <table className={styles.table}>
//             <tbody>
//               <tr><td>Basic</td><td>{salary.Basic ?? 0}</td></tr>
//               <tr><td>HRA</td><td>{salary.HRA ?? 0}</td></tr>
//               <tr><td>Allowance</td><td>{salary.Allowance ?? 0}</td></tr>
//               <tr><td><b>Gross Salary</b></td><td><b>{salary.Gross ?? 0}</b></td></tr>
//             </tbody>
//           </table>

//           <h3>Deductions</h3>
//           <table className={styles.table}>
//             <tbody>
//               <tr><td>PF</td><td>{salary.PF ?? 0}</td></tr>
//               <tr><td>ESI</td><td>{salary.ESI ?? 0}</td></tr>
//               <tr><td>Other Deduction</td><td>{salary.OtherDeduction ?? 0}</td></tr>
//               <tr><td>PT Deduction</td><td>{salary.PTdeduction ?? 0}</td></tr>
//             </tbody>
//           </table>

//           <h2 className={styles.netPay}>Net Pay: ₹ {salary.Net ?? 0}</h2>
//         </section>
//       </div>
//     );
//   }
// }



import * as React from "react";
import styles from "./Basicsalary.module.scss";
import type { IBasicsalaryProps } from "./IBasicsalaryProps";

import { spfi, SPFx } from "@pnp/sp";
import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";
import "@pnp/sp/site-users/web";

import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface ISalaryDetails {
  EmployeeName?: { Id: number; Title: string };
  Designation?: string;
  Department?: string;
  EMPID?: string;
  DOJ?: string;
  Basic?: number;
  HRA?: number;
  Allowance?: number;
  PF?: number;
  ESI?: number;
  OtherDeduction?: number;
  PTdeduction?: number;
  Gross?: number;
  Net?: number;
}

interface IBasicsalaryState {
  salary: ISalaryDetails | undefined;
  loading: boolean;
}

export default class Basicsalary extends React.Component<
  IBasicsalaryProps,
  IBasicsalaryState
> {
  private _sp = spfi().using(SPFx(this.props.context));

  constructor(props: IBasicsalaryProps) {
    super(props);
    this.state = {
      salary: undefined,
      loading: true,
    };
  }

  public async componentDidMount(): Promise<void> {
    try {
      const currentUser = await this._sp.web.currentUser();
      const currentUserName = currentUser.Title?.trim().toLowerCase();

      const items: Partial<ISalaryDetails>[] = await this._sp.web.lists
        .getByTitle("Employeesalary")
        .items.select(
          "Id,EmployeeName/Id,EmployeeName/Title,Designation,Department,EMPID,DOJ,Basic,HRA,Allowance,PF,ESI,OtherDeduction,PTdeduction,Gross,Net"
        )
        .expand("EmployeeName")();

      const userItem = items.find(
        (i) => i.EmployeeName?.Title?.trim().toLowerCase() === currentUserName
      );

      this.setState({
        salary: userItem,
        loading: false,
      });
    } catch (error) {
      console.error("Error fetching salary details:", error);
      this.setState({ salary: undefined, loading: false });
    }
  }

  private handleDownload = async (): Promise<void> => {
    const payslipElement = document.getElementById("payslip-content");
    if (!payslipElement) return;

    const canvas = await html2canvas(payslipElement);
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF();
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("EmployeePayslip.pdf");
  };

  public render(): React.ReactElement<IBasicsalaryProps> {
    const { salary, loading } = this.state;

    if (loading) {
      return <div>Loading your payslip...</div>;
    }

    if (!salary) {
      return <div>No salary details found for your account.</div>;
    }

    return (
      <div className={styles.wrapper}>
        <section id="payslip-content" className={styles.payslip}>
          <h2 className={styles.header}>Employee Payslip</h2>
          <div className={styles.details}>
            <p><b>Name:</b> {salary.EmployeeName?.Title ?? "-"}</p>
            <p><b>Employee ID:</b> {salary.EMPID ?? "-"}</p>
            <p><b>Designation:</b> {salary.Designation ?? "-"}</p>
            <p><b>Department:</b> {salary.Department ?? "-"}</p>
            <p>
              <b>Date of Joined:</b>{" "}
              {salary.DOJ
                ? new Date(salary.DOJ).toLocaleDateString()
                : "-"}
            </p>
          </div>

          <h3>Earnings</h3>
          <table className={styles.table}>
            <tbody>
              <tr><td>Basic</td><td>{salary.Basic ?? 0}</td></tr>
              <tr><td>HRA</td><td>{salary.HRA ?? 0}</td></tr>
              <tr><td>Allowance</td><td>{salary.Allowance ?? 0}</td></tr>
              <tr><td><b>Gross Salary</b></td><td><b>{salary.Gross ?? 0}</b></td></tr>
            </tbody>
          </table>

          <h3>Deductions</h3>
          <table className={styles.table}>
            <tbody>
              <tr><td>PF</td><td>{salary.PF ?? 0}</td></tr>
              <tr><td>ESI</td><td>{salary.ESI ?? 0}</td></tr>
              <tr><td>Other Deduction</td><td>{salary.OtherDeduction ?? 0}</td></tr>
              <tr><td>PT Deduction</td><td>{salary.PTdeduction ?? 0}</td></tr>
            </tbody>
          </table>

          <h2 className={styles.netPay}>Net Pay: ₹ {salary.Net ?? 0}</h2>
        </section>

        <button onClick={this.handleDownload} className={styles.downloadBtn}>
          Download PDF
        </button>
      </div>
    );
  }
}
