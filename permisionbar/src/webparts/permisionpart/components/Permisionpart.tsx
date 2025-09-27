// import * as React from 'react';
// import styles from './Permisionpart.module.scss';
// import type { IPermisionpartProps } from './IPermisionpartProps';

// import { sp } from "@pnp/sp/presets/all";
// import { Bar } from 'react-chartjs-2';

// interface IApprovalItem {
//   Department: string;
//   Status: string;
// }

// interface IChartData {
//   [status: string]: number;
// }

// // Status order for consistent display
// const STATUS_ORDER = [
//   "New",
//   "Closed",
//   "Pending l1",
//   "Pending l2",
//   "Pending l3",
//   "Pending l4",
//   "Rejected at l1",
//   "Rejected at l2",
//   "Rejected at l3",
//   "Rejected at l4"
// ];

// export default class Permisionpart extends React.Component<IPermisionpartProps, { chartData: IChartData; department: string; loading: boolean }> {

//   constructor(props: IPermisionpartProps) {
//     super(props);
//     this.state = {
//       chartData: {},
//       department: 'HR', // default
//       loading: true
//     };
//   }

//   public componentDidMount(): void {
//     this.loadUserDepartmentAndData();
//   }

//   private async loadUserDepartmentAndData() {
//     try {
//       const currentUser = await sp.web.currentUser.get();
//       const email = currentUser.Email.toLowerCase();

//       let userDept = 'HR';
//       if (email.indexOf('Sales') !== -1) userDept = 'Sales';
//       else if (email.indexOf('IT') !== -1) userDept = 'IT';

//       this.setState({ department: userDept }, () => this.fetchListItems(userDept));
//     } catch (error) {
//       console.error("Error fetching user or data", error);
//       this.setState({ loading: false });
//     }
//   }

//   private async fetchListItems(department: string): Promise<void> {
//     try {
//       const items: IApprovalItem[] = await sp.web.lists
//         .getByTitle("approvals listt")
//         .items
//         .select("Department", "Status")
//         .top(5000)
//         .get();

//       const filtered = items.filter(item => item.Department === department);

//       const statusCounts: IChartData = {};
//       filtered.forEach(item => {
//         const status = item.Status;
//         statusCounts[status] = (statusCounts[status] || 0) + 1;
//       });

//       this.setState({ chartData: statusCounts, loading: false });
//     } catch (error) {
//       console.error("Error fetching items", error);
//       this.setState({ loading: false });
//     }
//   }

//   public render(): React.ReactElement<IPermisionpartProps> {
//     const { chartData, department, loading } = this.state;

//     if (loading) {
//       return <section className={styles.permisionpart}><p>Loading data...</p></section>;
//     }

//     // Filter and order statuses by STATUS_ORDER and only show those present in data
//     const labels = STATUS_ORDER.filter(status => chartData[status] !== undefined);
//     const dataValues = labels.map(status => chartData[status]);

//     if (labels.length === 0) {
//       return <section className={styles.permisionpart}><p>No data available for {department} department.</p></section>;
//     }

//     const data = {
//       labels: labels,
//       datasets: [
//         {
//           label: `${department} Department Status Count`,
//           data: dataValues,
//           backgroundColor: 'rgba(75, 192, 192, 0.6)',
//           borderColor: 'rgba(75, 192, 192, 1)',
//           borderWidth: 1,
//         },
//       ],
//     };

//     const options = {
//       responsive: true,
//       plugins: {
//         legend: { display: false }
//       },
//       scales: {
//         y: {
//           beginAtZero: true,
//           ticks: { stepSize: 1 }
//         }
//       }
//     };

//     return (
//       <section className={styles.permisionpart}>
//         <h2>{department} Department - Approval Status</h2>
//         <Bar data={data} options={options} />
//       </section>
//     );
//   }
// }


// correct code with permissions

// import * as React from 'react';
// import styles from './Permisionpart.module.scss';
// import type { IPermisionpartProps } from './IPermisionpartProps';

