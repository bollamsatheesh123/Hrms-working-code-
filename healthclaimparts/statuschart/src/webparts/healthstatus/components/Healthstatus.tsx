
// import * as React from 'react';
// import styles from './Healthstatus.module.scss';
// import type { IHealthstatusProps } from './IHealthstatusProps';
// import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
// import { Bar } from 'react-chartjs-2';
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend
// } from 'chart.js';

// ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

// type StatusType = 'Approved' | 'Rejected' | 'Pending';

// interface IHealthstatusState {
//   statusCounts: Record<StatusType, number>;
//   loading: boolean;
//   error: string;
//   hasData: boolean;
//   isManager: boolean;
// }

// export default class Healthstatus extends React.Component<IHealthstatusProps, IHealthstatusState> {
//   constructor(props: IHealthstatusProps) {
//     super(props);
//     this.state = {
//       statusCounts: { Approved: 0, Rejected: 0, Pending: 0 },
//       loading: true,
//       error: '',
//       hasData: false,
//       isManager: false
//     };
//   }

//   public async componentDidMount(): Promise<void> {
//     const userEmail = this.props.context.pageContext.user.email;
//     const userTitle = await this.fetchCurrentUserJobTitle();
//     const isManager = userTitle?.toLowerCase() === 'manager';

//     this.setState({ isManager });
//     this.fetchHealthClaims(userEmail, isManager);
//   }

//   private async fetchCurrentUserJobTitle(): Promise<string | null> {
//     try {
//       const url = `${this.props.context.pageContext.web.absoluteUrl}/_api/SP.UserProfiles.PeopleManager/GetMyProperties`;
//       const response: SPHttpClientResponse = await this.props.context.spHttpClient.get(url, SPHttpClient.configurations.v1);
//       const data = await response.json();

//       const titleProp = data.UserProfileProperties.find((prop: any) => prop.Key === 'Title');
//       return titleProp?.Value || null;
//     } catch (error) {
//       console.warn('Failed to fetch job title:', error);
//       return null;
//     }
//   }

//   private async fetchHealthClaims(userEmail: string, isManager: boolean): Promise<void> {
//     try {
//       const filter = isManager ? '' : `?$filter=EmailID eq '${userEmail}'`;
//       const url = `${this.props.context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('Health Claim')/items${filter}`;
//       const response: SPHttpClientResponse = await this.props.context.spHttpClient.get(url, SPHttpClient.configurations.v1);
//       const data = await response.json();

//       const counts: Record<StatusType, number> = { Approved: 0, Rejected: 0, Pending: 0 };
//       let hasData = false;

//       data.value.forEach((item: any) => {
//         const rawStatus = (item.Status || '').trim();
//         if (rawStatus === 'Approved') {
//           counts.Approved++;
//           hasData = true;
//         } else if (rawStatus === 'Rejected') {
//           counts.Rejected++;
//           hasData = true;
//         } else if (rawStatus === 'Pending') {
//           counts.Pending++;
//           hasData = true;
//         } else {
//           console.warn('Unexpected status:', rawStatus);
//         }
//       });

//       this.setState({ statusCounts: counts, loading: false, hasData });
//     } catch (error: any) {
//       console.error('Fetch error:', error);
//       this.setState({ error: 'Error fetching data', loading: false, hasData: false });
//     }
//   }

//   public render(): React.ReactElement<IHealthstatusProps> {
//     const { statusCounts, loading, error, hasData, isManager } = this.state;

//     const chartData = {
//       labels: ['Approved', 'Rejected', 'Pending'],
//       datasets: [
//         {
//           label: 'Health Claims',
//           data: [statusCounts.Approved, statusCounts.Rejected, statusCounts.Pending],
//           backgroundColor: ['#4caf50', '#f44336', '#ff9800']
//         }
//       ]
//     };

//     const chartOptions = {
//       responsive: true,
//       plugins: {
//         legend: { display: false },
//         title: { display: true, text: 'Your Health Claim Status' },
//         tooltip: {
//           callbacks: {
//             label: (context: any) => `${context.label}: ${context.raw}`
//           }
//         }
//       }
//     };

//     return (
//       <section className={styles.healthstatus}>
//         {loading ? (
//           <p>Loading chart...</p>
//         ) : error ? (
//           <p className={styles.error}>{error}</p>
//         ) : !hasData ? (
//           <p>No health claim records found for your email.</p>
//         ) : (
//           <>
//             {isManager && <p><strong>Manager View:</strong> Showing all health claims.</p>}
//             <Bar data={chartData} options={chartOptions} />
//           </>
//         )}
//       </section>
//     );
//   }
// }


