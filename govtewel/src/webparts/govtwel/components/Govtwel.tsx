// import * as React from 'react';
// import styles from './Govtwel.module.scss';
// import type { IGovtwelProps } from './IGovtwelProps';

// export default class Govtwel extends React.Component<IGovtwelProps> {
//   public render(): React.ReactElement<IGovtwelProps> {
//     const { userDisplayName } = this.props;

//     return (
//       <section className={styles.govtwel}>
//         <div className={styles.container}>
//           <h2 className={styles.welcomeMessage}>
//             Welcome, {userDisplayName}!  to the HRM Portal — your gateway to managing all your employee services efficiently and securely.
//           </h2>
//         </div>
//       </section>
//     );
//   }
// }


// import * as React from 'react';
// import styles from './Govtwel.module.scss';
// import type { IGovtwelProps } from './IGovtwelProps';

// export default class Govtwel extends React.Component<IGovtwelProps> {
//   public render(): React.ReactElement<IGovtwelProps> {
//     const { userDisplayName } = this.props;

//     const message = `Welcome, ${userDisplayName}! to the HRM Portal — your gateway to managing all your employee services efficiently and securely...`;

//     return (
//       <section className={styles.govtwel}>
//         <div className={styles.container}>
//           {/* Duplicate the message for seamless scrolling */}
//           <h2 className={styles.welcomeMessage}>
//             {message}&nbsp;&nbsp;&nbsp;{message}
//           </h2>
//         </div>
//       </section>
//     );
//   }
// }


// import * as React from 'react';
// import styles from './Govtwel.module.scss';
// import type { IGovtwelProps } from './IGovtwelProps';

// export default class Govtwel extends React.Component<IGovtwelProps> {
//   public render(): React.ReactElement<IGovtwelProps> {
//     const { userDisplayName } = this.props;

//     const message = `Welcome, ${userDisplayName}! to the HRM Portal — your gateway to managing all your employee services efficiently and securely...`;

//     return (
//       <section className={styles.govtwel}>
//         <div className={styles.marquee}>
//           <p className={styles.message}>
//             {message}&nbsp;&nbsp;&nbsp;{message}&nbsp;&nbsp;&nbsp;{message}
//           </p>
//         </div>
//       </section>
//     );
//   }
// }


import * as React from 'react';
import styles from './Govtwel.module.scss';
import type { IGovtwelProps } from './IGovtwelProps';

export default class Govtwel extends React.Component<IGovtwelProps> {
  public render(): React.ReactElement<IGovtwelProps> {
    const { userDisplayName } = this.props;

    const message = `Welcome, ${userDisplayName}! to the HRM Portal — your gateway to managing all your employee services efficiently and securely...`;

    return (
      <section className={styles.govtwel}>
        <div className={styles.marquee}>
          <p className={styles.message}>
            <span className={styles.color1}>{message}</span>
            &nbsp;&nbsp;&nbsp;
            <span className={styles.color2}>{message}</span>
            &nbsp;&nbsp;&nbsp;
            <span className={styles.color1}>{message}</span>
          </p>
        </div>
      </section>
    );
  }
}