// import { sp } from "@pnp/sp/presets/all";
// import { Bar } from 'react-chartjs-2';

// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend,
// } from 'chart.js';

// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend
// );

// interface IApprovalItem {
//   Department: string;
//   Status: string;
// }

// interface IChartData {
//   [status: string]: number;
// }

// const STATUS_ORDER = [
//   "New",
//   "Closed",
//   "Pending l1",
//   "Pending l2",
//   "Pending l3",
//   "Pending l4",
//   "Rejected at l1",
//   "Rejected at l2",
//   "Rejected at l3",
//   "Rejected at l4"
// ];

// export default class Permisionpart extends React.Component<IPermisionpartProps, { chartData: IChartData; department: string; loading: boolean }> {

//   constructor(props: IPermisionpartProps) {
//     super(props);
//     this.state = {
//       chartData: {},
//       department: '', // will be set after user profile fetch
//       loading: true
//     };
//   }

//   public componentDidMount(): void {
//     this.loadUserDepartmentAndData();
//   }

//   private async loadUserDepartmentAndData() {
//     try {
//       const profile = await sp.profiles.myProperties.get();

//       const jobTitleProp = profile.UserProfileProperties.find((prop: { Key: string; }) => prop.Key === "SPS-JobTitle");
//       let jobTitle = jobTitleProp ? jobTitleProp.Value : "";

//       console.log('User Job Title:', jobTitle);

//       jobTitle = jobTitle.trim().toLowerCase();

//       let department = 'hr'; // fallback default

//       if (jobTitle.includes('manager')) {
//         department = 'manager';
//       } else if (jobTitle.includes('sales')) {
//         department = 'sales';
//       } else if (jobTitle.includes('it')) {
//         department = 'it';
//       } else if (jobTitle.includes('hr')) {
//         department = 'hr';
//       }

//       console.log('Determined department:', department);

//       this.setState({ department }, () => this.fetchListItems(department));
//     } catch (error) {
//       console.error("Error fetching user profile or data", error);
//       this.setState({ loading: false });
//     }
//   }

//   private async fetchListItems(department: string): Promise<void> {
//     try {
//       const items: IApprovalItem[] = await sp.web.lists
//         .getByTitle("approvals listt")
//         .items
//         .select("Department", "Status")
//         .top(5000)
//         .get();

//       let filtered: IApprovalItem[];
//       if (department === 'manager') {
//         filtered = items; // show all departments for manager
//       } else {
//         filtered = items.filter(item => item.Department.toLowerCase() === department);
//       }

//       const statusCounts: IChartData = {};
//       filtered.forEach(item => {
//         const status = item.Status;
//         statusCounts[status] = (statusCounts[status] || 0) + 1;
//       });

//       this.setState({ chartData: statusCounts, loading: false });
//     } catch (error) {
//       console.error("Error fetching list items", error);
//       this.setState({ loading: false });
//     }
//   }

//   public render(): React.ReactElement<IPermisionpartProps> {
//     const { chartData, department, loading } = this.state;

//     if (loading) {
//       return <section className={styles.permisionpart}><p>Loading data...</p></section>;
//     }

//     const labels = STATUS_ORDER.filter(status => chartData[status] !== undefined);
//     const dataValues = labels.map(status => chartData[status]);

//     if (labels.length === 0) {
//       return (
//         <section className={styles.permisionpart}>
//           <p>No data available{department === 'manager' ? '' : ` for ${department} department`}.</p>
//         </section>
//       );
//     }

//     const data = {
//       labels: labels,
//       datasets: [
//         {
//           label: `${department === 'manager' ? 'All Departments' : department.toUpperCase()} Department Status Count`,
//           data: dataValues,
//           backgroundColor: 'rgba(75, 192, 192, 0.6)',
//           borderColor: 'rgba(75, 192, 192, 1)',
//           borderWidth: 1,
//         },
//       ],
//     };

