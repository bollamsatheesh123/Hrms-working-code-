import * as React from 'react';
import styles from './Salarycreate.module.scss';
import type { ISalarycreateProps } from './ISalarycreateProps';
import { sp } from '@pnp/sp/presets/all';

interface ISalaryFormState {
  jobTitle: string;
  isHR: boolean;
  showForm: boolean;
  formData: any;
}

export default class Salarycreate extends React.Component<ISalarycreateProps, ISalaryFormState> {
  constructor(props: ISalarycreateProps) {
    super(props);
    this.state = {
      jobTitle: '',
      isHR: false,
      showForm: false,
      formData: {}
    };
  }

  public async componentDidMount(): Promise<void> {
    sp.setup({ spfxContext: this.props.context });

    try {
      const profile = await sp.profiles.myProperties.get();
      const jobTitleRaw = profile.UserProfileProperties.find((p: { Key: string; }) => p.Key === 'JobTitle')?.Value || '';
      const jobTitle = jobTitleRaw.trim();
      const isHR = jobTitle === 'HR';

      console.log("Fetched JobTitle:", jobTitle || '[Empty]');

      this.setState({ jobTitle, isHR });
    } catch (error) {
      console.error("Error fetching user profile:", error);
    }
  }

  private handleChange = (field: string, value: any): void => {
    const updatedForm = { ...this.state.formData, [field]: value };

    const basic = parseFloat(updatedForm.Basic) || 0;
    const hra = parseFloat(updatedForm.HRA) || 0;
    const allowance = parseFloat(updatedForm.Allowance) || 0;
    const pf = parseFloat(updatedForm.PF) || 0;
    const esi = parseFloat(updatedForm.ESI) || 0;
    const otherDeduction = parseFloat(updatedForm.OtherDeduction) || 0;
    const ptDeduction = parseFloat(updatedForm.PTdeduction) || 0;

    updatedForm.Gross = basic + hra + allowance;
    updatedForm.Net = updatedForm.Gross - (pf + esi + otherDeduction + ptDeduction);

    this.setState({ formData: updatedForm });
  };

  private handleSubmit = async (): Promise<void> => {
    const { formData } = this.state;

    if (!formData.EmployeeName || !formData.EMPID || !formData.Designation || !formData.Department) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      await sp.web.lists.getByTitle("Salary monthly").items.add(formData);
      alert("Salary data submitted successfully!");
      this.setState({ showForm: false, formData: {} });
    } catch (error) {
      console.error("Error submitting data:", error);
      alert("Submission failed. Please try again.");
    }
  };

  private toggleForm = (): void => {
    this.setState({ showForm: true });
  };

  public render(): React.ReactElement<ISalarycreateProps> {
    const { isHR, showForm } = this.state;

    return (
      <section className={styles.salaryContainer}>
        <div className={styles.marquee} onClick={isHR ? this.toggleForm : undefined}>
          {isHR
            ? 'Hello HR 👋 — Click here to enter salary details'
            : 'Hello current user 👋'}
        </div>

        {isHR && showForm && (
          <div className={styles.form}>
            <input type="text" placeholder="Employee Name" onChange={e => this.handleChange('EmployeeName', e.target.value)} />
            <select onChange={e => this.handleChange('Designation', e.target.value)}>
              <option value="">Select Designation</option>
              {['TechnicalTrainee','Developer','seniorDeveloper','HR','SALES','HRadmin','MANAGER','TechLead'].map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
            <select onChange={e => this.handleChange('Department', e.target.value)}>
              <option value="">Select Department</option>
              {['IT','HR','SALES'].map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
            <input type="text" placeholder="EMPID" onChange={e => this.handleChange('EMPID', e.target.value)} />
            <input type="date" onChange={e => this.handleChange('DOJ', e.target.value)} />
            <input type="number" placeholder="Basic" onChange={e => this.handleChange('Basic', e.target.value)} />
            <input type="number" placeholder="HRA" onChange={e => this.handleChange('HRA', e.target.value)} />
            <input type="number" placeholder="Allowance" onChange={e => this.handleChange('Allowance', e.target.value)} />
            <input type="text" placeholder="OtherAllowance1" onChange={e => this.handleChange('OtherAllowance1', e.target.value)} />
            <input type="number" placeholder="PF" onChange={e => this.handleChange('PF', e.target.value)} />
            <input type="number" placeholder="ESI" onChange={e => this.handleChange('ESI', e.target.value)} />
            <input type="number" placeholder="OtherDeduction" onChange={e => this.handleChange('OtherDeduction', e.target.value)} />
            <input type="number" placeholder="PTdeduction" onChange={e => this.handleChange('PTdeduction', e.target.value)} />
            <input type="number" value={this.state.formData.Gross || ''} placeholder="Gross" readOnly />
            <input type="number" value={this.state.formData.Net || ''} placeholder="Net" readOnly />
            <button type="button" onClick={this.handleSubmit}>Submit</button>
          </div>
        )}
      </section>
    );
  }
}
