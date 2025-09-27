import * as React from 'react';
import { sp } from '@pnp/sp/presets/all';
import { ILeavesdataProps } from './ILeavesdataProps';

export interface ILeavesdataState {
  leavesData: any | null;
  loading: boolean;
  error?: string;
  searchEmail: string;
}

export default class Leavesdata extends React.Component<ILeavesdataProps, ILeavesdataState> {
  constructor(props: ILeavesdataProps) {
    super(props);
    this.state = {
      leavesData: null,
      loading: false,
      error: undefined,
      searchEmail: ''  // controlled input value
    };
  }

  private _onInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ searchEmail: event.target.value });
  };

  private _onSearchClick = async () => {
    const email = this.state.searchEmail.trim();
    if (!email) {
      this.setState({ error: "Please enter a user email to search.", leavesData: null });
      return;
    }
    this.setState({ loading: true, error: undefined, leavesData: null });

    try {
      const items = await sp.web.lists.getByTitle("MainLeaves").items
        .filter(`Email/EMail eq '${email}'`)
        .expand("Email")
        .select(
          "Title",
          "EmployeName",
          "CasualLeaves",
          "SickLeaves",
          "EarnedLeaves",
          "MaternityLeaves",
          "PaternityLeaves",
          "ConsumedLeaves",
          "RemainingLeaves",
          "Email/EMail"
        )
        .get();

      if (items.length === 0) {
        this.setState({ error: "No leave data found for this email.", loading: false, leavesData: null });
      } else {
        this.setState({ leavesData: items[0], loading: false });
      }
    } catch (error: any) {
      this.setState({ error: `Error loading leave data: ${error.message || error}`, loading: false });
    }
  };

  public render(): React.ReactElement<ILeavesdataProps> {
    const { leavesData, loading, error, searchEmail } = this.state;

    return (
      <section>
        <h3>Search Leave Details by User Email</h3>
        <input
          type="email"
          placeholder="Enter user email"
          value={searchEmail}
          onChange={this._onInputChange}
          style={{ padding: '8px', width: '250px' }}
        />
        <button onClick={this._onSearchClick} style={{ marginLeft: '8px', padding: '8px 12px' }}>
          Search
        </button>

        {loading && <p>Loading leave data...</p>}

        {error && <p style={{ color: 'red' }}>{error}</p>}

        {leavesData && (
          <div style={{ marginTop: 20 }}>
            <h4>Leave Details for {leavesData.EmployeName}</h4>
            <table style={{ borderCollapse: 'collapse', width: '100%' }} cellPadding={8}>
              <tbody>
                <tr><td><b>Casual Leaves</b></td><td>{leavesData.CasualLeaves}</td></tr>
                <tr><td><b>Sick Leaves</b></td><td>{leavesData.SickLeaves}</td></tr>
                <tr><td><b>Earned Leaves</b></td><td>{leavesData.EarnedLeaves}</td></tr>
                <tr><td><b>Maternity Leaves</b></td><td>{leavesData.MaternityLeaves}</td></tr>
                <tr><td><b>Paternity Leaves</b></td><td>{leavesData.PaternityLeaves}</td></tr>
                <tr><td><b>Consumed Leaves</b></td><td>{leavesData.ConsumedLeaves}</td></tr>
                <tr><td><b>Remaining Leaves</b></td><td>{leavesData.RemainingLeaves}</td></tr>
                <tr><td><b>Email</b></td><td>{leavesData.Email?.EMail ?? '-'}</td></tr>
              </tbody>
            </table>
          </div>
        )}
      </section>
    );
  }
}
