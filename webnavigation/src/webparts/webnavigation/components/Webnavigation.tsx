// import * as React from 'react';
// import styles from './Webnavigation.module.scss';
// import type { IWebnavigationProps } from './IWebnavigationProps';

// export default class Webnavigation extends React.Component<IWebnavigationProps> {
//   public render(): React.ReactElement<IWebnavigationProps> {
//     return (
//       <section className={styles.navBar}>
//         {/* First line */}
//         <div className={styles.linkRow}>
//           <a href="/sites/FYIairline/SitePages/Employees.aspx" className={styles.link}>Employee4</a>
//           <a href="/sites/FYIairline/SitePages/Employees.aspx" className={styles.link}>Employee5</a>
//           <a href="/sites/FYIairline/SitePages/Holidays.aspx" className={styles.link}>Holidays</a>
//           <a href="/sites/FYIairline/SitePages/Shared-Documents.aspx" className={styles.link}>Documents6</a>
//           <a href="/sites/FYIairline/SitePages/Files.aspx" className={styles.link}>Files9</a>
//           <a href="/sites/FYIairline/SitePages/Shared-Documents.aspx" className={styles.link}>Documents8</a>
//           <a href="/sites/FYIairline/SitePages/Files.aspx" className={styles.link}>Files10</a>
//           <a href="/sites/FYIairline/SitePages/Files.aspx" className={styles.link}>Files12</a>
//         </div>

//         {/* Second line (same links) */}
//         <div className={styles.linkRow}>
//           <a href="/sites/FYIairline/SitePages/Files.aspx" className={styles.link}>Employee2</a>
//           <a href="/sites/FYIairline/SitePages/Files.aspx" className={styles.link}>Employee3</a>
//           <a href="/sites/FYIairline/SitePages/Holidays.aspx" className={styles.link}>Holidays2</a>
//           <a href="/sites/FYIairline/SitePages/Holidays.aspx" className={styles.link}>Documents2</a>
//           <a href="/sites/FYIairline/SitePages/Holidays.aspx" className={styles.link}>Files2</a>
//           <a href="/sites/FYIairline/SitePages/Holidays.aspx" className={styles.link}>Documents3</a>
//           <a href="/sites/FYIairline/SitePages/Shared-Documents.aspx" className={styles.link}>Files2</a>
//           <a href="/sites/FYIairline/SitePages/Shared-Documents.aspx" className={styles.link}>Files3</a>
//         </div>
//       </section>
//     );
//   }
// }

//only one dropdown

import * as React from 'react';
import styles from './Webnavigation.module.scss';
import type { IWebnavigationProps } from './IWebnavigationProps';

interface WebnavigationState {
  isDropdownOpen: boolean;
}

export default class Webnavigation extends React.Component<IWebnavigationProps, WebnavigationState> {
  constructor(props: IWebnavigationProps) {
    super(props);
    this.state = {
      isDropdownOpen: false
    };
  }

  toggleDropdown = (): void => {
    this.setState(prev => ({ isDropdownOpen: !prev.isDropdownOpen }));
  };

  renderDropdownOptions() {
    return (
      <ul className={styles.dropdownMenu}>
        <li className={styles.dropdownItem}>
          <a href="/sites/FYIairline/SitePages/Profile.aspx">Profile</a>
        </li>
        <li className={styles.dropdownItem}>
          <a href="/sites/FYIairline/SitePages/Profile.aspx">Attendance</a>
        </li>
        <li className={styles.dropdownItem}>
          <a href="/sites/FYIairline/SitePages/Profile.aspx">Payroll</a>
        </li>
        <li className={styles.dropdownItem}>
          <a href="/sites/FYIairline/SitePages/Profile.aspx">Benefits</a>
        </li>
        <li className={styles.dropdownItem}>
          <a href="/sites/FYIairline/SitePages/Profile.aspx">Training</a>
        </li>
      </ul>
    );
  }

