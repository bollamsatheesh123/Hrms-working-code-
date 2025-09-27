// import * as React from 'react';
// import styles from './Hrms.module.scss';
// import type { IHrmsProps } from './IHrmsProps';


// export default class Hrms extends React.Component<IHrmsProps> {
//   public render(): React.ReactElement<IHrmsProps> {
//     const {
//     } = this.props;

//     return (
//       <section >
        
//       </section>
//     );
//   }
// }

// import * as React from 'react';
// import styles from './Hrms.module.scss';
// import type { IHrmsProps } from './IHrmsProps';

// interface ICard {
//   title: string;
//   icon: string;
//   link: string;
// }

// const cardData: ICard[] = [
//   { title: 'Home', icon: '🏠', link: '/sites/hrms/SitePages/Home.aspx' },
//   { title: 'My Profile', icon: '👤', link: '/sites/hrms/SitePages/MyProfile.aspx' },
//   { title: 'Leave Management', icon: '📅', link: '/sites/hrms/SitePages/LeaveManagement.aspx' },
//   { title: 'Attendance', icon: '🕒', link: '/sites/hrms/SitePages/Attendance.aspx' },
//   { title: 'Onboarding', icon: '🧭', link: '/sites/hrms/SitePages/Onboarding.aspx' },
//   { title: 'HR Policies', icon: '📘', link: '/sites/hrms/SitePages/HRPolicies.aspx' },
//   { title: 'Training Hub', icon: '🎓', link: '/sites/hrms/SitePages/TrainingHub.aspx' },
//   { title: 'Performance', icon: '📈', link: '/sites/hrms/SitePages/Performance.aspx' },
//   { title: 'Grievance Box', icon: '📬', link: '/sites/hrms/SitePages/GrievanceBox.aspx' },
//   { title: 'HR Team Dashboard', icon: '📊', link: '/sites/hrms/SitePages/HRDashboard.aspx' },
// ];

// export default class Hrms extends React.Component<IHrmsProps> {
//   public render(): React.ReactElement<IHrmsProps> {
//     return (
//       <div className={styles.wrapper}>
//         <h2 className={styles.heading}>HRMS Portal</h2>
//         <div className={styles.cardGrid}>
//           {cardData.map((card, index) => (
//             <a key={index} href={card.link} target="_blank" rel="noopener noreferrer" className={styles.cardLink}>
//               <div className={styles.flipCard}>
//                 <div className={styles.flipCardInner}>
//                   <div className={styles.flipCardFront}>
//                     <div className={styles.icon}>{card.icon}</div>
//                     <div className={styles.title}>{card.title}</div>
//                   </div>
//                   <div className={styles.flipCardBack}>
//                     <div className={styles.titleBack}>{card.title}</div>
//                   </div>
//                 </div>
//               </div>
//             </a>
//           ))}
//         </div>
//       </div>
//     );
//   }
// }


import * as React from 'react';
import styles from './Hrms.module.scss';
import type { IHrmsProps } from './IHrmsProps';

interface IButtonItem {
  title: string;
  icon: string;
  link: string;
}

const buttonItems: IButtonItem[] = [
  { title: 'Health claim', icon: '🏥', link: 'https://sf71.sharepoint.com/sites/govtsite/Lists/Health%20claim/AllItems.aspx' }, // Hospital
  { title: 'My Profile', icon: '👤', link: 'https://sf71.sharepoint.com/sites/govtsite/Lists/Employee%20list/AllItems.aspx' }, // Person
  { title: 'Leave Management', icon: '🗓️', link: 'https://sf71.sharepoint.com/sites/govtsite/Lists/leave%20management/AllItems.aspx' }, // Calendar
  { title: 'EPF-related issues', icon: '💰', link: 'https://unifiedportal-mem.epfindia.gov.in/memberinterface/' }, // Money bag
  { title: 'Documents', icon: '📄', link: 'https://sf71.sharepoint.com/sites/govtsite/Documents/Forms/AllItems.aspx' }, // Single document
  { title: 'Legal issues', icon: '⚖️', link: 'https://sf71.sharepoint.com/sites/govtsite/Lists/Legal%20issues/AllItems.aspx' }, // Scales of justice
  { title: 'Retired employees', icon: '🧓', link: 'https://sf71.sharepoint.com/sites/govtsite/Lists/Training%20Hub/AllItems.aspx' }, // Older person
  { title: 'Employees under deputation', icon: '🧳', link: 'https://sf71.sharepoint.com/sites/govtsite/Lists/DeputationManager/AllItems.aspx' }, // Briefcase/travel
  { title: 'NPS contribution', icon: '🏦', link: 'https://sf71.sharepoint.com/sites/govtsite/Lists/Grievance%20box/AllItems.aspx' }, // Bank
  { title: 'Interdepartmental transfer', icon: '🔄', link: 'https://sf71.sharepoint.com/sites/govtsite/Lists/HR%20dashboard/AllItems.aspx' }, // Transfer arrows
];


export default class Hrms extends React.Component<IHrmsProps> {
  public render(): React.ReactElement<IHrmsProps> {
    return (
      <div className={styles.wrapper}>
        <h2 className={styles.heading}>HRMS Portal</h2>
        <div className={styles.buttonGrid}>
          {buttonItems.map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.flipButton}
            >
              <div className={styles.flipInner}>
                <div className={styles.front}>
                  <span className={styles.icon}>{item.icon}</span>
                  <span className={styles.title}>{item.title}</span>
                </div>
                <div className={styles.back}>
                  <span className={styles.title}>{item.title}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    );
  }
}