//     const options = {
//       responsive: true,
//       plugins: {
//         legend: { display: false }
//       },
//       scales: {
//         y: {
//           beginAtZero: true,
//           ticks: { stepSize: 1 }
//         }
//       }
//     };

//     return (
//       <section className={styles.permisionpart}>
//         <h2>{department === 'manager' ? 'Hello Manager Sir' : `${department.toUpperCase()} Department - Approval Status`}</h2>
//         <Bar data={data} options={options} />
//       </section>
//     );
//   }
// }


// permissions are success 

// import * as React from 'react';
// import styles from './Permisionpart.module.scss';
// import type { IPermisionpartProps } from './IPermisionpartProps';

// import { sp } from '@pnp/sp/presets/all';
// import '@pnp/sp/profiles';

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

// interface IApprovalItem {
//   Department: string;
//   Status: string;
// }

// interface IChartData {
//   [status: string]: number;
// }

// const STATUS_ORDER = [
//   'New', 'Closed', 'Pending l1', 'Pending l2', 'Pending l3', 'Pending l4',
//   'Rejected at l1', 'Rejected at l2', 'Rejected at l3', 'Rejected at l4'
// ];

// const BAR_COLORS = [
//   '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
//   '#FF9F40', '#C9CBCF', '#8AFFC1', '#FF8AE6', '#FF5E3A'
// ];

// const HOVER_COLORS = [
//   '#E60039', '#1E90FF', '#FFD700', '#3CB371', '#8A2BE2',
//   '#FF4500', '#A9A9A9', '#20B2AA', '#FF69B4', '#CD5C5C'
// ];

// export default class Permisionpart extends React.Component<
//   IPermisionpartProps,
//   { chartData: IChartData; department: string; loading: boolean }
// > {
//   constructor(props: IPermisionpartProps) {
//     super(props);
//     this.state = {
//       chartData: {},
//       department: '',
//       loading: true
//     };
//   }

//   public componentDidMount(): void {
//     this.loadUserProfile();
//   }

//   private async loadUserProfile(): Promise<void> {
//     try {
//       const currentUser = await sp.web.currentUser.get();
//       const profile = await sp.profiles.getPropertiesFor(currentUser.LoginName);
//       const jobTitleProp = profile.UserProfileProperties.find((p: { Key: string; }) => p.Key === 'SPS-JobTitle');
//       const jobTitle = jobTitleProp ? jobTitleProp.Value : '';
//       const email = currentUser.Email.toLowerCase();

//       let department = 'HR';

//       if (jobTitle && jobTitle.toLowerCase().indexOf('manager') !== -1) {
//         department = 'manager';
//       } else if (email.indexOf('sales') !== -1) {
//         department = 'SALES';
//       } else if (email.indexOf('it') !== -1) {
//         department = 'IT';
//       }

//       this.setState({ department }, () => this.fetchListItems(department));
//     } catch (err) {
//       console.error('Error loading user profile:', err);
//       this.setState({ loading: false });
//     }
//   }

//   private async fetchListItems(department: string): Promise<void> {
//     try {
//       const list = sp.web.lists.getByTitle('Approvals Listt');
//       let items: IApprovalItem[] = [];

//       if (department === 'manager') {
//         items = await list.items.select('Department', 'Status').top(5000).get();
//       } else {
//         items = await list.items
//           .select('Department', 'Status')
//           .filter(`Department eq '${department}'`)
//           .top(5000)
//           .get();
//       }

//      const statusCounts: IChartData = {};
//       items.forEach(item => {
//         const status = item.Status;
//         statusCounts[status] = (statusCounts[status] || 0) + 1;
//       });

//       this.setState({ chartData: statusCounts, loading: false });
//     } catch (err) {
//       console.error('Error fetching list items:', err);
//       this.setState({ loading: false });
//     }
//   }

//   public render(): React.ReactElement<IPermisionpartProps> {
//     const { chartData, department, loading } = this.state;

