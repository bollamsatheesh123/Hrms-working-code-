
// import * as React from 'react';
// import styles from './Newmonthchart.module.scss';
// import type { INewmonthchartProps } from './INewmonthchartProps';

// import { spfi, SPFx } from '@pnp/sp';
// import "@pnp/sp/webs";
// import "@pnp/sp/lists";
// import "@pnp/sp/items";
// import "@pnp/sp/site-users/web";

// import { Dropdown, IDropdownOption, PrimaryButton, Spinner, SpinnerSize } from '@fluentui/react';
// import { Doughnut } from 'react-chartjs-2';
// import ChartDataLabels from 'chartjs-plugin-datalabels';

// import {
//   Chart as ChartJS,
//   ArcElement,
//   Tooltip,
//   Legend,
//   Title
// } from 'chart.js';

// // Register chart elements globally
// ChartJS.register(ArcElement, Tooltip, Legend, Title);

// export interface IEmployeeSalary {
//   Basic: number;
//   HRA: number;
//   Allowance: number;
//   Tax: number;
//   Gross: number;
//   NET: number;
//   EmpName: string;
//   Month: string;
//   Year: number;
// }

// interface INewmonthchartState {
//   currentUser: string;
//   selectedMonth: string;
//   selectedYear: number;
//   salaryData: IEmployeeSalary | null;
//   loading: boolean;
// }

// const months: IDropdownOption[] = [
//   { key: 'January', text: 'January' }, { key: 'February', text: 'February' },
//   { key: 'March', text: 'March' }, { key: 'April', text: 'April' },
//   { key: 'May', text: 'May' }, { key: 'June', text: 'June' },
//   { key: 'July', text: 'July' }, { key: 'August', text: 'August' },
//   { key: 'September', text: 'September' }, { key: 'October', text: 'October' },
//   { key: 'November', text: 'November' }, { key: 'December', text: 'December' }
// ];

// const years: IDropdownOption[] = Array.from({ length: 5 }, (_, i) => {
//   const y = new Date().getFullYear() - i;
//   return { key: y, text: y.toString() };
// });

// export default class Newmonthchart extends React.Component<INewmonthchartProps, INewmonthchartState> {
//   private sp: ReturnType<typeof spfi>;

//   constructor(props: INewmonthchartProps) {
//     super(props);

//     this.state = {
//       currentUser: '',
//       selectedMonth: '',
//       selectedYear: new Date().getFullYear(),
//       salaryData: null,
//       loading: false
//     };

//     this.sp = spfi().using(SPFx(this.props.context));
//   }

//   componentDidMount() {
//     this.getCurrentUser();
//   }

//   private getCurrentUser = async () => {
//     try {
//       const user = await this.sp.web.currentUser();
//       this.setState({ currentUser: user.Title });
//     } catch (error) {
//       console.error(error);
//     }
//   }

//   private fetchSalaryData = async () => {
//     const { currentUser, selectedMonth, selectedYear } = this.state;
//     if (!selectedMonth || !selectedYear) return;

//     this.setState({ loading: true });

//     try {
//       const items: IEmployeeSalary[] = await this.sp.web.lists
//         .getByTitle('Employeemonthlysalary')
//         .items
//         .filter(`EmpName eq '${currentUser}' and Month eq '${selectedMonth}' and Year eq ${selectedYear}`)();

//       this.setState({ salaryData: items.length > 0 ? items[0] : null });
//     } catch (error) {
//       console.error(error);
//       this.setState({ salaryData: null });
//     } finally {
//       this.setState({ loading: false });
//     }
//   }

//   private handleMonthChange = (_: any, option?: IDropdownOption) => {
//     if (option) this.setState({ selectedMonth: option.key as string });
//   }

//   private handleYearChange = (_: any, option?: IDropdownOption) => {
//     if (option) this.setState({ selectedYear: option.key as number });
//   }

//   public render(): React.ReactElement<INewmonthchartProps> {
//     const { currentUser, selectedMonth, selectedYear, salaryData, loading } = this.state;

//     const chartData = {
//       labels: ['Basic', 'HRA', 'Allowance', 'Tax', 'Gross', 'NET'],
//       datasets: [{
//         data: salaryData ? [
//           Math.round(salaryData.Basic),
//           Math.round(salaryData.HRA),
//           Math.round(salaryData.Allowance),
//           Math.round(salaryData.Tax),
//           Math.round(salaryData.Gross),
//           Math.round(salaryData.NET)
//         ] : [],
//         backgroundColor: ['#36A2EB', '#FF6384', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40']
//       }]
//     };

//     return (
//       <section className={styles.container}>
//         <h3>Employee Salary Chart for {currentUser}</h3>

//         <Dropdown
//           placeholder="Select Month"
//           label="Month"
//           options={months}
//           selectedKey={selectedMonth}
//           onChange={this.handleMonthChange}
//         />

//         <Dropdown
//           placeholder="Select Year"
//           label="Year"
//           options={years}
//           selectedKey={selectedYear}
//           onChange={this.handleYearChange}
//         />

//         <PrimaryButton text="Load Data" onClick={this.fetchSalaryData} style={{ marginTop: '10px' }} />

//         {loading && <Spinner size={SpinnerSize.medium} label="Loading salary data..." />}

//         {!loading && salaryData && (
//           <div className={styles.chart} style={{ marginTop: '20px' }}>
//             <Doughnut
//               data={chartData}
//               plugins={[ChartDataLabels]}
//               options={{
//                 plugins: {
//                   datalabels: {
//                     color: '#fff',
//                     formatter: (value: number) => `$${Math.round(value)}`
//                   }
//                 }
//               }}
//             />
//           </div>
//         )}