  public render(): React.ReactElement<IWebnavigationProps> {
    const { isDropdownOpen } = this.state;

    return (
      <section className={styles.navBar}>
        {/* First row */}
        <div className={styles.linkRow}>
          <div className={styles.tab} onClick={this.toggleDropdown}>
            <span className={styles.link}>Employee4</span>
            {isDropdownOpen && this.renderDropdownOptions()}
          </div>
          <a href="/sites/FYIairline/SitePages/Employees.aspx" className={styles.link}>Employee5</a>
          <a href="/sites/FYIairline/SitePages/Holidays.aspx" className={styles.link}>Holidays</a>
          <a href="/sites/FYIairline/SitePages/Shared-Documents.aspx" className={styles.link}>Documents6</a>
          <a href="/sites/FYIairline/SitePages/Files.aspx" className={styles.link}>Files9</a>
          <a href="/sites/FYIairline/SitePages/Shared-Documents.aspx" className={styles.link}>Documents8</a>
          <a href="/sites/FYIairline/SitePages/Files.aspx" className={styles.link}>Files10</a>
          <a href="/sites/FYIairline/SitePages/Files.aspx" className={styles.link}>Files12</a>
        </div>

        {/* Second row */}
        <div className={styles.linkRow}>
          <a href="/sites/FYIairline/SitePages/Files.aspx" className={styles.link}>Employee2</a>
          <a href="/sites/FYIairline/SitePages/Files.aspx" className={styles.link}>Employee3</a>
          <a href="/sites/FYIairline/SitePages/Holidays.aspx" className={styles.link}>Holidays2</a>
          <a href="/sites/FYIairline/SitePages/Holidays.aspx" className={styles.link}>Documents2</a>
          <a href="/sites/FYIairline/SitePages/Holidays.aspx" className={styles.link}>Files2</a>
          <a href="/sites/FYIairline/SitePages/Holidays.aspx" className={styles.link}>Documents3</a>
          <a href="/sites/FYIairline/SitePages/Shared-Documents.aspx" className={styles.link}>Files2</a>
          <a href="/sites/FYIairline/SitePages/Shared-Documents.aspx" className={styles.link}>Files3</a>
        </div>
      </section>
    );
  }
}


// import * as React from 'react';
// //import styles from './Webnavigation.module.scss';
// import styles from './Webnavigation.module.scss';
// import type { IWebnavigationProps } from './IWebnavigationProps';

// export default class Webnavigation extends React.Component<IWebnavigationProps> {
//   renderDropdownOptions(options: string[]) {
//     return (
//       <ul className={styles.dropdownMenu}>
//         {options.map((option, i) => (
//           <li key={i} className={styles.dropdownItem}>{option}</li>
//         ))}
//       </ul>
//     );
//   }

//   public render(): React.ReactElement<IWebnavigationProps> {
//     return (
//       <section className={styles.navBar}>
//         {/* First line */}
//         <div className={styles.linkRow}>
//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Employees.aspx" className={styles.link}>Employee</a>
//             {this.renderDropdownOptions(['Profile', 'Attendance', 'Payroll'])}
//           </div>

//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Employees.aspx" className={styles.link}>Employee</a>
//             {this.renderDropdownOptions(['Profile', 'Attendance', 'Payroll'])}
//           </div>

//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Holidays.aspx" className={styles.link}>Holidays</a>
//             {this.renderDropdownOptions(['Public Holidays', 'Company Holidays'])}
//           </div>

//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Shared-Documents.aspx" className={styles.link}>Documents</a>
//             {this.renderDropdownOptions(['Policies', 'Reports', 'Forms'])}
//           </div>

//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Files.aspx" className={styles.link}>Files</a>
//             {this.renderDropdownOptions(['Upload', 'Download', 'Manage'])}
//           </div>

//           {/* Repeat for other tabs similarly */}
//         </div>

