import * as React from 'react';
import styles from './Attendence.module.scss';
import type { IAttendenceProps } from './IAttendenceProps';
import { sp } from '@pnp/sp/presets/all';

interface IPunchRecord {
  date: string;
  empcode: string;
  empname: string;
  shift: string;
  s_intime: string;
  s_outtime: string;
  a_intime: string;
  a_outtime: string;
  workdur: string;
  ot: string;
  total_duration: string;
  lateby: string;
  earlygoingby: string;
  status: string;
  punch_records: string;
}

interface IAttendenceState {
  data: IPunchRecord[];
  loading: boolean;
  error: string | null;
}

export default class Attendence extends React.Component<IAttendenceProps, IAttendenceState> {
  constructor(props: IAttendenceProps) {
    super(props);
    this.state = {
      data: [],
      loading: true,
      error: null
    };
  }

  public async componentDidMount(): Promise<void> {
    try {
      const user = await sp.web.currentUser();
      const username = user.Title.trim().toLowerCase();

      const response = await fetch(`http://localhost:3000/api/punchdata/${encodeURIComponent(username)}`);
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`API error ${response.status}: ${errorText}`);
      }

      const punchData: IPunchRecord[] = await response.json();
      this.setState({ data: punchData, loading: false });
    } catch (err: any) {
      console.error('Error loading data:', err);
      this.setState({ error: err.message, loading: false });
    }
  }

  public render(): React.ReactElement<IAttendenceProps> {
    const { data, loading, error } = this.state;

    return (
      <section className={styles.attendence}>
        <h2 className={styles.title}>{this.props.description || 'Attendance Status'}</h2>

        {loading && <div className={styles.loading}>Loading attendance data...</div>}
        {error && <div className={styles.error}>Error: {error}</div>}

        {!loading && !error && data.length === 0 && (
          <div className={styles.noData}>No attendance records found.</div>
        )}

        {!loading && !error && data.length > 0 && (
          <table className={styles.table} aria-label="Attendance records">
            <thead>
              <tr>
                <th>Date</th>
                <th>Emp Code</th>
                <th>Emp Name</th>
                <th>Shift</th>
                <th>Scheduled In</th>
                <th>Scheduled Out</th>
                <th>Actual In</th>
                <th>Actual Out</th>
                <th>Work Duration</th>
                <th>OT</th>
                <th>Total Duration</th>
                <th>Late By</th>
                <th>Early Going By</th>
                <th>Status</th>
                <th>Punch Records</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.date ?? '—'}</td>
                  <td>{row.empcode ?? '—'}</td>
                  <td>{row.empname ?? '—'}</td>
                  <td>{row.shift ?? '—'}</td>
                  <td>{row.s_intime ?? '—'}</td>
                  <td>{row.s_outtime ?? '—'}</td>
                  <td>{row.a_intime ?? '—'}</td>
                  <td>{row.a_outtime ?? '—'}</td>
                  <td>{row.workdur ?? '—'}</td>
                  <td>{row.ot ?? '—'}</td>
                  <td>{row.total_duration ?? '—'}</td>
                  <td>{row.lateby ?? '—'}</td>
                  <td>{row.earlygoingby ?? '—'}</td>
                  <td>{row.status ?? '—'}</td>
                  <td>{row.punch_records ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    );
  }
}
