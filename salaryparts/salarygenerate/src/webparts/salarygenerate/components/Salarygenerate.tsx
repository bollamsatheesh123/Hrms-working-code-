// import * as React from 'react';
// import styles from './Salarygenerate.module.scss';
// import type { ISalarygenerateProps } from './ISalarygenerateProps';
// import { sp } from '@pnp/sp/presets/all';

// export interface ISalarygenerateState {
//   isHR: boolean;
//   userName: string;
//   showForm: boolean;
//   year: number;
//   month: string;
//   department: string;
// }

// export default class Salarygenerate extends React.Component<ISalarygenerateProps, ISalarygenerateState> {

//   constructor(props: ISalarygenerateProps) {
//     super(props);
//     this.state = {
//       isHR: false,
//       userName: '',
//       showForm: false,
//       year: new Date().getFullYear(),
//       month: '',
//       department: ''
//     };
//   }

//   public async componentDidMount(): Promise<void> {
//     try {
//       // ✅ Get current user
//       const user = await sp.web.currentUser.get();
//       this.setState({ userName: user.Title });

//       // ✅ Get job title from user profile
//       const profile = await sp.profiles.myProperties.get();
//       const jobTitle = profile.UserProfileProperties.find(
//         (p: any) => p.Key === 'SPS-JobTitle'
//       )?.Value;

//       if (jobTitle && jobTitle.toLowerCase().includes('hr')) {
//         this.setState({ isHR: true });
//       }
//     } catch (err) {
//       console.error('Error fetching user/jobtitle:', err);
//     }
//   }

//   private handleGenerate = async (): Promise<void> => {
//     const { year, month, department } = this.state;

//     if (!year || !month || !department) {
//       alert("Please select Year, Month and Department.");
//       return;
//     }

//     try {
//       // 🔍 Step 1: Check if payslips already exist for same Year + Month + Department
//       const existing = await sp.web.lists
//         .getByTitle("Employeemonthlysalary")
//         .items.filter(
//           `Department eq '${department}' and Year eq ${year} and Month eq '${month}'`
//         )
//         .top(1) // we only need to know if one exists
//         .get();

//       if (existing.length > 0) {
//         alert(`Payslips are already generated for ${month} ${year} in ${department} department.`);
//         return;
//       }

//       // 🔍 Step 2: Fetch employees from EMPbasicsalary
//       const employees = await sp.web.lists
//         .getByTitle("EMPbasicsalary")
//         .items.filter(
//           `Department eq '${department}' and Year eq ${year} and Month eq '${month}'`
//         )
//         .select("Id,EmpName/Id,EmpName/Title,Designation,DateofJoining,Bank,PAN,Department,Year,EMPID,Month,Gross,PayableDays,Leaves")
//         .expand("EmpName")
//         .get();

//       if (!employees.length) {
//         alert("No employees found for the selected filters.");
//         return;
//       }

//       // 🔍 Step 3: Insert into Employeemonthlysalary
//       for (const emp of employees) {
//         await sp.web.lists.getByTitle("Employeemonthlysalary").items.add({
//           EmpName: emp.EmpName?.Title,   // single line text now
//           Department: emp.Department,
//           Year: emp.Year,
//           EMPID: emp.EMPID,
//           Month: emp.Month,
//           Designation:emp.Designation,
//           DateofJoining:emp.DateofJoining,
//           PAN:emp.PAN,
//           Bank:emp.Bank,
//           Gross: emp.Gross,
//           PayableDays: emp.PayableDays,
//           Leaves: emp.Leaves,
//         });
//       }

//       alert("✅ Payslips generated successfully!");
//     } catch (error) {
//       console.error("Error generating payslips:", error);
//       alert("❌ Error generating payslips. Check console for details.");
//     }
//   };

//   public render(): React.ReactElement<ISalarygenerateProps> {
//     const { isHR, userName, showForm, year, month, department } = this.state;

//     return (
//       <section className={styles.salarygenerate}>
//         {isHR ? (
//           <>
//             {!showForm ? (
//               <div
//                 className={styles.scrollMessage}
//                 onClick={() => this.setState({ showForm: true })}
//               >
//                 Hello HR, generate payslips
//               </div>
//             ) : (
//               <div className={styles.salaryForm}>
//                 <h3>Generate Monthly Salary</h3>

//                 <label>
//                   Year:
//                   <input
//                     type="number"
//                     value={year}
//                     onChange={(e) => this.setState({ year: Number(e.target.value) })}
//                   />
//                 </label>

//                 <label>
//                   Month:
//                   <select
//                     value={month}
//                     onChange={(e) => this.setState({ month: e.target.value })}
//                   >
//                     <option value="">--Select Month--</option>
//                     {[
//                       'January', 'February', 'March', 'April', 'May', 'June',
//                       'July', 'August', 'September', 'October', 'November', 'December',
//                     ].map((m) => (
//                       <option key={m} value={m}>{m}</option>
//                     ))}
//                   </select>
//                 </label>

