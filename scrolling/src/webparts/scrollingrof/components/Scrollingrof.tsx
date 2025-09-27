import * as React from 'react';
import styles from './Scrollingrof.module.scss';
import type { IScrollingrofProps } from './IScrollingrofProps';

export default class Scrollingrof extends React.Component<IScrollingrofProps> {
  public render(): React.ReactElement<IScrollingrofProps> {
    const { message } = this.props;

    return (
      <section className={styles.scrollerContainer}>
        <div className={styles.scrollText}>
          {message}
        </div>
      </section>
    );
  }
}
