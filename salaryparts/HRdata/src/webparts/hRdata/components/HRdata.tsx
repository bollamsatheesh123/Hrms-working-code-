// import * as React from 'react';
// import styles from './HRdata.module.scss';
// import type { IHRdataProps } from './IHRdataProps';


// export default class HRdata extends React.Component<IHRdataProps> {
//   public render(): React.ReactElement<IHRdataProps> {
//     const {
      
//     } = this.props;

//     return (
//       <section >
        
//       </section>
//     );
//   }
// }

import * as React from 'react';
import styles from './HRdata.module.scss';
import type { IHRdataProps } from './IHRdataProps';

export default class HRdata extends React.Component<IHRdataProps> {
  private handleClick = (): void => {
    window.open(
      "https://sf71.sharepoint.com/sites/govtsite/Lists/Salary%20monthly/AllItems.aspx",
      "_blank"
    );
  };

  public render(): React.ReactElement<IHRdataProps> {
    const { displayName, jobTitle } = this.props;
    const isHR = jobTitle?.toUpperCase() === "HR";

    return (
      <section className={styles.hrDataContainer}>
        {isHR ? (
          <div className={styles.marqueeWrapper} onClick={this.handleClick}>
            <div className={styles.marqueeText}>
              👔 Hello HR — You can view or update Employee Salary List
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