//                 <label>
//                   Department:
//                   <select
//                     value={department}
//                     onChange={(e) => this.setState({ department: e.target.value })}
//                   >
//                     <option value="">--Select Department--</option>
//                     <option value="IT">IT</option>
//                     <option value="HR">HR</option>
//                     <option value="SALES">SALES</option>
//                   </select>
//                 </label>

//                 <button onClick={this.handleGenerate}>Generate</button>
//               </div>
//             )}
//           </>
//         ) : (
//           <h3>Hello {userName} you received payslips successfully</h3>
//         )}
//       </section>
//     );
//   }
// }


import * as React from 'react';
import styles from './Salarygenerate.module.scss';
import type { ISalarygenerateProps } from './ISalarygenerateProps';
import { sp } from '@pnp/sp/presets/all';

export interface ISalarygenerateState {
  isHR: boolean;
  userName: string;
  showForm: boolean;
  year: number;
  month: string;
  department: string;
}

export default class Salarygenerate extends React.Component<ISalarygenerateProps, ISalarygenerateState> {
  constructor(props: ISalarygenerateProps) {
    super(props);
    this.state = {
      isHR: false,
      userName: '',
      showForm: false,
      year: new Date().getFullYear(),
      month: '',
      department: ''
    };
  }

  public async componentDidMount(): Promise<void> {
    try {
      const user = await sp.web.currentUser.get();
      this.setState({ userName: user.Title });

      const profile = await sp.profiles.myProperties.get();
      const jobTitle = profile.UserProfileProperties.find(
        (p: any) => p.Key === 'SPS-JobTitle'
      )?.Value;

      if (jobTitle && jobTitle.toLowerCase().includes('hr')) {
        this.setState({ isHR: true });
      }
    } catch (err) {
      console.error('Error fetching user/jobtitle:', err);
    }
  }

  private handleGenerate = async (): Promise<void> => {
    const { year, month, department } = this.state;

    if (!year || !month || !department) {
      alert("Please select Year, Month, and Department.");
      return;
    }

    try {
      const existing = await sp.web.lists
        .getByTitle("Employeemonthlysalary")
        .items
        .select("Id")
        .filter(`Department eq '${department}' and Year eq ${year} and Month eq '${month}'`)
        .top(1)
        .get();

      if (existing.length > 0) {
        alert(`Payslips are already generated for ${month} ${year} in ${department} department.`);
        return;
      }

      const employees = await sp.web.lists
        .getByTitle("EMPbasicsalary")
        .items
        .select("Id,EmpName/Title,EMPID,Department,Designation,Bank,PAN,DateofJoining,Month,Year,Gross,PayableDays,Leaves")
        .expand("EmpName")
        .filter(`Department eq '${department}' and Year eq ${year} and Month eq '${month}'`)
        .get();

      if (!employees.length) {
        alert("No employees found for the selected filters.");
        return;
      }

      for (const emp of employees) {
        await sp.web.lists.getByTitle("Employeemonthlysalary").items.add({
          EmpName: emp.EmpName?.Title ?? "", // convert person field to text
          EMPID: emp.EMPID ?? "",
          Department: emp.Department,
          Designation: emp.Designation,
          Bank: emp.Bank,
          PAN: emp.PAN,
          DateofJoining: emp.DateofJoining,
          Month: emp.Month,
          Year: emp.Year,
          Gross: Math.round(emp.Gross),
          PayableDays: Math.round(emp.PayableDays),
          Leaves: Math.round(emp.Leaves),
        });
      }

      alert("✅ Payslips generated successfully!");
    } catch (error) {
      console.error("Error generating payslips:", error);
      alert("❌ Error generating payslips. Check console for details.");
    }
  };

  public render(): React.ReactElement<ISalarygenerateProps> {
    const { isHR, userName, showForm, year, month, department } = this.state;

    return (
      <section className={styles.salarygenerate}>
        {isHR ? (
          <>
            {!showForm ? (
              <div
                className={styles.scrollMessage}
                onClick={() => this.setState({ showForm: true })}
              >
                Hello HR, generate payslips
              </div>
            ) : (
              <div className={styles.salaryForm}>
                <h3>Generate Monthly Salary</h3>

                <label>
                  Year:
                  <input
                    type="number"
                    value={year}
                    onChange={(e) => this.setState({ year: Number(e.target.value) })}
                  />
                </label>

                <label>
                  Month:
                  <select
                    value={month}
                    onChange={(e) => this.setState({ month: e.target.value })}
                  >
                    <option value="">--Select Month--</option>
                    {[
                      'January', 'February', 'March', 'April', 'May', 'June',
                      'July', 'August', 'September', 'October', 'November', 'December',
                    ].map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </label>

                <label>
                  Department:
                  <select
                    value={department}
                    onChange={(e) => this.setState({ department: e.target.value })}
                  >
                    <option value="">--Select Department--</option>
                    <option value="IT">IT</option>
                    <option value="HR">HR</option>
                    <option value="SALES">SALES</option>
                  </select>
                </label>

                <button onClick={this.handleGenerate}>Generate</button>
              </div>
            )}
          </>
        ) : (
          <h3>Hello {userName}, you received payslips successfully</h3>
        )}
      </section>
    );
  }
}