//         {/* Second line */}
//         <div className={styles.linkRow}>
//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Files.aspx" className={styles.link}>Employee2</a>
//             {this.renderDropdownOptions(['Profile2', 'Attendance2'])}
//           </div>
//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Files.aspx" className={styles.link}>Employee2</a>
//             {this.renderDropdownOptions(['Profile2', 'Attendance2'])}
//           </div>
//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Holidays.aspx" className={styles.link}>Holidays2</a>
//             {this.renderDropdownOptions(['Public Holidays2', 'Company Holidays2'])}
//           </div>
//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Holidays.aspx" className={styles.link}>Documents2</a>
//             {this.renderDropdownOptions(['Policies2', 'Reports2'])}
//           </div>
//           {/* ... other tabs */}
//         </div>
//       </section>
//     );
//   }
// }





//drop down one

// import * as React from 'react';
// import styles from './Webnavigation.module.scss';
// import type { IWebnavigationProps } from './IWebnavigationProps';

// export default class Webnavigation extends React.Component<IWebnavigationProps> {
//   renderDropdownOptions(options: string[]) {
//     return (
//       <ul className={styles.dropdownMenu}>
//         {options.map((option, i) => (
//           <li key={i} className={styles.dropdownItem}>{option}</li>
//         ))}
//       </ul>
//     );
//   }

//   public render(): React.ReactElement<IWebnavigationProps> {
//     return (
//       <section className={styles.navBar}>

//         {/* First line */}
//         <div className={styles.linkRow}>
//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Employees.aspx" className={styles.link}>Employee4</a>
//             {this.renderDropdownOptions(['Profile', 'Attendance', 'Payroll'])}
//           </div>
//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Employees.aspx" className={styles.link}>Employee5</a>
//             {this.renderDropdownOptions(['Profile5', 'Attendance5', 'Payroll5'])}
//           </div>
//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Holidays.aspx" className={styles.link}>Holidays</a>
//             {this.renderDropdownOptions(['Public Holidays', 'Company Holidays'])}
//           </div>
//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Shared-Documents.aspx" className={styles.link}>Documents6</a>
//             {this.renderDropdownOptions(['Policies', 'Reports', 'Forms'])}
//           </div>
//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Files.aspx" className={styles.link}>Files9</a>
//             {this.renderDropdownOptions(['Upload', 'Download', 'Manage'])}
//           </div>
//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Shared-Documents.aspx" className={styles.link}>Documents8</a>
//             {this.renderDropdownOptions(['Policies8', 'Reports8'])}
//           </div>
//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Files.aspx" className={styles.link}>Files10</a>
//             {this.renderDropdownOptions(['Upload10', 'Download10', 'Manage10'])}
//           </div>
//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Files.aspx" className={styles.link}>Files12</a>
//             {this.renderDropdownOptions(['Upload12', 'Download12'])}
//           </div>
//         </div>

//         {/* Second line */}
//         <div className={styles.linkRow}>
//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Files.aspx" className={styles.link}>Employee2</a>
//             {this.renderDropdownOptions(['Profile2', 'Attendance2'])}
//           </div>
//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Files.aspx" className={styles.link}>Employee3</a>
//             {this.renderDropdownOptions(['Profile3', 'Attendance3'])}
//           </div>
//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Holidays.aspx" className={styles.link}>Holidays2</a>
//             {this.renderDropdownOptions(['Public Holidays2', 'Company Holidays2'])}
//           </div>
//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Holidays.aspx" className={styles.link}>Documents2</a>
//             {this.renderDropdownOptions(['Policies2', 'Reports2'])}
//           </div>
//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Holidays.aspx" className={styles.link}>Files2</a>
//             {this.renderDropdownOptions(['Upload2', 'Download2'])}
//           </div>
//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Holidays.aspx" className={styles.link}>Documents3</a>
//             {this.renderDropdownOptions(['Policies3', 'Reports3'])}
//           </div>
//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Shared-Documents.aspx" className={styles.link}>Files2</a>
//             {this.renderDropdownOptions(['UploadFiles2', 'DownloadFiles2'])}
//           </div>
//           <div className={styles.tab}>
//             <a href="/sites/FYIairline/SitePages/Shared-Documents.aspx" className={styles.link}>Files3</a>
//             {this.renderDropdownOptions(['UploadFiles3', 'DownloadFiles3'])}
//           </div>
//         </div>
//       </section>
//     );
//   }
// }


