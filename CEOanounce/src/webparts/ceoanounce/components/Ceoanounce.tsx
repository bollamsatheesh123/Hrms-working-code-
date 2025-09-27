import * as React from 'react';
import styles from './Ceoanounce.module.scss';
import type { ICeoanounceProps } from './ICeoanounceProps';
import { sp } from '@pnp/sp/presets/all';

interface ICeoMessage {
  Id: number;
  Title: string;
  Message: string;
  PostDate: string;
}

interface State {
  latestMessage: ICeoMessage | null;
  allMessages: ICeoMessage[];
  showAll: boolean;
  loading: boolean;
}

export default class Ceoanounce extends React.Component<ICeoanounceProps, State> {
  constructor(props: ICeoanounceProps) {
    super(props);

    sp.setup({ spfxContext: this.props.context });

    this.state = {
      latestMessage: null,
      allMessages: [],
      showAll: false,
      loading: true,
    };
  }

  public componentDidMount(): void {
    this.loadMessages();
  }

  private async loadMessages(): Promise<void> {
    try {
      const items = await sp.web.lists.getByTitle("CEO Messages")
        .items
        .select("Id", "Title", "Message", "PostDate")
        .orderBy("PostDate", false)
        .top(10)
        .get();

      if (items.length > 0) {
        const messages: ICeoMessage[] = items.map(item => ({
          Id: item.Id,
          Title: item.Title,
          Message: item.Message,
          PostDate: item.PostDate,
        }));

        this.setState({
          latestMessage: messages[0],
          allMessages: messages,
          loading: false
        });
      } else {
        this.setState({ loading: false });
      }
    } catch (err) {
      console.error("Error loading CEO messages:", err);
      this.setState({ loading: false });
    }
  }

  public render(): React.ReactElement<ICeoanounceProps> {
    const { latestMessage, allMessages, showAll, loading } = this.state;

    if (loading) {
      return <div className={styles.loading}>Loading CEO messages...</div>;
    }

    if (!latestMessage) {
      return <div className={styles.noData}>No CEO message found.</div>;
    }

    return (
      <section className={styles.ceoMessageContainer}>
        {/* Column Headers */}
        <div className={styles.headerRow}>
          <div className={styles.headerTitle}>శీర్షిక</div>
          <div className={styles.headerMessage}>సందేశం</div>
          <div className={styles.headerDate}>ప్రచురణ తేది </div>
        </div>

        {/* Latest Message */}
        <div className={styles.messageItem}>
          <div className={styles.messageTitle}>{latestMessage.Title}</div>
          <div className={styles.messageContent}>{latestMessage.Message}</div>
          <div className={styles.messageDate}>
            {new Date(latestMessage.PostDate).toLocaleDateString()}
          </div>
        </div>

        {/* View All Toggle */}
        <button className={styles.viewAllButton} onClick={() => this.setState({ showAll: !showAll })}>
          {showAll ? 'అన్నీ దాచు' : 'అన్నీ చూపించు'}
        </button>

        {/* All Messages */}
        {showAll && (
          <div className={styles.allMessages}>
            {allMessages.slice(1).map((msg) => (
              <div key={msg.Id} className={styles.messageItem}>
                <div className={styles.messageTitle}>{msg.Title}</div>
                <div className={styles.messageContent}>{msg.Message}</div>
                <div className={styles.messageDate}>
                  {new Date(msg.PostDate).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    );
  }
}