//         {!loading && !salaryData && <p>No data found for the selected month/year.</p>}
//       </section>
//     );
//   }
// }





import * as React from 'react';
import styles from './Newmonthchart.module.scss';
import type { INewmonthchartProps } from './INewmonthchartProps';

import { spfi, SPFx } from '@pnp/sp';
import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";
import "@pnp/sp/site-users/web";

import { Dropdown, IDropdownOption, PrimaryButton, Spinner, SpinnerSize } from '@fluentui/react';
import { Doughnut } from 'react-chartjs-2';
import ChartDataLabels from 'chartjs-plugin-datalabels';

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Title
} from 'chart.js';

// Register chart elements globally
ChartJS.register(ArcElement, Tooltip, Legend, Title);

export interface IEmployeeSalary {
  Basic: number;
  HRA: number;
  Allowance: number;
  Tax: number;
  Gross: number;
  NET: number;
  EmpName: string;
  Month: string;
  Year: number;
}

interface INewmonthchartState {
  currentUser: string;
  selectedMonth: string;
  selectedYear: number;
  salaryData: IEmployeeSalary | null;
  loading: boolean;
}

const months: IDropdownOption[] = [
  { key: 'January', text: 'January' }, { key: 'February', text: 'February' },
  { key: 'March', text: 'March' }, { key: 'April', text: 'April' },
  { key: 'May', text: 'May' }, { key: 'June', text: 'June' },
  { key: 'July', text: 'July' }, { key: 'August', text: 'August' },
  { key: 'September', text: 'September' }, { key: 'October', text: 'October' },
  { key: 'November', text: 'November' }, { key: 'December', text: 'December' }
];

const years: IDropdownOption[] = Array.from({ length: 5 }, (_, i) => {
  const y = new Date().getFullYear() - i;
  return { key: y, text: y.toString() };
});

export default class Newmonthchart extends React.Component<INewmonthchartProps, INewmonthchartState> {
  private sp: ReturnType<typeof spfi>;

  constructor(props: INewmonthchartProps) {
    super(props);

    this.state = {
      currentUser: '',
      selectedMonth: '',
      selectedYear: new Date().getFullYear(),
      salaryData: null,
      loading: false
    };

    this.sp = spfi().using(SPFx(this.props.context));
  }

  componentDidMount() {
    this.getCurrentUser();
  }

  private getCurrentUser = async () => {
    try {
      const user = await this.sp.web.currentUser();
      this.setState({ currentUser: user.Title });
    } catch (error) {
      console.error(error);
    }
  }

  private fetchSalaryData = async () => {
    const { currentUser, selectedMonth, selectedYear } = this.state;
    if (!selectedMonth || !selectedYear) return;

    this.setState({ loading: true });

    try {
      const items: IEmployeeSalary[] = await this.sp.web.lists
        .getByTitle('Employeemonthlysalary')
        .items
        .filter(`EmpName eq '${currentUser}' and Month eq '${selectedMonth}' and Year eq ${selectedYear}`)();

      this.setState({ salaryData: items.length > 0 ? items[0] : null });
    } catch (error) {
      console.error(error);
      this.setState({ salaryData: null });
    } finally {
      this.setState({ loading: false });
    }
  }

  private handleMonthChange = (_: any, option?: IDropdownOption) => {
    if (option) this.setState({ selectedMonth: option.key as string });
  }

  private handleYearChange = (_: any, option?: IDropdownOption) => {
    if (option) this.setState({ selectedYear: option.key as number });
  }

  public render(): React.ReactElement<INewmonthchartProps> {
    const { currentUser, selectedMonth, selectedYear, salaryData, loading } = this.state;

    const chartData = {
      labels: ['Basic', 'HRA', 'Allowance', 'Tax', 'Gross', 'NET'],
      datasets: [{
        data: salaryData ? [
          Math.round(salaryData.Basic),
          Math.round(salaryData.HRA),
          Math.round(salaryData.Allowance),
          Math.round(salaryData.Tax),
          Math.round(salaryData.Gross),
          Math.round(salaryData.NET)
        ] : [],
        backgroundColor: ['#36A2EB', '#FF6384', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40']
      }]
    };

return (
  <section className={styles.container}>
    <h3>Employee Salary Chart for {currentUser}</h3>

    {/* User Selection */}
    <div className={styles.selectionContainer}>
      <Dropdown
        placeholder="Select Month"
        label="Month"
        options={months}
        selectedKey={selectedMonth}
        onChange={this.handleMonthChange}
      />

      <Dropdown
        placeholder="Select Year"
        label="Year"
        options={years}
        selectedKey={selectedYear}
        onChange={this.handleYearChange}
      />

      <PrimaryButton text="Load Data" onClick={this.fetchSalaryData} />
    </div>

    {/* Loader */}
    {loading && <Spinner size={SpinnerSize.medium} label="Loading salary data..." />}

    {/* Chart */}
    {!loading && salaryData && (
      <div className={styles.chartContainer}>
        <Doughnut
          data={chartData}
          plugins={[ChartDataLabels]}
          options={{
            plugins: {
              datalabels: {
                color: '#fff',
                formatter: (value: number) => `$${Math.round(value)}`
              }
            }
          }}
        />
      </div>
    )}

    {/* No data */}
    {!loading && !salaryData && <p>No data found for the selected month/year.</p>}
  </section>
);

  }
}