//     if (loading) return <p>Loading...</p>;

//     const labels = STATUS_ORDER.filter(status => chartData[status] !== undefined);
//     const dataValues = labels.map(status => chartData[status]);

//     if (labels.length === 0) {
//       return <p>No data available{department !== 'manager' ? ` for ${department}` : ''}.</p>;
//     }

//     const data = {
//       labels,
//       datasets: [
//         {
//           label: department === 'manager' ? 'All Departments' : `${department} Department`,
//           data: dataValues,
//           backgroundColor: labels.map((_, i) => BAR_COLORS[i % BAR_COLORS.length]),
//           borderColor: labels.map((_, i) => BAR_COLORS[i % BAR_COLORS.length]),
//           hoverBackgroundColor: labels.map((_, i) => HOVER_COLORS[i % HOVER_COLORS.length]),
//           borderWidth: 1
//         }
//       ]
//     };

//     const options = {
//       responsive: true,
//       plugins: {
//         legend: { display: false }
//       },
//       scales: {
//         y: {
//           beginAtZero: true,
//           ticks: {
//             stepSize: 1
//           }
//         }
//       },
//       hover: {
//         mode: 'nearest' as const,
//         intersect: true
//       }
//     };

//     return (
//       <section className={styles.permisionpart}>
//         <h2>{department === 'manager' ? 'Manager level chart' : `${department} Department - Approval Status`}</h2>
//         <Bar data={data} options={options} />
//       </section>
//     );
//   }
// }


//change manager level customizations as per sir

// import * as React from 'react';
// import styles from './Permisionpart.module.scss';
// import type { IPermisionpartProps } from './IPermisionpartProps';

// import { sp } from '@pnp/sp/presets/all';
// import '@pnp/sp/profiles';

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

// interface IApprovalItem {
//   Department: string;
//   Status: string;
// }

// interface IChartData {
//   [status: string]: number;
// }

// const STATUS_ORDER = ['New', 'Open', 'Closed', 'Pending', 'Rejected'];

// const BAR_COLORS = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'];
// const HOVER_COLORS = ['#E60039', '#1E90FF', '#FFD700', '#3CB371', '#8A2BE2'];

// export default class Permisionpart extends React.Component<
//   IPermisionpartProps,
//   { chartData: IChartData; department: string; loading: boolean }
// > {
//   constructor(props: IPermisionpartProps) {
//     super(props);
//     this.state = {
//       chartData: {},
//       department: '',
//       loading: true
//     };
//   }

//   public componentDidMount(): void {
//     this.loadUserProfile();
//   }

//   private async loadUserProfile(): Promise<void> {
//     try {
//       const currentUser = await sp.web.currentUser.get();
//       const profile = await sp.profiles.getPropertiesFor(currentUser.LoginName);
//       const jobTitleProp = profile.UserProfileProperties.find((p: { Key: string }) => p.Key === 'SPS-JobTitle');
//       const jobTitle = jobTitleProp ? jobTitleProp.Value : '';
//       const email = currentUser.Email.toLowerCase();

//       let department = 'HR';

//       if (jobTitle && jobTitle.toLowerCase().indexOf('manager') !== -1) {
//         department = 'manager';
//       } else if (email.indexOf('sales') !== -1) {
//         department = 'SALES';
//       } else if (email.indexOf('it') !== -1) {
//         department = 'IT';
//       }

//       this.setState({ department }, () => this.fetchListItems(department));
//     } catch (err) {
//       console.error('Error loading user profile:', err);
//       this.setState({ loading: false });
//     }
//   }

//   private mapStatus(status: string): string | null {
//     const normalized = status.toLowerCase();
//     if (normalized.indexOf('new') !== -1) return 'New';
//     if (normalized.indexOf('open') !== -1) return 'Open';
//     if (normalized.indexOf('closed') !== -1) return 'Closed';
//     if (normalized.indexOf('pending') !== -1) return 'Pending';
//     if (normalized.indexOf('reject') !== -1) return 'Rejected';
//     return null; // skip unknown status
//   }

