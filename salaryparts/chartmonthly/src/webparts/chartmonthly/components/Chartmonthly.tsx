
// import * as React from 'react';
// import styles from './Chartmonthly.module.scss';
// import type { IChartmonthlyProps } from './IChartmonthlyProps';
// import { Doughnut } from 'react-chartjs-2';
// import { ChartOptions, TooltipItem } from 'chart.js';
// import ChartDataLabels from 'chartjs-plugin-datalabels';
// import 'chart.js/auto';

// // Import shared sp from webpart
// import { sp } from '../ChartmonthlyWebPart';

// interface IUser {
//   Id: number;
//   Title: string;
//   JobTitle?: string;
//   LoginName: string;
// }

// interface IChartmonthlyState {
//   month: string;
//   year: string;
//   payslipData: any;
//   loading: boolean;
//   error: string;
//   gross: number;
//   jobTitle: string;
//   isHR: boolean;
//   employeeList: IUser[];
//   selectedEmployeeLoginName: string;
// }

// export default class Chartmonthly extends React.Component<IChartmonthlyProps, IChartmonthlyState> {
//   constructor(props: IChartmonthlyProps) {
//     super(props);
//     this.state = {
//       month: '',
//       year: '',
//       payslipData: null,
//       loading: false,
//       error: '',
//       gross: 0,
//       jobTitle: '',
//       isHR: false,
//       employeeList: [],
//       selectedEmployeeLoginName: '',
//     };
//   }

//   public componentDidMount() {
//     this.loadCurrentUserInfo();
//   }

// private loadCurrentUserInfo = async () => {
//   try {
//     const currentUser = await sp.web.currentUser();

//     // Fetch user profile properties
//     const profile = await sp.profiles.getPropertiesFor(currentUser.LoginName);

//     const jobTitle = profile.UserProfileProperties.find(
//       (p: { Key: string; Value: string }) => p.Key === "JobTitle"
//     )?.Value || "";

//     const isHR = jobTitle.trim().toLowerCase() === "hr";

//     this.setState({ jobTitle, isHR });

//     if (isHR) {
//       // Fetch employee list (basic info only)
//       const employees = await sp.web.siteUsers
//         .filter(`IsHiddenInUI eq false and PrincipalType eq 1`)
//         .select("Id", "Title", "LoginName")(); // remove JobTitle here, not supported

//       this.setState({ employeeList: employees });
//     }
//   } catch (error) {
//     console.error("Error loading user info:", error);
//     this.setState({ error: "Failed to load user info." });
//   }
// };

//   private handleInputChange = (field: 'month' | 'year' | 'selectedEmployeeLoginName', value: string) => {
//     this.setState({ [field]: value } as unknown as Pick<IChartmonthlyState, keyof IChartmonthlyState>);
//   };

//   private fetchData = async () => {
//     const { month, year, isHR, selectedEmployeeLoginName } = this.state;
//     if (!month || !year) {
//       this.setState({ error: 'Please select a month and enter a year.' });
//       return;
//     }
//     this.setState({ loading: true, error: '', payslipData: null, gross: 0 });

//     try {
//       let userLoginName = '';
//       if (isHR) {
//         if (!selectedEmployeeLoginName) {
//           this.setState({ error: 'Please select an employee.', loading: false });
//           return;
//         }
//         userLoginName = selectedEmployeeLoginName;
//       } else {
//         const currentUser = await sp.web.currentUser();
//         userLoginName = currentUser.LoginName;
//       }

//       const items = await sp.web.lists.getByTitle("Salary monthly").items
//         .select("Basic", "HRA", "OtherAllowance", "professionaltax", "GrossSalary", "NetSalary", "EmpName/Name")
//         .expand("EmpName")
//         .filter(`EmpName/Name eq '${userLoginName}' and Month eq '${month}' and year0 eq '${year}'`)
//         .top(1)();

