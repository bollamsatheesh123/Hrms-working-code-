import * as React from 'react';
import styles from './Hruser.module.scss';
import type { IHruserProps } from './IHruserProps';
import { getSPInstance } from './pnpjsConfig';
import "@pnp/sp/profiles";

interface IUserProfile {
  name: string;
  department: string;
}

interface IHruserState {
  userProfile: IUserProfile | null;
  error: string | null;
}

export default class Hruser extends React.Component<IHruserProps, IHruserState> {
  constructor(props: IHruserProps) {
    super(props);
    this.state = {
      userProfile: null,
      error: null
    };
  }

  public componentDidMount(): void {
    const sp = getSPInstance();

    sp.profiles.myProperties().then(props => {
      const department = props.UserProfileProperties?.find((p: { Key: string; }) => p.Key === 'Department')?.Value;
      const displayName = props.DisplayName;

      if (!department || department.trim() === '') {
        this.setState({ error: '❌ Department information not found. Please contact admin.' });
        return;
      }

      this.setState({ userProfile: { name: displayName, department }, error: null });
    }).catch(err => {
      this.setState({ error: '⚠️ Error fetching user profile: ' + err.message });
    });
  }

  public render(): React.ReactElement<IHruserProps> {
    const { userProfile, error } = this.state;

    if (error) {
      return <div className={styles.error}>{error}</div>;
    }

    if (!userProfile) {
      return <div className={styles.loading}>Loading user details...</div>;
    }

    return (
      <section className={styles.container}>
        {userProfile.department === 'HR' ? (
          <div className={styles.scrollBox}>
            <a
              href="/sites/hrportal/Lists/EmployeeSalaries"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              👉 View Employee Salaries
            </a>
          </div>
        ) : (
          <div className={styles.welcome}>
            👋 Welcome, <strong>{userProfile.name}</strong>!<br />
            Department: <strong>{userProfile.department}</strong>
          </div>
        )}
      </section>
    );
  }
}