//   private async fetchListItems(department: string): Promise<void> {
//     try {
//       const list = sp.web.lists.getByTitle('Approvels5');
//       let items: IApprovalItem[] = [];

//       if (department === 'manager') {
//         items = await list.items.select('Department', 'Status').top(5000).get();
//       } else {
//         items = await list.items
//           .select('Department', 'Status')
//           .filter(`Department eq '${department}'`)
//           .top(5000)
//           .get();
//       }

//       const statusCounts: IChartData = {};

//       items.forEach(item => {
//         const mapped = this.mapStatus(item.Status);
//         if (mapped) {
//           statusCounts[mapped] = (statusCounts[mapped] || 0) + 1;
//         }
//       });

//       this.setState({ chartData: statusCounts, loading: false });
//     } catch (err) {
//       console.error('Error fetching list items:', err);
//       this.setState({ loading: false });
//     }
//   }

//   public render(): React.ReactElement<IPermisionpartProps> {
//     const { chartData, department, loading } = this.state;

//     if (loading) return <p>Loading...</p>;

//     const labels = STATUS_ORDER.filter(status => chartData[status] !== undefined);
//     const dataValues = labels.map(status => chartData[status]);

//     if (labels.length === 0) {
//       return <p>No data available{department !== 'manager' ? ` for ${department}` : ''}.</p>;
//     }

//     const totalCount = dataValues.reduce((sum, val) => sum + val, 0);

//     const data = {
//       labels,
//       datasets: [
//         {
//           label: department === 'manager' ? 'All Departments' : `${department} Department`,
//           data: dataValues,
//           backgroundColor: labels.map((_, i) => BAR_COLORS[i % BAR_COLORS.length]),
//           borderColor: labels.map((_, i) => BAR_COLORS[i % BAR_COLORS.length]),
//           hoverBackgroundColor: labels.map((_, i) => HOVER_COLORS[i % HOVER_COLORS.length]),
//           borderWidth: 1
//         }
//       ]
//     };

//     const options = {
//       responsive: true,
//       plugins: {
//         legend: { display: false }
//       },
//       scales: {
//         y: {
//           beginAtZero: true,
//           ticks: { stepSize: 1 }
//         }
//       },
//       hover: {
//         mode: 'nearest' as const,
//         intersect: true
//       }
//     };

//     return (
//       <section className={styles.permisionpart}>
//         <h2>
//           {department === 'manager'
//             ? 'Manager level chart'
//             : `${department} Department - Approval Status`}
//         </h2>

//         <p><strong>Total Count: {totalCount}</strong></p>

//         <Bar data={data} options={options} />
//       </section>
//     );
//   }
// }

// code count each bar

import * as React from 'react';
import styles from './Permisionpart.module.scss';
import type { IPermisionpartProps } from './IPermisionpartProps';

import { sp } from '@pnp/sp/presets/all';
import '@pnp/sp/profiles';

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

import ChartDataLabels from 'chartjs-plugin-datalabels';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartDataLabels
);

interface IApprovalItem {
  Department: string;
  Status: string;
}

interface IChartData {
  [status: string]: number;
}

const STATUS_ORDER = ['New', 'Open', 'Closed', 'Pending', 'Rejected'];

const BAR_COLORS = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'];
const HOVER_COLORS = ['#E60039', '#1E90FF', '#FFD700', '#3CB371', '#8A2BE2'];

export default class Permisionpart extends React.Component<
  IPermisionpartProps,
  { chartData: IChartData; department: string; loading: boolean }
