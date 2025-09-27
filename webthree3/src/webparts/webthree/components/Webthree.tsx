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


import * as React from 'react';
import styles from './Webthree.module.scss';
import type { IWebthreeProps } from './IWebthreeProps';

interface ICard {
  title: string;
  defaultImage: string;
  hoverImage: string;
  link: string;
}

const cards: ICard[] = [
  {
    title: 'Issues',
    defaultImage: 'https://images.stockcake.com/public/b/1/6/b16d65b7-4a03-4a29-81b6-5738e40e2506_large/futuristic-sand-timer-stockcake.jpg',
    hoverImage: 'https://images.stockcake.com/public/7/8/d/78db3492-2ad5-4662-96d6-145bacd9c738_large/vintage-hourglass-timer-stockcake.jpg',
    link: 'https://sf71.sharepoint.com/sites/govtsite/SitePages/Issues.aspx'
  },
  {
    title: 'Notifications',
    defaultImage: 'https://media.istockphoto.com/id/1353578807/photo/circular-economy-concept-energy-consumption-and-co2-emissions-are-increasing-sharing-reusing.jpg?s=612x612&w=0&k=20&c=lF3UdNsCpMexM6TCm-en-15FlyJKcwk30Ob3d8_m6sc=',
    hoverImage: 'https://media.istockphoto.com/id/844535862/photo/manager-touching-ar-screen-interface-project-management-icons-scheduling-budgeting.jpg?s=612x612&w=0&k=20&c=G1CQGbtYgvVyGyQurpzrEYQeRj4NClWK_KG5rPOYkl0=',
    link: 'https://sf71.sharepoint.com/sites/govtsite/SitePages/Notifications.aspx'
  },
  {
    title: 'Reports',
    defaultImage: 'https://static.vecteezy.com/system/resources/previews/027/396/319/non_2x/analytics-reports-magnifier-and-report-icons-represent-data-analysis-and-reporting-ai-generated-png.png',
    hoverImage: 'https://media.istockphoto.com/id/527675123/vector/analyzing-big-data.jpg?s=612x612&w=0&k=20&c=mRK-_t-Ihn6YjnrDtnaadqcLmoi8EapRpmDc3Q_DNBo=',
    link: 'https://sf71.sharepoint.com/sites/govtsite/SitePages/Reports.aspx'
  }
];

export default class Webthree extends React.Component<IWebthreeProps> {
  public render(): React.ReactElement<IWebthreeProps> {
    return (
      <section className={styles.cardContainer}>
        {cards.map((card, index) => (
          <div
            key={index}
            className={styles.card}
            onClick={() => window.location.href = card.link}
          >
            <div className={styles.imageWrapper}>
              <img src={card.defaultImage} className={styles.defaultImg} alt={card.title} />
              <img src={card.hoverImage} className={styles.hoverImg} alt={card.title} />
            </div>
            <div className={styles.cardTitle}>{card.title}</div>
          </div>
        ))}
      </section>
    );
  }
}
