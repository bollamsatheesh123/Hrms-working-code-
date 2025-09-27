// import * as React from 'react';
// import styles from './Getprofile.module.scss';
// import type { IGetprofileProps } from './IGetprofileProps';
// import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';

// interface IGetprofileState {
//   displayName: string;
//   email: string;
//   loginName: string;
//   jobTitle: string;
//   loading: boolean;
//   error?: string;
// }

// export default class Getprofile extends React.Component<IGetprofileProps, IGetprofileState> {
//   constructor(props: IGetprofileProps) {
//     super(props);

//     this.state = {
//       displayName: '',
//       email: '',
//       loginName: '',
//       jobTitle: '',
//       loading: true,
//       error: undefined
//     };
//   }

//   public componentDidMount(): void {
//     this._fetchUserProfile();
//   }

//   private _fetchUserProfile(): void {
//     const apiUrl = `${this.props.siteUrl}/_api/web/currentuser?$select=Title,Email,LoginName,UserPrincipalName`;

//     this.props.spHttpClient.get(apiUrl, SPHttpClient.configurations.v1)
//       .then((response: SPHttpClientResponse) => {
//         if (response.ok) {
//           return response.json();
//         }
//         throw new Error(`Error fetching user profile: ${response.statusText}`);
//       })
//       .then((data: any) => {
//         this.setState({
//           displayName: data.Title,
//           email: data.Email,
//           loginName: data.LoginName || data.UserPrincipalName,
//           jobTitle: 'Not Available', // You can extend to fetch JobTitle if needed from user profile service
//           loading: false
//         });
//       })
//       .catch((error: any) => {
//         this.setState({
//           loading: false,
//           error: error.message || 'Unknown error'
//         });
//       });
//   }

//   public render(): React.ReactElement<IGetprofileProps> {
//     const { displayName, email, loginName, jobTitle, loading, error } = this.state;

//     if (loading) {
//       return <div className={styles.getprofile}>Loading user profile...</div>;
//     }

//     if (error) {
//       return <div className={styles.getprofile}>Error: {error}</div>;
//     }

//     return (
//       <section className={styles.getprofile}>
//         <h3>User Profile</h3>
//         <ul>
//           <li><strong>Name:</strong> {displayName}</li>
//           <li><strong>Email:</strong> {email}</li>
//           <li><strong>Login Name:</strong> {loginName}</li>
//           <li><strong>Job Title:</strong> {jobTitle}</li>
//         </ul>
//       </section>
//     );
//   }
// }



import * as React from 'react';
import styles from './Getprofile.module.scss';
import type { IGetprofileProps } from './IGetprofileProps';
import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';

interface IGetprofileState {
  displayName: string;
  email: string;
  loginName: string;
  jobTitle: string;
  loading: boolean;
  error?: string;
}

export default class Getprofile extends React.Component<IGetprofileProps, IGetprofileState> {
  constructor(props: IGetprofileProps) {
    super(props);

    this.state = {
      displayName: '',
      email: '',
      loginName: '',
      jobTitle: '',
      loading: true,
      error: undefined
    };
  }

  public componentDidMount(): void {
    this._fetchUserProfile();
  }

  private _fetchUserProfile(): void {
    const apiUrl = `${this.props.siteUrl}/_api/SP.UserProfiles.PeopleManager/GetMyProperties`;

    this.props.spHttpClient.get(apiUrl, SPHttpClient.configurations.v1)
      .then((response: SPHttpClientResponse) => {
        if (response.ok) {
          return response.json();
        }
        throw new Error(`Error fetching user profile: ${response.statusText}`);
      })
      .then((data: any) => {
        const props = data.UserProfileProperties;

        const getProp = (key: string): string => {
          const prop = props.find((p: any) => p.Key === key);
          return prop ? prop.Value : 'Not Available';
        };

        this.setState({
          displayName: data.DisplayName,
          email: getProp('WorkEmail'),
          loginName: data.AccountName,
          jobTitle: getProp('SPS-JobTitle'),
          loading: false
        });
      })
      .catch((error: any) => {
        this.setState({
          loading: false,
          error: error.message || 'Unknown error'
        });
      });
  }

  public render(): React.ReactElement<IGetprofileProps> {
    const { displayName, email, loginName, jobTitle, loading, error } = this.state;

    if (loading) {
      return <div className={styles.getprofile}>Loading user profile...</div>;
    }

    if (error) {
      return <div className={styles.getprofile}>Error: {error}</div>;
    }

    return (
      <section className={styles.getprofile}>
        <h3>User Profile</h3>
        <ul>
          <li><strong>Name:</strong> {displayName}</li>
          <li><strong>Email:</strong> {email}</li>
          <li><strong>Login Name:</strong> {loginName}</li>
          <li><strong>Job Title:</strong> {jobTitle}</li>
        </ul>
      </section>
    );
  }
}
