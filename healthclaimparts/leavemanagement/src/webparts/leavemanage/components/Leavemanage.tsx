// import * as React from 'react';
// import styles from './Leavemanage.module.scss';
// import type { ILeavemanageProps } from './ILeavemanageProps';


// export default class Leavemanage extends React.Component<ILeavemanageProps> {
//   public render(): React.ReactElement<ILeavemanageProps> {
//     const {
//     } = this.props;

//     return (
//       <section >

//       </section>
//     );
//   }
// }


// except current user data

// import * as React from 'react';
// import styles from './Leavemanage.module.scss';
// import type { ILeavemanageProps } from './ILeavemanageProps';
// import { SPHttpClient } from '@microsoft/sp-http';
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

// type LeaveStatus = 'Approved' | 'Rejected' | 'Pending';

// interface ILeavemanageState {
//   statusCounts: Record<LeaveStatus, number>;
//   loading: boolean;
//   error: string;
//   hasData: boolean;
//   isManager: boolean;
// }

// export default class Leavemanage extends React.Component<ILeavemanageProps, ILeavemanageState> {
//   constructor(props: ILeavemanageProps) {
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
//     this.fetchLeaveRequests(userEmail, isManager);
//   }

//   private async fetchCurrentUserJobTitle(): Promise<string | null> {
//     try {
//       const url = `${this.props.context.pageContext.web.absoluteUrl}/_api/SP.UserProfiles.PeopleManager/GetMyProperties`;
//       const response = await this.props.context.spHttpClient.get(url, SPHttpClient.configurations.v1);
//       const data = await response.json();
//       const titleProp = data.UserProfileProperties.find((prop: any) => prop.Key === 'Title');
//       return titleProp?.Value || null;
//     } catch (error) {
//       console.warn('Failed to fetch job title:', error);
//       return null;
//     }
//   }

//   private async fetchLeaveRequests(userEmail: string, isManager: boolean): Promise<void> {
//     try {
//       const filter = isManager ? '' : `?$filter=Email_ID eq '${userEmail}'`;
//       const url = `${this.props.context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('leave management')/items${filter}`;
//       const response = await this.props.context.spHttpClient.get(url, SPHttpClient.configurations.v1);
//       const data = await response.json();

//       const counts: Record<LeaveStatus, number> = { Approved: 0, Rejected: 0, Pending: 0 };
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
//       this.setState({ error: 'Error fetching leave data', loading: false, hasData: false });
//     }
//   }

//   public render(): React.ReactElement<ILeavemanageProps> {
//     const { statusCounts, loading, error, hasData, isManager } = this.state;

//     const chartData = {
//       labels: ['Approved', 'Rejected', 'Pending'],
//       datasets: [
//         {
//           label: 'Leave Requests',
//           data: [statusCounts.Approved, statusCounts.Rejected, statusCounts.Pending],
//           backgroundColor: ['#4CAF50', '#F44336', '#FFEB3B']
//         }
//       ]
//     };

//     const chartOptions = {
//       responsive: true,
//       plugins: {
//         legend: { display: false },
//         title: { display: true, text: 'Leave Request Status' },
//         tooltip: {
//           callbacks: {
//             label: (context: any) => `${context.label}: ${context.raw}`
//           }
//         }
//       }
//     };

//     return (
//       <section className={styles.leavemanage}>
//         {loading ? (
//           <p>Loading leave data...</p>
//         ) : error ? (
//           <p className={styles.error}>{error}</p>
//         ) : !hasData ? (
//           <p>No leave records found for your email.</p>
//         ) : (
//           <>
//             {isManager && (
//               <div className={styles.managerMessage} title="You have access to all leave requests">
//                 Manager View: Showing all leave requests.
//               </div>
//             )}
//             <div className={styles.chartContainer}>
//               <Bar data={chartData} options={chartOptions} />
//             </div>
//           </>
//         )}
//       </section>
//     );
//   }
// }


import * as React from 'react';
import styles from './Leavemanage.module.scss';
import type { ILeavemanageProps } from './ILeavemanageProps';
import { SPHttpClient } from '@microsoft/sp-http';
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

type LeaveStatus = 'Approved' | 'Rejected' | 'Pending';

interface ILeavemanageState {
  statusCounts: Record<LeaveStatus, number>;
  loading: boolean;
  error: string;
  hasData: boolean;
  isManager: boolean;
}

export default class Leavemanage extends React.Component<ILeavemanageProps, ILeavemanageState> {
  constructor(props: ILeavemanageProps) {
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
    await this.fetchLeaveRequests(userEmail, isManager);
  }

  private async fetchCurrentUserJobTitle(): Promise<string | null> {
    try {
      const url = `${this.props.context.pageContext.web.absoluteUrl}/_api/SP.UserProfiles.PeopleManager/GetMyProperties`;
      const response = await this.props.context.spHttpClient.get(url, SPHttpClient.configurations.v1);
      const data = await response.json();
      const titleProp = data.UserProfileProperties?.find((prop: any) => prop.Key === 'Title');
      return titleProp?.Value || null;
    } catch (error) {
      console.warn('Failed to fetch job title:', error);
      return null;
    }
  }

  private async fetchLeaveRequests(userEmail: string, isManager: boolean): Promise<void> {
    try {
      const listTitle = encodeURIComponent('leave management');
      const baseUrl = `${this.props.context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('${listTitle}')/items`;
      const select = `$select=EmailID,Status`;
      const filter = isManager ? '' : `&$filter=EmailID eq '${userEmail}'`;
      const url = `${baseUrl}?${select}${filter}`;

      const response = await this.props.context.spHttpClient.get(url, SPHttpClient.configurations.v1);
      if (!response.ok) {
        throw new Error(`API returned status ${response.status}`);
      }

      const rawText = await response.text();
      const data = JSON.parse(rawText);

      if (!data || !Array.isArray(data.value)) {
        throw new Error('Invalid response format or missing data');
      }

      const counts: Record<LeaveStatus, number> = { Approved: 0, Rejected: 0, Pending: 0 };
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
      this.setState({
        error: `Error fetching leave data: ${error.message || 'Unknown error'}`,
        loading: false,
        hasData: false
      });
    }
  }

  public render(): React.ReactElement<ILeavemanageProps> {
    const { statusCounts, loading, error, hasData, isManager } = this.state;

    const chartData = {
      labels: ['Approved', 'Rejected', 'Pending'],
      datasets: [
        {
          label: 'Leave Requests',
          data: [statusCounts.Approved, statusCounts.Rejected, statusCounts.Pending],
          backgroundColor: ['#4CAF50', '#F44336', '#FFEB3B']
        }
      ]
    };

    const chartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        title: { display: true, text: 'Leave Request Status' },
        tooltip: {
          callbacks: {
            label: (context: any) => `${context.label}: ${context.raw}`
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true
        }
      }
    };

    return (
      <section className={styles.leavemanage}>
        {loading ? (
          <p>Loading leave data...</p>
        ) : error ? (
          <p className={styles.error}>{error}</p>
        ) : hasData ? (
          <>
            <div className={styles.managerMessage}>
              {isManager
                ? 'Manager View: Showing all leave requests.'
                : 'Employee View: Showing your leave requests only.'}
            </div>
            <div className={styles.chartContainer}>
              <Bar data={chartData} options={chartOptions} />
            </div>
          </>
        ) : (
          <p>No leave records found for your email.</p>
        )}
      </section>
    );
  }
}