//       if (items.length > 0) {
//         const item = items[0];
//         const gross = parseFloat(item.GrossSalary || '0') || 0;
//         this.setState({ payslipData: item, gross, loading: false });
//       } else {
//         this.setState({ error: 'No payslip data found for selected criteria.', loading: false });
//       }
//     } catch (err) {
//       console.error(err);
//       this.setState({ error: 'Error fetching data.', loading: false });
//     }
//   };

//   private getUserName(loginName: string): string {
//     const parts = loginName.split('|');
//     const emailOrUser = parts.length > 1 ? parts[parts.length - 1] : loginName;
//     return emailOrUser.split('@')[0];
//   }

//   public render(): React.ReactElement<IChartmonthlyProps> {
//     const {
//       month,
//       year,
//       payslipData,
//       loading,
//       error,
//       gross,
//       isHR,
//       employeeList,
//       selectedEmployeeLoginName,
//     } = this.state;

//     const chartData = payslipData
//       ? {
//           labels: ['Basic', 'HRA', 'Other Allowance', 'Professional Tax'],
//           datasets: [
//             {
//               data: [
//                 payslipData.Basic || 0,
//                 payslipData.HRA || 0,
//                 payslipData.OtherAllowance || 0,
//                 parseFloat(payslipData.professionaltax || '0') || 0,
//               ],
//               backgroundColor: ['#4e73df', '#1cc88a', '#36b9cc', '#f6c23e'],
//               borderColor: ['#fff', '#fff', '#fff', '#fff'],
//               borderWidth: 2,
//             },
//           ],
//         }
//       : null;

//     const chartOptions: ChartOptions<'doughnut'> = {
//       plugins: {
//         tooltip: {
//           callbacks: {
//             label: (tooltipItem: TooltipItem<'doughnut'>) => {
//               const value = tooltipItem.raw as number;
//               const percent = gross > 0 ? ((value / gross) * 100).toFixed(1) : '0';
//               return `${tooltipItem.label}: ₹${value} (${percent}%)`;
//             },
//           },
//         },
//         datalabels: {
//           color: '#fff',
//           font: { weight: 'bold', size: 14 },
//           formatter: (value: number) => `${value}`,
//         },
//       },
//       animation: { delay: (ctx) => ctx.dataIndex * 300 },
//     };

//     return (
//       <section className={styles.chartmonthly}>
//         <h3 className={styles.title}>
//           {payslipData?.EmpName?.Name && month
//             ? `${this.getUserName(payslipData.EmpName.Name)}, your selected ${month} salary chart`
//             : this.props.description}
//         </h3>

//         <div className={styles.container}>
//           <div className={styles.inputContainer}>
//             <div className={styles.inputsRow}>
//               {isHR && (
//                 <div>
//                   <label>Select Employee:</label>
//                   <select
//                     value={selectedEmployeeLoginName}
//                     onChange={(e) => this.handleInputChange('selectedEmployeeLoginName', e.target.value)}
//                   >
//                     <option value="">Select Employee</option>
//                     {employeeList.map((emp) => (
//                       <option key={emp.Id} value={emp.LoginName}>
//                         {emp.Title}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               )}
//               <div>
//                 <label>Month:</label>
//                 <select value={month} onChange={(e) => this.handleInputChange('month', e.target.value)}>
//                   <option value="">Select Month</option>
//                   {[
//                     'January','February','March','April','May','June',
//                     'July','August','September','October','November','December',
//                   ].map((m) => (
//                     <option key={m} value={m}>{m}</option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label>Year:</label>
//                 <input
//                   type="text"
//                   placeholder="e.g. 2025"
//                   value={year}
//                   onChange={(e) => this.handleInputChange('year', e.target.value)}
//                 />
//               </div>
//             </div>

//             <button
//               onClick={this.fetchData}
//               disabled={!month || !year || loading || (isHR && selectedEmployeeLoginName === '')}
//               className={`${styles.fetchButton} ${loading ? styles.loadingButton : ''}`}
//             >
//               {loading ? 'Fetching...' : 'Fetch Data'}
//             </button>

