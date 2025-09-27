import * as React from 'react';
import styles from './Scroll.module.scss';
import type { IScrollProps } from './IScrollProps';

import { spfi, SPFx } from "@pnp/sp";

import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";

export interface IScrollState {
  messages: string[];
}

export default class Scroll extends React.Component<IScrollProps, IScrollState> {
  constructor(props: IScrollProps) {
    super(props);
    this.state = {
      messages: [],
    };
  }

  public async componentDidMount(): Promise<void> {
    try {
      const sp = spfi().using(SPFx(this.props.context));
      const items = await sp.web.lists.getByTitle("Message").items.select("Title")();
      const messages = items.map((item: { Title: any; }) => item.Title);
      this.setState({ messages });
    } catch (error) {
      console.error("Error fetching messages from SharePoint list:", error);
    }
  }

  public render(): React.ReactElement<IScrollProps> {
    const { messages } = this.state;
    return (
      <section className={styles.scroll}>
        <div className={styles.scrollText}>
          {messages.length > 0 ? messages.join(' | ') : "Loading messages..."}
        </div>
      </section>
    );
  }
}
