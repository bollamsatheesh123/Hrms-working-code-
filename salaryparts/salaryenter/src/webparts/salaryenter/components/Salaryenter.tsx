import * as React from 'react';
import styles from './Salaryenter.module.scss';
import type { ISalaryenterProps } from './ISalaryenterProps';
import { sp } from "@pnp/sp/presets/all";
import "@pnp/sp/webs";
import "@pnp/sp/site-users/web";
import "@pnp/sp/lists";
import "@pnp/sp/items";
import "@pnp/sp/profiles";

interface IState {
  isHR: boolean;
  userName: string;
  showForm: boolean;
  formData: any;
  employeeList: { Id: number; Title: string }[];
}

export default class Salaryenter extends React.Component<ISalaryenterProps, IState> {
  constructor(props: ISalaryenterProps) {
    super(props);
    this.state = {
      isHR: false,
      userName: "",
      showForm: false,
      formData: {},
      employeeList: []
    };
  }

  public async componentDidMount() {
    // Cast context to 'any' to bypass ISPFXContext typing issues
    sp.setup({ spfxContext: this.props.context as any });

    try {
      // Get current user
      const user = await sp.web.currentUser.get();
      const profile = await sp.profiles.myProperties.get();
      const jobTitle =
        profile.UserProfileProperties.find((p: any) => p.Key === "SPS-JobTitle")?.Value || "";

      // Get all site users for Employee dropdown
      const users = await sp.web.siteUsers.get();
      const employeeList = users.map(u => ({ Id: u.Id, Title: u.Title }));

      this.setState({
        isHR: jobTitle === "HR",
        userName: user.Title,
        employeeList
      });
    } catch (err) {
      console.error("Error fetching user/job title:", err);
    }
  }

  private handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    this.setState(prev => ({
      formData: { ...prev.formData, [name]: value }
    }));
  };

  private handleEmployeeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const empId = Number(e.target.value);
    this.setState(prev => ({
      formData: { ...prev.formData, EmpNameId: empId }
    }));
  };

  private async handleSubmit() {
    try {
      if (!this.state.formData.EmpNameId) {
        alert("Please select an Employee!");
        return;
      }

      const payload = {
        Title: this.state.formData.Title || "Salary Record",
        EmpNameId: this.state.formData.EmpNameId,
        Designation: this.state.formData.Designation,
        Department: this.state.formData.Department,
        EMPID: this.state.formData.EMPID,
        DOJ: this.state.formData.DOJ,
        Basic: this.state.formData.Basic,
        HRA: this.state.formData.HRA,
        Allowance: this.state.formData.Allowance,
        OtherAllowance1: this.state.formData.OtherAllowance1,
        PF: this.state.formData.PF,
        ESI: this.state.formData.ESI,
        OtherDeduction: this.state.formData.OtherDeduction,
        PTdeduction: this.state.formData.PTdeduction,
        Gross: this.state.formData.Gross,
        Net: this.state.formData.Net
      };

      await sp.web.lists.getByTitle("Salary Monthly").items.add(payload);

      alert("✅ Salary details saved successfully!");
      this.setState({ showForm: false, formData: {} });
    } catch (err) {
      console.error("Error saving data:", err);
      alert("❌ Error saving data, check console for details.");
    }
  }

  public render(): React.ReactElement<ISalaryenterProps> {
    const { isHR, userName, showForm, employeeList } = this.state;

    return (
      <section className={styles.salaryenter}>
        {isHR ? (
          <>
            {!showForm ? (
              <div className={styles.scrollText}>
                Hello HR,&nbsp;
                <span
                  className={styles.link}
                  onClick={() => this.setState({ showForm: true })}
                >
                  click here to enter employee salary data
                </span>
              </div>
            ) : (
              <div className={styles.formContainer}>
                <h2 className={styles.formTitle}>Enter Employee Salary Details</h2>

                <label>Employee Name</label>
                <select name="EmpNameId" onChange={this.handleEmployeeChange} defaultValue="">
                  <option value="">Select Employee</option>
                  {employeeList.map(emp => (
                    <option key={emp.Id} value={emp.Id}>{emp.Title}</option>
                  ))}
                </select>

                <label>Designation</label>
                <select name="Designation" onChange={this.handleChange}>
                  <option value="">Select Designation</option>
                  <option>TechnicalTrainee</option>
                  <option>Developer</option>
                  <option>SeniorDeveloper</option>
                  <option>HR</option>
                  <option>SALES</option>
                  <option>HRadmin</option>
                  <option>MANAGER</option>
                  <option>TechLead</option>
                </select>

                <label>Department</label>
                <select name="Department" onChange={this.handleChange}>
                  <option value="">Select Department</option>
                  <option>IT</option>
                  <option>HR</option>
                  <option>SALES</option>
                </select>

                <label>Employee ID</label>
                <input name="EMPID" onChange={this.handleChange} />

                <label>Date of Joining</label>
                <input type="date" name="DOJ" onChange={this.handleChange} />

                <label>Basic</label>
                <input type="number" name="Basic" onChange={this.handleChange} />

                <label>HRA</label>
                <input type="number" name="HRA" onChange={this.handleChange} />

                <label>Allowance</label>
                <input type="number" name="Allowance" onChange={this.handleChange} />

                <label>Other Allowance</label>
                <input name="OtherAllowance1" onChange={this.handleChange} />

                <label>PF</label>
                <input type="number" name="PF" onChange={this.handleChange} />

                <label>ESI</label>
                <input type="number" name="ESI" onChange={this.handleChange} />

                <label>Other Deduction</label>
                <input type="number" name="OtherDeduction" onChange={this.handleChange} />

                <label>PT Deduction</label>
                <input type="number" name="PTdeduction" onChange={this.handleChange} />

                <label>Gross</label>
                <input type="number" name="Gross" onChange={this.handleChange} />

                <label>Net</label>
                <input type="number" name="Net" onChange={this.handleChange} />

                <button className={styles.submitBtn} onClick={() => this.handleSubmit()}>
                  Submit
                </button>
              </div>
            )}
          </>
        ) : (
          <div className={styles.scrollText}>
            Hello {userName}, welcome!
          </div>
        )}
      </section>
    );
  }
}
