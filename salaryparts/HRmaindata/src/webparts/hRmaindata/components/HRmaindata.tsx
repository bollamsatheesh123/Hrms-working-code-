import * as React from 'react';
import styles from './HRmaindata.module.scss';
import { IHRmaindataProps } from './IHRmaindataProps';
import { sp } from "@pnp/sp/presets/all";

export interface IHRmaindataState {
  isHR: boolean;
  items: any[];
  loading: boolean;
}

export default class HRmaindata extends React.Component<IHRmaindataProps, IHRmaindataState> {
  constructor(props: IHRmaindataProps) {
    super(props);
    this.state = {
      isHR: false,
      items: [],
      loading: true
    };

    // ✅ Correct PnPJS setup
    sp.setup({ spfxContext: this.props.context });
  }

  componentDidMount() {
    this.checkCurrentUser();
  }

  private async checkCurrentUser() {
    try {
      const profile = await sp.profiles.myProperties.get();
      const jobTitle = profile.UserProfileProperties.find((p: { Key: string; }) => p.Key === "Title")?.Value;
      const isHR = jobTitle?.toLowerCase().includes("hr") ?? false;
      this.setState({ isHR });
      if (isHR) this.loadEmpSalary();
    } catch (error) {
      console.error(error);
    }
  }

  private async loadEmpSalary() {
    try {
      const items = await sp.web.lists.getByTitle("EMPbasicsalary").items.get();
      this.setState({ items, loading: false });
    } catch (error) {
      console.error(error);
    }
  }

  private handleChange = (e: React.ChangeEvent<HTMLInputElement>, item: any, field: string) => {
    const newItems = [...this.state.items];
    const index = newItems.findIndex(i => i.Id === item.Id);
    newItems[index][field] = e.target.value;
    this.setState({ items: newItems });
  }

  private updateItem = async (item: any) => {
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
      alert("Record updated successfully!");
    } catch (error) {
      console.error(error);
      alert("Error updating record!");
    }
  }

  private deleteItem = async (item: any) => {
    try {
      await sp.web.lists.getByTitle("EMPbasicsalary").items.getById(item.Id).delete();
      this.setState({ items: this.state.items.filter(i => i.Id !== item.Id) });
    } catch (error) {
      console.error(error);
      alert("Error deleting record!");
    }
  }

  public render(): React.ReactElement<IHRmaindataProps> {
    const { isHR, items, loading } = this.state;
    if (!isHR) return <div>You do not have permission to view this data.</div>;
    if (loading) return <div>Loading...</div>;

    return (
      <section className={styles.hrmaindata}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>EmpName</th>
              <th>EMPID</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Bank</th>
              <th>PAN</th>
              <th>Date of Joining</th>
              <th>Month</th>
              <th>Year</th>
              <th>Gross</th>
              <th>PayableDays</th>
              <th>Leaves</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item.Id}>
                <td>{item.EmpName?.Title}</td>
                <td><input value={item.EMPID} onChange={e => this.handleChange(e, item, "EMPID")} /></td>
                <td><input value={item.Department} onChange={e => this.handleChange(e, item, "Department")} /></td>
                <td><input value={item.Designation} onChange={e => this.handleChange(e, item, "Designation")} /></td>
                <td><input value={item.Bank} onChange={e => this.handleChange(e, item, "Bank")} /></td>
                <td><input value={item.PAN} onChange={e => this.handleChange(e, item, "PAN")} /></td>
                <td><input type="date" value={item.DateofJoining} onChange={e => this.handleChange(e, item, "DateofJoining")} /></td>
                <td><input value={item.Month} onChange={e => this.handleChange(e, item, "Month")} /></td>
                <td><input type="number" value={item.Year} onChange={e => this.handleChange(e, item, "Year")} /></td>
                <td><input type="number" value={item.Gross} onChange={e => this.handleChange(e, item, "Gross")} /></td>
                <td><input type="number" value={item.PayableDays} onChange={e => this.handleChange(e, item, "PayableDays")} /></td>
                <td><input type="number" value={item.Leaves} onChange={e => this.handleChange(e, item, "Leaves")} /></td>
                <td>
                  <button onClick={() => this.updateItem(item)}>Update</button>
                  <button onClick={() => this.deleteItem(item)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    );
  }
}