// correct code small adjust need 


// import * as React from 'react';
// import styles from './Healthstatus.module.scss';
// import type { IHealthstatusProps } from './IHealthstatusProps';
// import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
// import { Bar } from 'react-chartjs-2';
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend
// } from 'chart.js';

// ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

// type StatusType = 'Approved' | 'Rejected' | 'Pending';

// interface IHealthstatusState {
//   statusCounts: Record<StatusType, number>;
//   loading: boolean;
//   error: string;
//   hasData: boolean;
//   isManager: boolean;
// }

// export default class Healthstatus extends React.Component<IHealthstatusProps, IHealthstatusState> {
//   constructor(props: IHealthstatusProps) {
//     super(props);
//     this.state = {
//       statusCounts: { Approved: 0, Rejected: 0, Pending: 0 },
//       loading: true,
//       error: '',
//       hasData: false,
//       isManager: false
//     };
//   }

//   public async componentDidMount(): Promise<void> {
//     const userEmail = this.props.context.pageContext.user.email;
//     const userTitle = await this.fetchCurrentUserJobTitle();
//     const isManager = userTitle?.toLowerCase() === 'manager';

//     this.setState({ isManager });
//     this.fetchHealthClaims(userEmail, isManager);
//   }

//   private async fetchCurrentUserJobTitle(): Promise<string | null> {
//     try {
//       const url = `${this.props.context.pageContext.web.absoluteUrl}/_api/SP.UserProfiles.PeopleManager/GetMyProperties`;
//       const response: SPHttpClientResponse = await this.props.context.spHttpClient.get(url, SPHttpClient.configurations.v1);
//       const data = await response.json();

//       const titleProp = data.UserProfileProperties.find((prop: any) => prop.Key === 'Title');
//       return titleProp?.Value || null;
//     } catch (error) {
//       console.warn('Failed to fetch job title:', error);
//       return null;
//     }
//   }

//   private async fetchHealthClaims(userEmail: string, isManager: boolean): Promise<void> {
//     try {
//       const filter = isManager ? '' : `?$filter=EmailID eq '${userEmail}'`;
//       const url = `${this.props.context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('Health Claim')/items${filter}`;
//       const response: SPHttpClientResponse = await this.props.context.spHttpClient.get(url, SPHttpClient.configurations.v1);
//       const data = await response.json();

//       const counts: Record<StatusType, number> = { Approved: 0, Rejected: 0, Pending: 0 };
//       let hasData = false;

//       data.value.forEach((item: any) => {
//         const rawStatus = (item.Status || '').trim();
//         if (rawStatus === 'Approved') {
//           counts.Approved++;
//           hasData = true;
//         } else if (rawStatus === 'Rejected') {
//           counts.Rejected++;
//           hasData = true;
//         } else if (rawStatus === 'Pending') {
//           counts.Pending++;
//           hasData = true;
//         } else {
//           console.warn('Unexpected status:', rawStatus);
//         }
//       });

//       this.setState({ statusCounts: counts, loading: false, hasData });
//     } catch (error: any) {
//       console.error('Fetch error:', error);
//       this.setState({ error: 'Error fetching data', loading: false, hasData: false });
//     }
//   }

//   public render(): React.ReactElement<IHealthstatusProps> {
//     const { statusCounts, loading, error, hasData, isManager } = this.state;

//     const chartData = {
//       labels: ['Approved', 'Rejected', 'Pending'],
//       datasets: [
//         {
//           label: 'Health Claims',
//           data: [statusCounts.Approved, statusCounts.Rejected, statusCounts.Pending],
//           backgroundColor: ['#4caf50', '#f44336', '#ff9800']
//         }
//       ]
//     };

//     const chartOptions = {
//       responsive: true,
//       plugins: {
//         legend: { display: false },
//         title: { display: true, text: ' Health Claim Status' },
//         tooltip: {
//           callbacks: {
//             label: (context: any) => `${context.label}: ${context.raw}`
//           }
//         }
//       }
//     };

//     return (
//       <section className={styles.healthstatus}>
//         {loading ? (
//           <p>Loading chart...</p>
//         ) : error ? (
//           <p className={styles.error}>{error}</p>
//         ) : !hasData ? (
//           <p>No health claim records found for your email.</p>
//         ) : (
//           <>
//             {isManager && (
//               <div className={styles.managerMessage} title="You have access to all user claims">
//                 Manager View: Showing all health claims.
//               </div>
//             )}
//             <div className={styles.chartContainer}>
//           <Bar data={chartData} options={chartOptions} />
//         </div>
//           </>
//         )}
//       </section>
//     );
//   }
// }




