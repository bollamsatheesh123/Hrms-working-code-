// import * as React from 'react';
// import styles from './Webthree.module.scss';
// import type { IWebthreeProps } from './IWebthreeProps';


// export default class Webthree extends React.Component<IWebthreeProps> {
//   public render(): React.ReactElement<IWebthreeProps> {
//     const {

//     } = this.props;

//     return (
//       <section >
        
        
//       </section>
//     );
//   }
// }



// import * as React from "react";
// import styles from "./Webthree.module.scss";
// import type { IWebthreeProps } from "./IWebthreeProps";

// interface ICard {
//   title: string;
//   url: string;
//   backContent: string; // text on back side
// }

// export default class Webthree extends React.Component<IWebthreeProps> {
//   private cards: ICard[] = [
//     {
//       title: "Employee Corner",
//       url: "https://sf71.sharepoint.com/sites/govtsite/SitePages/Employee-corner.aspx",
//       backContent: "Go to Employee Corner",
//     },
//     {
//       title: "Employee Payments",
//       url: "https://sf71.sharepoint.com/sites/govtsite/SitePages/Employee-payments.aspx",
//       backContent: "View Payments Info",
//     },
//     {
//       title: "Working Calendar",
//       url: "https://sf71.sharepoint.com/sites/govtsite/SitePages/WORKING-CALENDER.aspx",
//       backContent: "Check Your Calendar",
//     },
//   ];

//   public render(): React.ReactElement<IWebthreeProps> {
//     return (
//       <section className={styles.cardsContainer}>
//         {this.cards.map((card) => (
//           <div
//             key={card.title}
//             className={styles.card}
//             role="button"
//             tabIndex={0}
//             onClick={() => window.open(card.url, "_blank")}
//             onKeyDown={(e) => {
//               if (e.key === "Enter") {
//                 window.open(card.url, "_blank");
//               }
//             }}
//           >
//             <div className={styles.cardInner}>
//               <div className={styles.cardFront}>{card.title}</div>
//               <div className={styles.cardBack}>{card.backContent}</div>
//             </div>
//           </div>
//         ))}
//       </section>
//     );
//   }
// }



//without display card title


// import * as React from "react";
// import styles from "./Webthree.module.scss";
// import type { IWebthreeProps } from "./IWebthreeProps";

// interface ICard {
//   title: string;
//   url: string;
//   frontImage: string;
//   backImage: string;
//   backContent: string;
// }

// export default class Webthree extends React.Component<IWebthreeProps> {
//   private cards: ICard[] = [
//     {
//       title: "Employee Corner",
//       url: "https://sf71.sharepoint.com/sites/govtsite/SitePages/Employee-corner.aspx",
//       frontImage: "https://www.pescobill.net/wp-content/uploads/2021/10/PESCO-EMPLOYEE.jpg",
//       backImage: "https://img.franchising.com/art/articles/3605_plate.jpg",
//       backContent: "Go to Employee Corner",
//     },
//     {
//       title: "Employee Payments",
//       url: "https://sf71.sharepoint.com/sites/govtsite/SitePages/Employee-payments.aspx",
//       frontImage: "https://www.logicerp.com/blog/wp-content/uploads/2024/11/Payroll-Management-Software.jpg",
//       backImage: "https://www.soltius.co.id/site/uploads/images/63589658a1a44-hal-yang-harus-diperhatikan-saat-penggunaan-sistem-payroll-pada-perusahaan.jpg",
//       backContent: "View Payments Info",
//     },
//     {
//       title: "Working Calendar",
//       url: "https://sf71.sharepoint.com/sites/govtsite/SitePages/WORKING-CALENDER.aspx",
//       frontImage: "https://community-assets.home-assistant.io/original/4X/0/7/8/0782ce723326d643d16132425c37810416f049c2.jpeg",
//       backImage: "https://excelx.com/wp-content/uploads/2024/07/Calendar-2025-Templates.png",
//       backContent: "Check Your Calendar",
//     },
//   ];

//   public render(): React.ReactElement<IWebthreeProps> {
//     return (
//       <section className={styles.cardsContainer}>
//         {this.cards.map((card) => (
//           <div
//             key={card.title}
//             className={styles.card}
//             role="button"
//             tabIndex={0}
//             onClick={() => window.open(card.url, "_blank")}
//             onKeyDown={(e) => {
//               if (e.key === "Enter") {
//                 window.open(card.url, "_blank");
//               }
//             }}
//           >
//             <div className={styles.cardInner}>
//               <div className={styles.cardFront}>
//                 <img src={card.frontImage} alt={card.title} className={styles.cardImage} />
//               </div>
//               <div className={styles.cardBack}>
//                 <img src={card.backImage} alt={`${card.title} Back`} className={styles.cardImage} />
//                 <div className={styles.cardBackText}>{card.backContent}</div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </section>
//     );
//   }
// }




import * as React from "react";
import styles from "./Webthree.module.scss";
import type { IWebthreeProps } from "./IWebthreeProps";

interface ICard {
  title: string;
  url: string;
  frontImage: string;
  backImage: string;
  backContent: string;
}

export default class Webthree extends React.Component<IWebthreeProps> {
  private cards: ICard[] = [
    {
      title: "Employee Corner",
      url: "https://sf71.sharepoint.com/sites/govtsite/SitePages/Employee-corner.aspx",
      frontImage: "https://www.pescobill.net/wp-content/uploads/2021/10/PESCO-EMPLOYEE.jpg",
      backImage: "https://img.franchising.com/art/articles/3605_plate.jpg",
      backContent: "Go to Employee Corner",
    },
    {
      title: "Employee Payments",
      url: "https://sf71.sharepoint.com/sites/govtsite/SitePages/Employee-payments.aspx",
      frontImage: "https://www.logicerp.com/blog/wp-content/uploads/2024/11/Payroll-Management-Software.jpg",
      backImage: "https://www.soltius.co.id/site/uploads/images/63589658a1a44-hal-yang-harus-diperhatikan-saat-penggunaan-sistem-payroll-pada-perusahaan.jpg",
      backContent: "View Payments Info",
    },
    {
      title: "Working Calendar",
      url: "https://sf71.sharepoint.com/sites/govtsite/SitePages/WORKING-CALENDER.aspx",
      frontImage: "https://community-assets.home-assistant.io/original/4X/0/7/8/0782ce723326d643d16132425c37810416f049c2.jpeg",
      backImage: "https://excelx.com/wp-content/uploads/2024/07/Calendar-2025-Templates.png",
      backContent: "Check Your Calendar",
    },
  ];

  public render(): React.ReactElement<IWebthreeProps> {
    return (
      <section className={styles.cardsContainer}>
        {this.cards.map((card) => (
          <div
            key={card.title}
            className={styles.card}
            role="button"
            tabIndex={0}
            onClick={() => window.open(card.url, "_blank")}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                window.open(card.url, "_blank");
              }
            }}
          >
            <div className={styles.cardInner}>
              <div className={styles.cardFront}>
                <img src={card.frontImage} alt={card.title} className={styles.cardImage} />
                <div className={styles.cardTitle}>{card.title}</div>
              </div>
              <div className={styles.cardBack}>
                <img src={card.backImage} alt={`${card.title} Back`} className={styles.cardImage} />
                <div className={styles.cardTitle}>{card.title}</div>
                <div className={styles.cardBackText}>{card.backContent}</div>
              </div>
            </div>
          </div>
        ))}
      </section>
    );
  }
}