> {
  constructor(props: IPermisionpartProps) {
    super(props);
    this.state = {
      chartData: {},
      department: '',
      loading: true
    };
  }

  public componentDidMount(): void {
    this.loadUserProfile();
  }

  private async loadUserProfile(): Promise<void> {
    try {
      const currentUser = await sp.web.currentUser.get();
      const profile = await sp.profiles.getPropertiesFor(currentUser.LoginName);
      const jobTitleProp = profile.UserProfileProperties.find(
        (p: { Key: string }) => p.Key === 'SPS-JobTitle'
      );
      const jobTitle = jobTitleProp ? jobTitleProp.Value : '';
      const email = currentUser.Email.toLowerCase();

      let department = 'HR';

      if (jobTitle && jobTitle.toLowerCase().indexOf('manager') !== -1) {
        department = 'manager';
      } else if (email.indexOf('sales') !== -1) {
        department = 'SALES';
      } else if (email.indexOf('it') !== -1) {
        department = 'IT';
      }

      this.setState({ department }, () => this.fetchListItems(department));
    } catch (err) {
      console.error('Error loading user profile:', err);
      this.setState({ loading: false });
    }
  }

  private mapStatus(status: string): string | null {
    const normalized = status.toLowerCase();
    if (normalized.indexOf('new') !== -1) return 'New';
    if (normalized.indexOf('open') !== -1) return 'Open';
    if (normalized.indexOf('closed') !== -1) return 'Closed';
    if (normalized.indexOf('pending') !== -1) return 'Pending';
    if (normalized.indexOf('reject') !== -1) return 'Rejected';
    return null;
  }

  private async fetchListItems(department: string): Promise<void> {
    try {
      const list = sp.web.lists.getByTitle('Approvels5');
      let items: IApprovalItem[] = [];

      if (department === 'manager') {
        items = await list.items.select('Department', 'Status').top(5000).get();
      } else {
        items = await list.items
          .select('Department', 'Status')
          .filter(`Department eq '${department}'`)
          .top(5000)
          .get();
      }

      const statusCounts: IChartData = {};

      items.forEach(item => {
        const mapped = this.mapStatus(item.Status);
        if (mapped) {
          statusCounts[mapped] = (statusCounts[mapped] || 0) + 1;
        }
      });

      this.setState({ chartData: statusCounts, loading: false });
    } catch (err) {
      console.error('Error fetching list items:', err);
      this.setState({ loading: false });
    }
  }

  public render(): React.ReactElement<IPermisionpartProps> {
    const { chartData, department, loading } = this.state;

    if (loading) return <p>Loading...</p>;

    const labels = STATUS_ORDER.filter(status => chartData[status] !== undefined);
    const dataValues = labels.map(status => chartData[status]);

    if (labels.length === 0) {
      return <p>No data available{department !== 'manager' ? ` for ${department}` : ''}.</p>;
    }

    const totalCount = dataValues.reduce((sum, val) => sum + val, 0);

    const data = {
      labels,
      datasets: [
        {
          label: department === 'manager' ? 'All Departments' : `${department} Department`,
          data: dataValues,
          backgroundColor: labels.map((_, i) => BAR_COLORS[i % BAR_COLORS.length]),
          borderColor: labels.map((_, i) => BAR_COLORS[i % BAR_COLORS.length]),
          hoverBackgroundColor: labels.map((_, i) => HOVER_COLORS[i % HOVER_COLORS.length]),
          borderWidth: 1
        }
      ]
    };

    const options = {
      responsive: true,
      plugins: {
        legend: { display: false },
        datalabels: {
          anchor: 'center' as const,
          align: 'center' as const,
          formatter: (value: number) => value,
          font: {
            weight: 'bold' as const,
            size: 14
          },
          color: '#fff',
          clamp: true,
          clip: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: { stepSize: 1 }
        }
      },
      hover: {
        mode: 'nearest' as const,
        intersect: true
      }
    };

    return (
      <section className={styles.permisionpart}>
        <h2>
          {department === 'manager'
            ? 'Manager level chart'
            : `${department} Department - Approval Status`}
        </h2>

        <p>
          <strong>Total Count: {totalCount}</strong>
        </p>

        <Bar data={data} options={options} />
      </section>
    );
  }
}
