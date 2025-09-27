// import * as React from 'react';
// import styles from './Purvankara.module.scss';
// import type { IPurvankaraProps } from './IPurvankaraProps';
// import { sp } from '@pnp/sp/presets/all';
// import { useEffect, useState } from 'react';

// // Define the approval types and their target URLs
// const approvalStatuses = [
//   { name: 'Invoice Approvel', url: '/sites/FYIairline/SitePages/purvankara-project-page.aspx' },
//   { name: 'Employee Reimbursement', url: '/sites/FYIairline/SitePages/purvankara-project-page.aspx' },
//   { name: 'Customer Approvels', url: '/sites/FYIairline/SitePages/purvankara-project-page.aspx' },
//   { name: 'Contract Aaprovels', url: '/sites/FYIairline/SitePages/purvankara-project-page.aspx' },
//   { name: 'Incentive Approvels', url: '/sites/FYIairline/SitePages/purvankara-project-page.aspx' },
//   { name: 'Franking Charge Approvals', url: '/sites/FYIairline/SitePages/purvankara-project-page.aspx' },
//   { name: 'Other Approvel Types', url: '/sites/FYIairline/SitePages/purvankara-project-page.aspx' },
//   { name: 'Miscellaneous Approvals', url: '/sites/FYIairline/SitePages/purvankara-project-page.aspx' } // Unique name for 8th item
// ];

// // Functional component using hooks
// const ApprovalDashboard: React.FC = () => {
//   const [counts, setCounts] = useState<{ [key: string]: number }>({});

//   useEffect(() => {
//     sp.web.lists.getByTitle("purvankara").items.select("Status").getAll().then(items => {
//       const statusCounts: { [key: string]: number } = {};
//       items.forEach(item => {
//         const status = item.Status;
//         statusCounts[status] = (statusCounts[status] || 0) + 1;
//       });

//       const finalCounts: { [key: string]: number } = {};
//       approvalStatuses.forEach(status => {
//         finalCounts[status.name] = statusCounts[status.name] || 0;
//       });

//       setCounts(finalCounts);
//     });
//   }, []);

//   return (
//     <div className={styles.dashboardContainer}>
//       {approvalStatuses.map((status, index) => (
//         <div
//           key={index}
//           className={styles.card}
//           onClick={() => window.location.href = status.url}
//         >
//           <div className={styles.cardTitle}>{status.name}</div>
//           <div className={styles.cardCount}>{counts[status.name] ?? 0}</div>
//         </div>
//       ))}
//     </div>
//   );
// };

// // Main class component
// export default class Purvankara extends React.Component<IPurvankaraProps> {
//   public render(): React.ReactElement<IPurvankaraProps> {
//     return (
//       <section className={styles.purvankara}>
//         <h2>Financial Approvals</h2>
//         <ApprovalDashboard />
//       </section>
//     );
//   }
// }


import * as React from 'react';
import styles from './Purvankara.module.scss';
import type { IPurvankaraProps } from './IPurvankaraProps';

// Define the approval types and their target URLs
const approvalStatuses = [
  { name: 'Invoice Approvel', url: '/sites/FYIairline/SitePages/purvankara-project-page.aspx' },
  { name: 'Employee Reimbursement', url: '/sites/FYIairline/SitePages/purvankara-project-page.aspx' },
  { name: 'Customer Approvels', url: '/sites/FYIairline/SitePages/purvankara-project-page.aspx' },
  { name: 'Contract Aaprovels', url: '/sites/FYIairline/SitePages/purvankara-project-page.aspx' },
  { name: 'Incentive Approvels', url: '/sites/FYIairline/SitePages/purvankara-project-page.aspx' },
  { name: 'Franking Charge Approvals', url: '/sites/FYIairline/SitePages/purvankara-project-page.aspx' },
  { name: 'Other Approvel Types', url: '/sites/FYIairline/SitePages/purvankara-project-page.aspx' },
  { name: 'Miscellaneous Approvals', url: '/sites/FYIairline/SitePages/purvankara-project-page.aspx' }
];

// Functional component without counts
const ApprovalDashboard: React.FC = () => {
  return (
    <div className={styles.dashboardContainer}>
      {approvalStatuses.map((status, index) => (
        <div
          key={index}
          className={styles.card}
          onClick={() => window.location.href = status.url}
        >
          <div className={styles.cardTitle}>{status.name}</div>
        </div>
      ))}
    </div>
  );
};

// Main class component
export default class Purvankara extends React.Component<IPurvankaraProps> {
  public render(): React.ReactElement<IPurvankaraProps> {
    return (
      <section className={styles.purvankara}>
        <h2>Financial Approvals</h2>
        <ApprovalDashboard />
      </section>
    );
  }
}