//             {error && <p className={styles.error}>{error}</p>}
//           </div>

//           {chartData && (
//             <div className={styles.chartContainer}>
//               <Doughnut data={chartData} options={chartOptions} plugins={[ChartDataLabels]} />
//               <p><strong>Gross Salary:</strong> ₹{payslipData.GrossSalary}</p>
//               <p><strong>Net Salary:</strong> ₹{payslipData.NetSalary}</p>
//             </div>
//           )}
//         </div>
//       </section>
//     );
//   }
// }





// to update newly concept 


import * as React from 'react';
import styles from './Chartmonthly.module.scss';
import type { IChartmonthlyProps } from './IChartmonthlyProps';
import { Doughnut } from 'react-chartjs-2';
import { ChartOptions, TooltipItem } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import 'chart.js/auto';

// Import shared sp from webpart
import { sp } from '../ChartmonthlyWebPart';

interface IUser {
  Id: number;
  Title: string; // employee name
  LoginName: string;
}

interface IChartmonthlyState {
  month: string;
  year: string;
  payslipData: any;
  loading: boolean;
  error: string;
  Gross: number;
  jobTitle: string;
  isHR: boolean;
  employeeList: IUser[];
  selectedEmployeeName: string;
}

export default class Chartmonthly extends React.Component<IChartmonthlyProps, IChartmonthlyState> {
  constructor(props: IChartmonthlyProps) {
    super(props);
    this.state = {
      month: '',
      year: '',
      payslipData: null,
      loading: false,
      error: '',
      Gross: 0,
      jobTitle: '',
      isHR: false,
      employeeList: [],
      selectedEmployeeName: '',
    };
  }

  public componentDidMount() {
    this.loadCurrentUserInfo();
  }

  private loadCurrentUserInfo = async () => {
    try {
      if (!sp) {
        console.warn("PnPjs 'sp' is not initialized. Likely running in local workbench.");
        this.setState({ jobTitle: '', isHR: false, employeeList: [] });
        return;
      }

      const currentUser = await sp.web.currentUser();
      const profile = await sp.profiles.getPropertiesFor(currentUser.LoginName);

      const jobTitle = profile.UserProfileProperties.find(
        (p: { Key: string; Value: string }) => p.Key === 'JobTitle'
      )?.Value || '';

      const isHR = jobTitle.trim().toLowerCase() === 'hr';

      this.setState({ jobTitle, isHR });

      if (isHR) {
        const employees = await sp.web.siteUsers
          .filter(`IsHiddenInUI eq false and PrincipalType eq 1`)
          .select('Id', 'Title', 'LoginName')();
        this.setState({ employeeList: employees });
      }
    } catch (error) {
      console.error('Error loading user info:', error);
      this.setState({ error: 'Failed to load user info.' });
    }
  };

  private handleInputChange = (field: 'month' | 'year' | 'selectedEmployeeName', value: string) => {
    this.setState({ [field]: value } as unknown as Pick<IChartmonthlyState, keyof IChartmonthlyState>);
  };

  private fetchData = async () => {
    const { month, year, isHR, selectedEmployeeName } = this.state;

    if (!month || !year) {
      this.setState({ error: 'Please select a month and enter a year.' });
      return;
    }

    this.setState({ loading: true, error: '', payslipData: null, Gross: 0 });

    try {
      if (!sp) {
        this.setState({ error: 'SP not available in local workbench', loading: false });
        return;
      }

      let employeeName = '';
      if (isHR) {
        if (!selectedEmployeeName) {
          this.setState({ error: 'Please select an employee.', loading: false });
          return;
        }
        employeeName = selectedEmployeeName;
      } else {
        const currentUser = await sp.web.currentUser();
        employeeName = currentUser.Title; // use Title because EmpName is text
      }

      const items = await sp.web.lists.getByTitle('Employeemonthlysalary').items
        .select('Basic', 'HRA', 'Allowance', 'Tax', 'Gross', 'Net', 'EmpName', 'Month', 'Year')
        .filter(`EmpName eq '${employeeName}' and Month eq '${month}' and Year eq ${year}`)
        .top(1)();

      if (items.length > 0) {
        const item = items[0];
        const Gross = parseFloat(item.Gross || '0');
        this.setState({ payslipData: item, Gross, loading: false });
      } else {
        this.setState({ error: 'No payslip data found for selected criteria.', loading: false });
      }
    } catch (err) {
      console.error(err);
      this.setState({ error: 'Error fetching data.', loading: false });
    }
  };