import * as React from 'react';
import styles from './Healthstatus.module.scss';
import type { IHealthstatusProps } from './IHealthstatusProps';
import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

type StatusType = 'Approved' | 'Rejected' | 'Pending';

interface IHealthstatusState {
  statusCounts: Record<StatusType, number>;
  loading: boolean;
  error: string;
  hasData: boolean;
  isManager: boolean;
}

export default class Healthstatus extends React.Component<IHealthstatusProps, IHealthstatusState> {
  constructor(props: IHealthstatusProps) {
    super(props);
    this.state = {
      statusCounts: { Approved: 0, Rejected: 0, Pending: 0 },
      loading: true,
      error: '',
      hasData: false,
      isManager: false
    };
  }

  public async componentDidMount(): Promise<void> {
    const userEmail = this.props.context.pageContext.user.email;
    const userTitle = await this.fetchCurrentUserJobTitle();
    const isManager = userTitle?.toLowerCase() === 'manager';

    this.setState({ isManager });
    this.fetchHealthClaims(userEmail, isManager);
  }

  private async fetchCurrentUserJobTitle(): Promise<string | null> {
    try {
      const url = `${this.props.context.pageContext.web.absoluteUrl}/_api/SP.UserProfiles.PeopleManager/GetMyProperties`;
      const response: SPHttpClientResponse = await this.props.context.spHttpClient.get(url, SPHttpClient.configurations.v1);
      const data = await response.json();

      const titleProp = data.UserProfileProperties.find((prop: any) => prop.Key === 'Title');
      return titleProp?.Value || null;
    } catch (error) {
      console.warn('Failed to fetch job title:', error);
      return null;
    }
  }

  private async fetchHealthClaims(userEmail: string, isManager: boolean): Promise<void> {
    try {
      const filter = isManager ? '' : `?$filter=EmailID eq '${userEmail}'`;
      const url = `${this.props.context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('Health Claim')/items${filter}`;
      const response: SPHttpClientResponse = await this.props.context.spHttpClient.get(url, SPHttpClient.configurations.v1);
      const data = await response.json();

      const counts: Record<StatusType, number> = { Approved: 0, Rejected: 0, Pending: 0 };
      let hasData = false;

      data.value.forEach((item: any) => {
        const rawStatus = (item.Status || '').trim();
        if (rawStatus === 'Approved') {
          counts.Approved++;
          hasData = true;
        } else if (rawStatus === 'Rejected') {
          counts.Rejected++;
          hasData = true;
        } else if (rawStatus === 'Pending') {
          counts.Pending++;
          hasData = true;
        } else {
          console.warn('Unexpected status:', rawStatus);
        }
      });

      this.setState({ statusCounts: counts, loading: false, hasData });
    } catch (error: any) {
      console.error('Fetch error:', error);
      this.setState({ error: 'Error fetching data', loading: false, hasData: false });
    }
  }

  public render(): React.ReactElement<IHealthstatusProps> {
    const { statusCounts, loading, error, hasData, isManager } = this.state;

    const chartData = {
      labels: ['Approved', 'Rejected', 'Pending'],
      datasets: [
        {
          label: 'Health Claims',
          data: [statusCounts.Approved, statusCounts.Rejected, statusCounts.Pending],
          backgroundColor: ['#4caf50', '#f44336', '#ff9800']
        }
      ]
    };

    const chartOptions = {
      responsive: true,
      plugins: {
        legend: { display: false },
        title: { display: true, text: 'Health Claim Status' },
        tooltip: {
          callbacks: {
            label: (context: any) => `${context.label}: ${context.raw}`
          }
        }
      }
    };

    return (
      <div className={styles.webpartWrapper}>
        <section className={styles.healthstatus}>
          {loading ? (
            <p>Loading chart...</p>
          ) : error ? (
            <p className={styles.error}>{error}</p>
          ) : !hasData ? (
            <p>No health claim records found for your email.</p>
          ) : (
            <>
              {isManager && (
                <div className={styles.managerMessage} title="You have access to all user claims">
                  Manager View: Showing all health claims.
                </div>
              )}
              <div className={styles.chartContainer}>
                <Bar data={chartData} options={chartOptions} />
              </div>
            </>
          )}
        </section>
      </div>
    );
  }
}
