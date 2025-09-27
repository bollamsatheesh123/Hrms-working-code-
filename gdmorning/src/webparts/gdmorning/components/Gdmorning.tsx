// import * as React from 'react';
// import styles from './Gdmorning.module.scss';
// import type { IGdmorningProps } from './IGdmorningProps';

// interface IGdmorningState {
//   greeting: string;
//   colorIndex: number;
// }

// export default class Gdmorning extends React.Component<IGdmorningProps, IGdmorningState> {
//   private colors: string[] = ['#FFD580', '#ff7f50']; // Green and Orange

//   constructor(props: IGdmorningProps) {
//     super(props);
//     this.state = {
//       greeting: '',
//       colorIndex: 0
//     };
//   }

//   componentDidMount() {
//     this.updateGreetingAndColor();
//     // Optional interval for auto update
//     // this.interval = setInterval(() => this.updateGreetingAndColor(), 60000);
//   }

//   componentWillUnmount() {
//     // if (this.interval) clearInterval(this.interval);
//   }

//   updateGreetingAndColor() {
//     const now = new Date();
//     const hour = now.getHours();
//     const greeting = hour < 12 ? 'Good Morning' : 'Good Afternoon';

//     this.setState(prevState => ({
//       greeting,
//       colorIndex: (prevState.colorIndex + 1) % this.colors.length
//     }));
//   }

//   render(): React.ReactElement<IGdmorningProps> {
//     const { greeting, colorIndex } = this.state;
//     const { userDisplayName } = this.props;
//     const backgroundColor = this.colors[colorIndex];

//     return (
//       <section
//         className={styles.gdmorning}
//         style={{
//           backgroundColor,
//           color: 'white',
//           padding: '20px',
//           borderRadius: '8px',
//           textAlign: 'left',
//           userSelect: 'none'
//         }}
//       >
//         <h2>{`${greeting}, ${userDisplayName}!`} welcome to the HRM portal your gateway to managing all your employee
//            services efficiently and securely </h2>
//       </section>
//     );
//   }
// }


//correct code for good morning and afternoon 


// import * as React from 'react';
// import styles from './Gdmorning.module.scss';
// import type { IGdmorningProps } from './IGdmorningProps';

// interface IGdmorningState {
//   greeting: string;
//   colorIndex: number;
// }

// export default class Gdmorning extends React.Component<IGdmorningProps, IGdmorningState> {
//   private colors: string[] = ['#FFD580', '#ff7f50']; // Yellow and orange shades

//   constructor(props: IGdmorningProps) {
//     super(props);
//     this.state = {
//       greeting: '',
//       colorIndex: 0
//     };
//   }

//   componentDidMount() {
//     this.updateGreetingAndColor();
//     // Optionally update greeting every minute
//     // this.interval = setInterval(() => this.updateGreetingAndColor(), 60000);
//   }

//   componentWillUnmount() {
//     // if (this.interval) clearInterval(this.interval);
//   }

//   updateGreetingAndColor() {
//     const now = new Date();
//     const hour = now.getHours();
//     const greeting = hour < 12 ? 'Good Morning' : 'Good Afternoon';

//     this.setState(prevState => ({
//       greeting,
//       colorIndex: (prevState.colorIndex + 1) % this.colors.length
//     }));
//   }

//   render(): React.ReactElement<IGdmorningProps> {
//     const { greeting, colorIndex } = this.state;
//     const { userDisplayName } = this.props;
//     const backgroundColor = this.colors[colorIndex];

//     const fullMessage = `${greeting}, ${userDisplayName}! Welcome to the HRMS portal — your gateway to managing all your employee services efficiently and securely.`;

//     return (
//       <section
//         className={styles.gdmorning}
//         style={{
//           backgroundColor,
//           color: 'white',
//           padding: '20px',
//           borderRadius: '8px',
//           textAlign: 'left',
//           userSelect: 'none',
//           overflow: 'hidden'
//         }}
//       >
//         <div className={styles.marqueeContainer}>
//           <div className={styles.marqueeTrack}>
//             <h2 className={styles.marqueeText}>{fullMessage}</h2>
//             <h2 className={styles.marqueeText}>{fullMessage}</h2> {/* Repeated for seamless loop */}
//           </div>
//         </div>
//       </section>
//     );
//   }
// }


// this code is for good morning , evining ,afternoon respective time 

import * as React from 'react';
import styles from './Gdmorning.module.scss';
import type { IGdmorningProps } from './IGdmorningProps';

interface IGdmorningState {
  greeting: string;
  colorIndex: number;
}

export default class Gdmorning extends React.Component<IGdmorningProps, IGdmorningState> {
  private colors: string[] = ['#FFD580', '#ff7f50']; // Yellow and orange shades

  constructor(props: IGdmorningProps) {
    super(props);
    this.state = {
      greeting: '',
      colorIndex: 0
    };
  }

  componentDidMount() {
    this.updateGreetingAndColor();
    // Optionally update greeting every minute
    // this.interval = setInterval(() => this.updateGreetingAndColor(), 60000);
  }

  componentWillUnmount() {
    // if (this.interval) clearInterval(this.interval);
  }

  updateGreetingAndColor() {
    const now = new Date();
    const hour = now.getHours();

    let greeting = '';
    if (hour < 12) {
      greeting = 'Good Morning';
    } else if (hour < 17) { // 12 PM - 4:59 PM
      greeting = 'Good Afternoon';
    } else { // 5 PM onwards
      greeting = 'Good Evening';
    }

    this.setState(prevState => ({
      greeting,
      colorIndex: (prevState.colorIndex + 1) % this.colors.length
    }));
  }

  render(): React.ReactElement<IGdmorningProps> {
    const { greeting, colorIndex } = this.state;
    const { userDisplayName } = this.props;
    const backgroundColor = this.colors[colorIndex];

    const fullMessage = `${greeting}, ${userDisplayName}! Welcome to the HRMS portal — your gateway to managing all your employee services efficiently and securely.`;

    return (
      <section
        className={styles.gdmorning}
        style={{
          backgroundColor,
          color: 'white',
          padding: '20px',
          borderRadius: '8px',
          textAlign: 'left',
          userSelect: 'none',
          overflow: 'hidden'
        }}
      >
        <div className={styles.marqueeContainer}>
          <div className={styles.marqueeTrack}>
            <h2 className={styles.marqueeText}>{fullMessage}</h2>
            <h2 className={styles.marqueeText}>{fullMessage}</h2> {/* Repeated for seamless loop */}
          </div>
        </div>
      </section>
    );
  }
}
