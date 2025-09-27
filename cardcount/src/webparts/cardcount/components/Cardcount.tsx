// import * as React from 'react';
// import styles from './Cardcount.module.scss';
// import { sp } from '@pnp/sp/presets/all';
// import { ICardcountProps } from './ICardcountProps';

// // Define the status keys as a type
// type StatusKey = 'OPEN_REQUEST' | 'ONHOLD_REQUEST' | 'CLOSED_REQUEST' | 'ONHOLD_TASK' | 'PENDING_TASK' | 'CLOSED_TASK';

// export interface ICardcountState {
//   taskCounts: Record<StatusKey, number>;
//   isLoading: boolean;
// }

// export default class Cardcount extends React.Component<ICardcountProps, ICardcountState> {
//   constructor(props: ICardcountProps) {
//     super(props);
//     this.state = {
//       taskCounts: {
//         OPEN_REQUEST: 0,
//         ONHOLD_REQUEST: 0,
//         CLOSED_REQUEST: 0,
//         ONHOLD_TASK: 0,
//         PENDING_TASK: 0,
//         CLOSED_TASK: 0,
//       },
//       isLoading: true,
//     };
//   }

//   // Fetch task counts when the component mounts
//   public componentDidMount() {
//     this.fetchTaskCounts();
//   }

//   private async fetchTaskCounts(): Promise<void> {
//     try {
//       // Fetch items from the ProductList SharePoint list
//       const results = await sp.web.lists.getByTitle('ProductList').items.select('Status').get();

//       // Initialize task counts with zero for each status
//       const statusCounts: Record<StatusKey, number> = {
//         OPEN_REQUEST: 0,
//         ONHOLD_REQUEST: 0,
//         CLOSED_REQUEST: 0,
//         ONHOLD_TASK: 0,
//         PENDING_TASK: 0,
//         CLOSED_TASK: 0,
//       };

//       // Count the occurrences of each status
//       results.forEach((item) => {
//         const status = item.Status as StatusKey;  // Type casting to StatusKey
//         if (statusCounts[status] !== undefined) {
//           statusCounts[status]++;
//         }
//       });

//       // Update the state with the task counts
//       this.setState({
//         taskCounts: statusCounts,
//         isLoading: false,
//       });
//     } catch (error) {
//       console.error('Error fetching task counts:', error);
//       this.setState({ isLoading: false });
//     }
//   }

//   public render(): React.ReactElement<ICardcountProps> {
//     const { taskCounts, isLoading } = this.state;

//     return (
//       <div className={styles.cardContainer}>
//         {isLoading ? (
//           <div>Loading...</div>
//         ) : (
//           <>
//             <div className={styles.card}>
//               <h3>OPEN REQUEST</h3>
//               <p>{taskCounts.OPEN_REQUEST}</p>
//             </div>
//             <div className={styles.card}>
//               <h3>ONHOLD REQUEST</h3>
//               <p>{taskCounts.ONHOLD_REQUEST}</p>
//             </div>
//             <div className={styles.card}>
//               <h3>CLOSED REQUEST</h3>
//               <p>{taskCounts.CLOSED_REQUEST}</p>
//             </div>
//             <div className={styles.card}>
//               <h3>ONHOLD TASK</h3>
//               <p>{taskCounts.ONHOLD_TASK}</p>
//             </div>
//             <div className={styles.card}>
//               <h3>PENDING TASK</h3>
//               <p>{taskCounts.PENDING_TASK}</p>
//             </div>
//             <div className={styles.card}>
//               <h3>CLOSED TASK</h3>
//               <p>{taskCounts.CLOSED_TASK}</p>
//             </div>
//           </>
//         )}
//       </div>
//     );
//   }
// }


import * as React from 'react';
import styles from './Cardcount.module.scss';
import { ICardcountProps } from './ICardcountProps';
import { sp } from '@pnp/sp/presets/all';

type StatusKey = 'OPEN_REQUEST' | 'ONHOLD_REQUEST' | 'CLOSED_REQUEST' | 'ONHOLD_TASK' | 'PENDING_TASK' | 'CLOSED_TASK';

interface ICardcountState {
  taskCounts: Record<StatusKey, number>;
  isLoading: boolean;
}

export default class Cardcount extends React.Component<ICardcountProps, ICardcountState> {
  constructor(props: ICardcountProps) {
    super(props);
    this.state = {
      taskCounts: {
        OPEN_REQUEST: 0,
        ONHOLD_REQUEST: 0,
        CLOSED_REQUEST: 0,
        ONHOLD_TASK: 0,
        PENDING_TASK: 0,
        CLOSED_TASK: 0,
      },
      isLoading: true,
    };
  }

  public componentDidMount() {
    this.fetchTaskCounts();
  }

  private async fetchTaskCounts(): Promise<void> {
    try {
      const items = await sp.web.lists.getByTitle(this.props.listName).items.select("Status").get();

      const counts: Record<StatusKey, number> = {
        OPEN_REQUEST: 0,
        ONHOLD_REQUEST: 0,
        CLOSED_REQUEST: 0,
        ONHOLD_TASK: 0,
        PENDING_TASK: 0,
        CLOSED_TASK: 0,
      };

      items.forEach(item => {
        const status = item.Status?.replace(/\s/g, '_').toUpperCase() as StatusKey;
        if (counts[status] !== undefined) {
          counts[status]++;
        }
      });

      this.setState({ taskCounts: counts, isLoading: false });
    } 
    catch (error)   
     {
      console.error("Error fetching data: ", error);
      this.setState({ isLoading: false });
    }
  }

  public render(): React.ReactElement<ICardcountProps> {
    const { taskCounts, isLoading } = this.state;

    return (
      <div className={styles.cardContainer}>
        
        {isLoading ? <div>Loading...</div> : (
          <>
          
            <div className={`${styles.card} ${styles.openRequest}`}>
              <h3>OPEN REQUEST</h3>
              <p>{taskCounts.OPEN_REQUEST}</p>
            </div>
            <div className={`${styles.card} ${styles.onholdRequest}`}>
              <h3>ONHOLD REQUEST</h3>
              <p>{taskCounts.ONHOLD_REQUEST}</p>
            </div>
            <div className={`${styles.card} ${styles.closedRequest}`}>
              <h3>CLOSED REQUEST</h3>
              <p>{taskCounts.CLOSED_REQUEST}</p>
            </div>
            <div className={`${styles.card} ${styles.onholdTask}`}>
              <h3>ONHOLD TASK</h3>
              <p>{taskCounts.ONHOLD_TASK}</p>
            </div>
            <div className={`${styles.card} ${styles.pendingTask}`}>
              <h3>PENDING TASK</h3>
              <p>{taskCounts.PENDING_TASK}</p>
            </div>
            <div className={`${styles.card} ${styles.closedTask}`}>
              <h3>CLOSED TASK</h3>
              <p>{taskCounts.CLOSED_TASK}</p>
            </div>
            
          </>
        )}
        
      </div>
      
    );
  }
}
