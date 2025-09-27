import * as React from 'react';
import styles from './Securityy.module.scss';
import type { ISecurityyProps } from './ISecurityyProps';

interface ICardItem {
  title: string;
  link: string;
}

export default class Securityy extends React.Component<ISecurityyProps> {
  private mediaItems: ICardItem[] = [
    { title: 'Photo Gallery', link: '/sites/yourSite/PhotoGallery' },
    { title: 'Video Gallery', link: '/sites/yourSite/VideoGallery' },
    { title: 'News & Press Releases', link: '/sites/yourSite/News' }
  ];

  private directoryItems: ICardItem[] = [
    { title: 'State', link: '/sites/yourSite/State' },
    { title: 'District', link: '/sites/yourSite/District' },
    { title: 'Other', link: '/sites/yourSite/Other' }
  ];

  private emergencyContacts: ICardItem[] = [
    { title: 'Police', link: 'tel:100' },
    { title: 'Fire', link: 'tel:101' },
    { title: 'Ambulance', link: 'tel:102' }
  ];

  public renderCard(title: string, items: ICardItem[]) {
    return (
      <div className={styles.card}>
        <h3>{title}</h3>
        <ul>
          {items.map((item, idx) => (
            <li key={idx}>
              <a
                href={item.link}
                target={item.link.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
              >
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  public render(): React.ReactElement<ISecurityyProps> {
    return (
      <section className={styles.container}>
        <div className={styles.cardRow}>
          {this.renderCard('Media', this.mediaItems)}
          {this.renderCard('Directory Links', this.directoryItems)}
          {this.renderCard('Emergency Contacts', this.emergencyContacts)}

          <div className={styles.card}>
            <h3>Follow Us</h3>
            <div className={styles.socialIcons}>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className={`${styles.icon} ${styles.instagram}`}
              >
                Instagram
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className={`${styles.icon} ${styles.facebook}`}
              >
                Facebook
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }
}
