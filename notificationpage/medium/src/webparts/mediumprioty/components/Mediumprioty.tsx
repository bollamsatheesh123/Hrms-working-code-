import * as React from 'react';
import styles from './Mediumprioty.module.scss';
import type { IMediumpriotyProps } from './IMediumpriotyProps';
import type { IAnnouncementItem } from './IAnnouncementItem';
import { SPHttpClient } from '@microsoft/sp-http';

interface IMediumpriotyState {
  items: IAnnouncementItem[];
}

export default class Mediumprioty extends React.Component<IMediumpriotyProps, IMediumpriotyState> {

  constructor(props: IMediumpriotyProps) {
    super(props);
    this.state = {
      items: []
    };
  }

  public componentDidMount(): void {
    this._loadMediumPriorityAnnouncements();
  }

  private async _loadMediumPriorityAnnouncements(): Promise<void> {
    const { spHttpClient, siteUrl } = this.props as any;
    const listName = 'Announcements';
    const today = new Date().toISOString();

    const filter = `?$filter=Priority eq 'Medium' and ExpiryDate ge datetime'${today}'&$orderby=Announceddate desc&$top=10`;
    const endpoint = `${siteUrl}/_api/web/lists/getbytitle('${listName}')/items${filter}`;

    try {
      const response = await spHttpClient.get(endpoint, SPHttpClient.configurations.v1);
      if (response.ok) {
        const json = await response.json();
        const items: IAnnouncementItem[] = json.value;
        this.setState({ items });
      } else {
        console.error("Error fetching announcements:", response.statusText);
      }
    } catch (error) {
      console.error("Error fetching announcements:", error);
    }
  }

  public render(): React.ReactElement<IMediumpriotyProps> {
    const { items } = this.state;

    return (
      <section className={styles.mediumPriority}>
        {items.length > 0 ? (
          <>
            <h2 className={styles.title}>Medium Priority Announcements</h2>
            <div className={styles.marqueeContainer}>
              <div className={styles.marqueeContent}>
                {items.map((item, index) => (
                  <span key={index} className={styles.marqueeItem}>
                    🔔 {item.Message}
                  </span>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className={styles.noData}>No medium-priority announcements found.</div>
        )}
      </section>
    );
  }
}
