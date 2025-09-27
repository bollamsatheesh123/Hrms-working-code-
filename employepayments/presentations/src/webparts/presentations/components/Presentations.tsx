

import * as React from 'react';
import styles from './Presentations.module.scss';
import type { IPresentationsProps } from './IPresentationsProps';
import { MSGraphClientV3 } from '@microsoft/sp-http';

interface IUserProfile {
  displayName?: string;
  jobTitle?: string;
  department?: string;
  officeLocation?: string;
  businessPhones?: string[];
  mobilePhone?: string;
  streetAddress?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
}

interface IPresentationsState {
  userProfile: IUserProfile;
}

export default class Presentations extends React.Component<IPresentationsProps, IPresentationsState> {
  constructor(props: IPresentationsProps) {
    super(props);
    this.state = {
      userProfile: {}
    };
  }

  public componentDidMount(): void {
    this.props.context.msGraphClientFactory
      .getClient('3')
      .then((client: MSGraphClientV3): void => {
        client
          .api('/me?$select=displayName,jobTitle,department,officeLocation,businessPhones,mobilePhone,streetAddress,city,state,postalCode,country')
          .get((error, response: IUserProfile) => {
            if (!error) {
              this.setState({ userProfile: response });
            }
          });
      });
  }

  public render(): React.ReactElement<IPresentationsProps> {
    const { userProfile } = this.state;

    return (
      <section className={styles.presentations}>
        <h2>{userProfile.displayName} Profile Details</h2>
        <table className={styles.profileTable}>
          <tbody>
            <tr><th>Display Name</th><td>{userProfile.displayName || 'Not available'}</td></tr>
            <tr><th>Job Title</th><td>{userProfile.jobTitle || 'Not available'}</td></tr>
            <tr><th>Department</th><td>{userProfile.department || 'Not available'}</td></tr>
            <tr><th>Office</th><td>{userProfile.officeLocation || 'Not available'}</td></tr>
            <tr><th>Office Phone</th><td>{userProfile.businessPhones?.[0] || 'Not available'}</td></tr>
            <tr><th>Mobile Phone</th><td>{userProfile.mobilePhone || 'Not available'}</td></tr>
            <tr><th>Street Address</th><td>{userProfile.streetAddress || 'Not available'}</td></tr>
            <tr><th>City</th><td>{userProfile.city || 'Not available'}</td></tr>
            <tr><th>State/Province</th><td>{userProfile.state || 'Not available'}</td></tr>
            <tr><th>Postal Code</th><td>{userProfile.postalCode || 'Not available'}</td></tr>
            <tr><th>Country/Region</th><td>{userProfile.country || 'Not available'}</td></tr>
          </tbody>
        </table>
      </section>
    );
  }
}
