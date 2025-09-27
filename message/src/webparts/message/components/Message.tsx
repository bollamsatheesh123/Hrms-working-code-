import * as React from 'react';
import styles from './Message.module.scss';
import { IMessageProps } from './IMessageProps';
import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';
import { Environment, EnvironmentType } from '@microsoft/sp-core-library';

interface IMessageState {
  username: string | null;
  error: string | null;
}

export default class Message extends React.Component<IMessageProps, IMessageState> {
  constructor(props: IMessageProps) {
    super(props);
    this.state = {
      username: null,
      error: null
    };
  }

  // Fetch current user information
  public componentDidMount(): void {
    if (Environment.type === EnvironmentType.SharePoint) {
      this._getUserName();
    }
  }

  private _getUserName(): void {
    const url: string = `${this.props.context.pageContext.web.absoluteUrl}/_api/web/currentuser`;

    this.props.context.spHttpClient.get(url, SPHttpClient.configurations.v1)
      .then((response: SPHttpClientResponse) => {
        if (response.ok) {
          response.json().then((user: { Title: string }) => {
            this.setState({ username: user.Title });
          });
        } else {
          this.setState({ error: 'Failed to fetch user details' });
        }
      })
      .catch((error: any) => {
        console.error('Error fetching user details:', error);
        this.setState({ error: 'Failed to fetch user details' });
      });
  }

  public render(): React.ReactElement<IMessageProps> {
    const { username, error } = this.state;
    
    return (
      <div className={styles.messageContainer}>
        {error && <div className={styles.error}>{error}</div>}
        {username ? (
          <div className={styles.message}>Welcome, {username}!</div>
        ) : (
          <div className={styles.loading}>Loading...</div>
        )}
      </div>
    );
  }
}
