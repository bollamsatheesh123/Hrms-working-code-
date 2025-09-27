import * as React from 'react';
import styles from './Userwelcome.module.scss';
import type { IUserwelcomeProps } from './IUserwelcomeProps';
import { SPHttpClient } from '@microsoft/sp-http';

export interface IUserwelcomeState {
  userName: string;
}

export default class Userwelcome extends React.Component<IUserwelcomeProps, IUserwelcomeState> {
  constructor(props: IUserwelcomeProps) {
    super(props);
    this.state = {
      userName: ''
    };
  }

  public componentDidMount(): void {
    this.props.spHttpClient.get(
      `${this.props.siteUrl}/_api/web/currentuser`,
      SPHttpClient.configurations.v1
    )
    .then(response => response.json())
    .then(user => {
      this.setState({ userName: user.Title });
    });
  }

  public render(): React.ReactElement<IUserwelcomeProps> {
    return (
      <section className={styles.userwelcome}>
        <h2>Welcome to {this.state.userName}</h2>
      </section>
    );
  }
}
