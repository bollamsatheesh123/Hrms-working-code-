import * as React from 'react';
import styles from './Securuty.module.scss';
import type { ISecurutyProps } from './ISecurutyProps';

export default class Securuty extends React.Component<ISecurutyProps> {
  public render(): React.ReactElement<ISecurutyProps> {
    const mediaItems = [
      { title: 'Photo Gallery', link: 'https://yourtenant.sharepoint.com/sites/yoursite/PhotoGallery' },
      { title: 'Video Gallery', link: 'https://yourtenant.sharepoint.com/sites/yoursite/VideoGallery' },
      { title: 'News & Press Releases', link: 'https://yourtenant.sharepoint.com/sites/yoursite/News' },
    ];

    const directoryItems = [
      { title: 'State', link: 'https://yourtenant.sharepoint.com/sites/yoursite/State' },
      { title: 'District', link: 'https://yourtenant.sharepoint.com/sites/yoursite/District' },
      { title: 'Other', link: 'https://yourtenant.sharepoint.com/sites/yoursite/Other' },
    ];

    const renderCard = (title: string, items: { title: string; link: string }[]) => (
      <div className={styles.card}>
        <h2>{title}</h2>
        <ul>
          {items.map((item, index) => (
            <li key={index}>
              <a href={item.link} target="_blank" rel="noopener noreferrer">
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    );

    return (
      <section className={styles.container}>
        <div className={styles.cards}>
          {renderCard('Media', mediaItems)}
          {renderCard('Directory Links', directoryItems)}
        </div>
      </section>
    );
  }
}
