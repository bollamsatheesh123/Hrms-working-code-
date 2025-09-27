import * as React from "react";
import { sp } from "@pnp/sp/presets/all";
import { WebPartContext } from "@microsoft/sp-webpart-base";

interface IEmployeeLeavesProps {
  context: WebPartContext;
}

interface IEmployeeLeaveItem {
  Id: number;
  EmployeName: string;
  CasualLeaves: number;
  SickLeaves: number;
  EarnedLeaves: number;
  MaternityLeaves: number;
  PaternityLeaves: number;
  ConsumedLeaves: number;
  RemainingLeaves: number;
  Email: string;
}

interface IEmployeeLeavesState {
  leavesData: IEmployeeLeaveItem[];
  loading: boolean;
  error?: string;
}

export default class EmployeeLeaves extends React.Component<IEmployeeLeavesProps, IEmployeeLeavesState> {
  constructor(props: IEmployeeLeavesProps) {
    super(props);
    this.state = {
      leavesData: [],
      loading: true,
      error: undefined
    };
  }

  public componentDidMount(): void {
    this.loadLeavesData();
  }

  private async loadLeavesData(): Promise<void> {
    try {
      const currentUserEmail = this.props.context.pageContext.user.email;

      const items: IEmployeeLeaveItem[] = await sp.web.lists.getByTitle("EmployeeLeaves").items
        .select(
          "Id",
          "EmployeName",
          "CasualLeaves",
          "SickLeaves",
          "EarnedLeaves",
          "MaternityLeaves",
          "PaternityLeaves",
          "ConsumedLeaves",
          "RemainingLeaves",
          "Email"
        )
        .filter(`Email eq '${currentUserEmail}'`)
        .get();

      this.setState({ leavesData: items, loading: false });
    } catch (error) {
      this.setState({ error: "Failed to load leave data", loading: false });
      console.error(error);
    }
  }

  public render(): React.ReactElement<IEmployeeLeavesProps> {
    const { leavesData, loading, error } = this.state;

    if (loading) {
      return <div>Loading leave data...</div>;
    }

    if (error) {
      return <div style={{ color: "red" }}>{error}</div>;
    }

    if (leavesData.length === 0) {
      return <div>No leave data found for your account.</div>;
    }

    return (
      <table border={1} cellPadding={6} style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>Employee Name</th>
            <th>Casual Leaves</th>
            <th>Sick Leaves</th>
            <th>Earned Leaves</th>
            <th>Maternity Leaves</th>
            <th>Paternity Leaves</th>
            <th>Consumed Leaves</th>
            <th>Remaining Leaves</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {leavesData.map(item => (
            <tr key={item.Id}>
              <td>{item.EmployeName}</td>
              <td>{item.CasualLeaves}</td>
              <td>{item.SickLeaves}</td>
              <td>{item.EarnedLeaves}</td>
              <td>{item.MaternityLeaves}</td>
              <td>{item.PaternityLeaves}</td>
              <td>{item.ConsumedLeaves}</td>
              <td>{item.RemainingLeaves}</td>
              <td>{item.Email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
}
