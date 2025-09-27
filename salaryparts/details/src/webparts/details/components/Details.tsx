
import * as React from 'react';
import styles from './Details.module.scss';
import type { IDetailsProps } from './IDetailsProps';

export default class Details extends React.Component<IDetailsProps> {
  private handleClick = (): void => {
    window.open(
      "https://sf71.sharepoint.com/sites/govtsite/Lists/Salary%20monthly/AllItems.aspx",
      "_blank"
    );
  };

  public render(): React.ReactElement<IDetailsProps> {
    const { displayName, jobTitle } = this.props;
    const isManager = jobTitle?.toUpperCase() === "MANAGER";

    return (
      <section className={styles.detailsContainer}>
        {isManager ? (
          <div className={styles.marqueeWrapper} onClick={this.handleClick}>
            <div className={styles.marqueeText}>
              👔 Hello Manager Sir — You can view or update Employee Salary List
            </div>
          </div>
        ) : (
          <div className={styles.marqueeWrapper}>
            <div className={styles.marqueeText}>
              👋 Hello, {displayName} — You received your payslips successfully. Thank you for visiting!
            </div>
          </div>
        )}
      </section>
    );
  }
}
