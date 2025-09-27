


import * as React from 'react';
import styles from './Notifications.module.scss';
import type { INotificationsProps } from './INotificationsProps';
import type { IAnnouncementItem } from './IAnnouncementItem';
import { SPHttpClient } from '@microsoft/sp-http';

interface INotificationsState {
  items: IAnnouncementItem[];
}

export default class Notifications extends React.Component<INotificationsProps, INotificationsState> {

  constructor(props: INotificationsProps) {
    super(props);
    this.state = {
      items: []
    };
  }

  public componentDidMount(): void {
    this._loadHighPriorityAnnouncements();
  }

  private async _loadHighPriorityAnnouncements(): Promise<void> {
    const { spHttpClient, siteUrl } = this.props;
    const listName = 'Announcements';
    const today = new Date().toISOString();

    // Use correct internal field names and datetime format
    const filter = `?$filter=Priority eq 'High' and ExpiryDate ge datetime'${today}'&$orderby=Announceddate desc&$top=10`;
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

  public render(): React.ReactElement<INotificationsProps> {
    const { items } = this.state;

    return (
      <section className={styles.notifications}>
        {items.length > 0 ? (
          <>
            <h2 className={styles.title}> High Priority Announcements</h2>
            <div className={styles.marqueeContainer}>
              {
                React.createElement('marquee', {
                  behavior: 'scroll',
                  direction: 'left',
                  scrollAmount: 5
                },
                  items.map((item, index) => (
                    <span key={index} className={styles.marqueeItem}>
                      🔔 {item.Message} &nbsp;&nbsp;&nbsp;
                    </span>
                  ))
                )
              }
            </div>
          </>
        ) : (
          <div className={styles.noData}>No high-priority announcements found.</div>
        )}
      </section>
    );
  }
}