  public render(): React.ReactElement<IChartmonthlyProps> {
    const { month, year, payslipData, loading, error, Gross, isHR, employeeList, selectedEmployeeName } =
      this.state;

    const chartData = payslipData
      ? {
          labels: ['Basic', 'HRA', 'Allowance', 'Tax'],
          datasets: [
            {
              data: [
                payslipData.Basic || 0,
                payslipData.HRA || 0,
                payslipData.Allowance || 0,
                payslipData.Tax || 0,
              ],
              backgroundColor: ['#4e73df', '#1cc88a', '#36b9cc', '#f6c23e'],
              borderColor: ['#fff', '#fff', '#fff', '#fff'],
              borderWidth: 2,
            },
          ],
        }
      : null;

    const chartOptions: ChartOptions<'doughnut'> = {
      plugins: {
        tooltip: {
          callbacks: {
            label: (tooltipItem: TooltipItem<'doughnut'>) => {
              const value = tooltipItem.raw as number;
              const percent = Gross > 0 ? ((value / Gross) * 100).toFixed(1) : '0';
              return `${tooltipItem.label}: ₹${value} (${percent}%)`;
            },
          },
        },
        datalabels: {
          color: '#fff',
          font: { weight: 'bold', size: 14 },
          formatter: (value: number) => `${value}`,
        },
      },
      animation: { delay: (ctx) => ctx.dataIndex * 300 },
    };

    return (
      <section className={styles.chartmonthly}>
        <h3 className={styles.title}>
          {payslipData?.EmpName && month
            ? `${payslipData.EmpName}, your selected ${month} salary chart`
            : this.props.description}
        </h3>

        <div className={styles.container}>
          <div className={styles.inputContainer}>
            <div className={styles.inputsRow}>
              {isHR && (
                <div>
                  <label>Select Employee:</label>
                  <select
                    value={selectedEmployeeName}
                    onChange={(e) => this.handleInputChange('selectedEmployeeName', e.target.value)}
                  >
                    <option value="">Select Employee</option>
                    {employeeList.map((emp) => (
                      <option key={emp.Id} value={emp.Title}>
                        {emp.Title}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div>
                <label>Month:</label>
                <select value={month} onChange={(e) => this.handleInputChange('month', e.target.value)}>
                  <option value="">Select Month</option>
                  {[
                    'January',
                    'February',
                    'March',
                    'April',
                    'May',
                    'June',
                    'July',
                    'August',
                    'September',
                    'October',
                    'November',
                    'December',
                  ].map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label>Year:</label>
                <input
                  type="text"
                  placeholder="e.g. 2025"
                  value={year}
                  onChange={(e) => this.handleInputChange('year', e.target.value)}
                />
              </div>
            </div>

            <button
              onClick={this.fetchData}
              disabled={!month || !year || loading || (isHR && selectedEmployeeName === '')}
              className={`${styles.fetchButton} ${loading ? styles.loadingButton : ''}`}
            >
              {loading ? 'Fetching...' : 'Fetch Data'}
            </button>

            {error && <p className={styles.error}>{error}</p>}
          </div>

          {chartData && (
            <div className={styles.chartContainer}>
              <Doughnut data={chartData} options={chartOptions} plugins={[ChartDataLabels]} />
              <p>
                <strong>Gross Salary:</strong> ₹{payslipData.Gross}
              </p>
              <p>
                <strong>Net Salary:</strong> ₹{payslipData.Net}
              </p>
            </div>
          )}
        </div>
      </section>
    );
  }
}
