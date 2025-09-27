import * as React from 'react';
import styles from './Udetails.module.scss';
import type { IUdetailsProps } from './IUdetailsProps';
import { MSGraphClientV3 } from '@microsoft/sp-http';

export interface IUserProfile {
  displayName: string;
  mail: string;
  jobTitle: string;
  mobilePhone: string;
  officeLocation: string;
  userPrincipalName: string;
}

export interface IUdetailsState {
  profile: IUserProfile | null;
  loading: boolean;
}

export default class Udetails extends React.Component<IUdetailsProps, IUdetailsState> {
  constructor(props: IUdetailsProps) {
    super(props);
    this.state = {
      profile: null,
      loading: true
    };
  }

  public componentDidMount(): void {
    this.props.context.msGraphClientFactory
      .getClient('3')
      .then((client: MSGraphClientV3) => {
        client.api('/me')
          .get()
          .then((response: IUserProfile) => {
            this.setState({ profile: response, loading: false });
          })
          .catch(error => {
            console.error("Graph API error:", error);
            this.setState({ loading: false });
          });
      });
  }

  public render(): React.ReactElement<IUdetailsProps> {
    const { profile, loading } = this.state;

    if (loading) {
      return <div className={styles.udetails}>Loading user profile...</div>;
    }

    if (!profile) {
      return <div className={styles.udetails}>Failed to load user profile.</div>;
    }

    return (
      <section className={styles.udetails}>
        <h2>User Profile</h2>
        <p><strong>Name:</strong> {profile.displayName}</p>
        <p><strong>Email:</strong> {profile.mail || profile.userPrincipalName}</p>
        <p><strong>Job Title:</strong> {profile.jobTitle}</p>
        <p><strong>Phone:</strong> {profile.mobilePhone || 'N/A'}</p>
        <p><strong>Office:</strong> {profile.officeLocation}</p>
      </section>
    );
  }
}