// import * as React from 'react';
// import styles from './Webnavigation.module.scss';
// import type { IWebnavigationProps } from './IWebnavigationProps';

// interface IWebnavigationState {
//   activeTab: string | null;
// }

// export default class Webnavigation extends React.Component<IWebnavigationProps, IWebnavigationState> {
//   constructor(props: IWebnavigationProps) {
//     super(props);
//     this.state = {
//       activeTab: null
//     };
//   }

//   handleTabClick = (tabKey: string) => {
//     this.setState(prevState => ({
//       activeTab: prevState.activeTab === tabKey ? null : tabKey
//     }));
//   };

//   renderDropdownOptions(tabKey: string, options: string[]) {
//     const { activeTab } = this.state;
//     return (
//       activeTab === tabKey && (
//         <ul className={styles.dropdownMenu}>
//           {options.map((option, i) => (
//             <li key={i} className={styles.dropdownItem}>{option}</li>
//           ))}
//         </ul>
//       )
//     );
//   }

//   public render(): React.ReactElement<IWebnavigationProps> {
//     return (
//       <section className={styles.navBar}>

//         {/* First line */}
//         <div className={styles.linkRow}>
//           {[
//             { label: 'Employee4', href: '/employees4', options: ['Profile', 'Attendance', 'Payroll'] },
//             { label: 'Employee5', href: '/employees5', options: ['Profile5', 'Attendance5'] },
//             { label: 'Holidays', href: '/holidays', options: ['Public Holidays', 'Company Holidays'] },
//             { label: 'Documents6', href: '/documents6', options: ['Policies', 'Reports'] },
//             { label: 'Files9', href: '/files9', options: ['Upload', 'Download'] },
//             { label: 'Documents8', href: '/documents8', options: ['Policies8'] },
//             { label: 'Files10', href: '/files10', options: ['Upload10'] },
//             { label: 'Files12', href: '/files12', options: ['Upload12', 'Download12'] }
//           ].map((tab, index) => {
//             const tabKey = `line1-${index}`;
//             return (
//               <div key={tabKey} className={styles.tab} onClick={() => this.handleTabClick(tabKey)}>
//                 <a href={tab.href} className={styles.link}>{tab.label}</a>
//                 {this.renderDropdownOptions(tabKey, tab.options)}
//               </div>
//             );
//           })}
//         </div>

//         {/* Second line */}
//         <div className={styles.linkRow}>
//           {[
//             { label: 'Employee2', href: '/employee2', options: ['Profile2', 'Attendance2'] },
//             { label: 'Employee3', href: '/employee3', options: ['Profile3', 'Attendance3'] },
//             { label: 'Holidays2', href: '/holidays2', options: ['Public Holidays2'] },
//             { label: 'Documents2', href: '/documents2', options: ['Policies2'] },
//             { label: 'Files2', href: '/files2', options: ['Upload2'] },
//             { label: 'Documents3', href: '/documents3', options: ['Reports3'] },
//             { label: 'Files2', href: '/files2-again', options: ['DownloadFiles2'] },
//             { label: 'Files3', href: '/files3', options: ['DownloadFiles3'] }
//           ].map((tab, index) => {
//             const tabKey = `line2-${index}`;
//             return (
//               <div key={tabKey} className={styles.tab} onClick={() => this.handleTabClick(tabKey)}>
//                 <a href={tab.href} className={styles.link}>{tab.label}</a>
//                 {this.renderDropdownOptions(tabKey, tab.options)}
//               </div>
//             );
//           })}
//         </div>
//       </section>
//     );
//   }
// }











