// import * as React from 'react';
// import styles from './Salary.module.scss';
// import type { ISalaryProps } from './ISalaryProps';


// export default class Salary extends React.Component<ISalaryProps> {
//   public render(): React.ReactElement<ISalaryProps> {
//     const {
//     } = this.props;

//     return (
//       <section >
        
//       </section>
//     );
//   }
// }



import * as React from "react";
import { useEffect, useState } from "react";
import styles from "./Salary.module.scss";
import { ISalaryProps } from "./ISalaryProps";
import { spfi, SPFx } from "@pnp/sp";
import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";
import "@pnp/sp/site-users/web";

const Salary: React.FC<ISalaryProps> = (props) => {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [selectedMonth, setSelectedMonth] = useState<string>("January");
  const [selectedYear, setSelectedYear] = useState<string>(
    new Date().getFullYear().toString()
  );
  const [payslipFile, setPayslipFile] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const sp = spfi().using(SPFx(props.context));

  // Load current user
  useEffect(() => {
    const loadUser = async () => {
      try {
        const user = await sp.web.currentUser();
        setCurrentUser(user);
      } catch (err) {
        console.error("Error loading user:", err);
        setErrorMessage("Failed to load current user.");
      }
    };
    loadUser();
  }, []);

  // Fetch payslip
  const fetchPayslip = async () => {
    try {
      setErrorMessage("");
      setPayslipFile(null);

      if (!currentUser) return;

      const items = await sp.web.lists
        .getByTitle("EmployeePayslips1")
        .items.select(
          "Id,Title,Employename/Id,Employename/Title,Month,Year0,PayslipFile"
        )
        .expand("Employename")
        .filter(
          `Employename/Id eq ${currentUser.Id} and Month eq '${selectedMonth}' and Year0 eq '${selectedYear}'`
        )();

      if (items.length > 0) {
        const fileUrl = items[0].PayslipFile?.Url || null;
        setPayslipFile(fileUrl);
      } else {
        setErrorMessage("No payslip available for selected Month & Year.");
      }
    } catch (err) {
      console.error("Error fetching payslip:", err);
      setErrorMessage("Error fetching payslip. Please check column names.");
    }
  };

  return (
    <section className={styles.salary}>
      <h2 className={styles.header}>Employee Payslip</h2>

      <div className={styles.formRow}>
        <label>Employee:</label>
        <span>{currentUser ? currentUser.Title : "Loading..."}</span>
      </div>

      <div className={styles.formRow}>
        <label>Month:</label>
        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
        >
          {[
            "January",
            "February",
            "March",
            "April",
            "May",
            "June",
            "July",
            "August",
            "September",
            "October",
            "November",
            "December",
          ].map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.formRow}>
        <label>Year:</label>
        <input
          type="text"
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
        />
      </div>

      <div className={styles.actions}>
        <button onClick={fetchPayslip} className={styles.fetchButton}>
          Fetch Payslip
        </button>
      </div>

      {errorMessage && <p className={styles.error}>{errorMessage}</p>}

      <div className={styles.actions}>
        {payslipFile ? (
          <a href={payslipFile} download className={styles.downloadButton}>
            Download Payslip
          </a>
        ) : (
          <button className={styles.downloadButton} disabled>
            Download Payslip
          </button>
        )}
      </div>
    </section>
  );
};

export default Salary;
