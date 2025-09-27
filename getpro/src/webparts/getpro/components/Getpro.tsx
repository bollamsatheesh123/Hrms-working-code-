
import * as React from 'react';
import styles from './Getpro.module.scss';
import type { IGetproProps } from './IGetproProps';
import { MSGraphClientV3 } from '@microsoft/sp-http';

interface IUserProfile {
  displayName: string;
  mail: string;
  jobTitle: string;
  mobilePhone: string;
  officeLocation: string;
  userPrincipalName: string;
}

interface IGetproState {
  userProfile: IUserProfile | null;
}

export default class Getpro extends React.Component<IGetproProps, IGetproState> {
  constructor(props: IGetproProps) {
    super(props);

    this.state = {
      userProfile: null
    };
  }

  public componentDidMount(): void {
    this.props.context.msGraphClientFactory
      .getClient('3')
      .then((client: MSGraphClientV3) => {
        client
          .api('/me')
          .get((error, response: IUserProfile) => {
            if (!error) {
              this.setState({ userProfile: response });
            } else {
              console.error('Error fetching user profile', error);
            }
          });
      });
  }

  public render(): React.ReactElement<IGetproProps> {
    const { userProfile } = this.state;

    return (
      <section className={styles.getpro}>
        {userProfile ? (
          <div>
            <h2>{userProfile.displayName}</h2>
            <p><strong>Email:</strong> {userProfile.mail || userProfile.userPrincipalName}</p>
            <p><strong>Job Title:</strong> {userProfile.jobTitle}</p>
            <p><strong>Phone:</strong> {userProfile.mobilePhone || 'N/A'}</p>
            <p><strong>Office:</strong> {userProfile.officeLocation || 'N/A'}</p>
          </div>
        ) : (
          <p>Loading user profile...</p>
        )}
      </section>
    );
  }
}
