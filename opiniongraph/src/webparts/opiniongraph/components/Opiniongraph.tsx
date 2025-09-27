// import * as React from 'react';
// import styles from './Opiniongraph.module.scss';
// import type { IOpiniongraphProps } from './IOpiniongraphProps';
// import { sp } from '@pnp/sp/presets/all';
// import { Doughnut } from 'react-chartjs-2';
// import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

// ChartJS.register(ArcElement, Tooltip, Legend);

// type ChoiceType = 'Yes' | 'No' | 'Maybe';

// export interface IOpiniongraphState {
//   counts: Record<ChoiceType, number>;
//   total: number;
// }

// const CHOICE_FIELD_NAME = 'ChoiceField'; // Replace this with your actual internal field name

// export default class Opiniongraph extends React.Component<IOpiniongraphProps, IOpiniongraphState> {
//   constructor(props: IOpiniongraphProps) {
//     super(props);
//     this.state = {
//       counts: {
//         Yes: 0,
//         No: 0,
//         Maybe: 0,
//       },
//       total: 0,
//     };
//   }

//   public async componentDidMount(): Promise<void> {
//     try {
//       const items: any[] = await sp.web.lists
//         .getByTitle('Opinionemp')
//         .items.select(CHOICE_FIELD_NAME)();

//       const counts: Record<ChoiceType, number> = {
//         Yes: 0,
//         No: 0,
//         Maybe: 0,
//       };
//       let total = 0;

//       items.forEach(item => {
//         const choice = item[CHOICE_FIELD_NAME] as ChoiceType;
//         if (choice in counts) {
//           counts[choice]++;
//           total++;
//         }
//       });

//       this.setState({ counts, total });
//     } catch (error) {
//       console.error('Error fetching SharePoint list items:', error);
//     }
//   }

//   public render(): React.ReactElement<IOpiniongraphProps> {
//     const { counts, total } = this.state;

//     const data = {
//       labels: ['Yes', 'No', 'Maybe'],
//       datasets: [
//         {
//           data: [counts.Yes, counts.No, counts.Maybe],
//           backgroundColor: ['#36A2EB', '#FF6384', '#FFCE56'],
//           borderWidth: 1,
//         },
//       ],
//     };

//     const options = {
//       plugins: {
//         legend: {
//           position: 'bottom' as const, // ✅ fixed type error
//         },
//         tooltip: {
//           enabled: true,
//         },
//       },
//       cutout: '70%', // For doughnut center
//     };

//     return (
//       <section className={styles.opiniongraph}>
//         <div style={{ position: 'relative', width: '300px', margin: '0 auto' }}>
//           <Doughnut data={data} options={options} />
//           <div
//             style={{
//               position: 'absolute',
//               top: '50%',
//               left: '50%',
//               transform: 'translate(-50%, -50%)',
//               fontSize: '20px',
//               fontWeight: 'bold',
//             }}
//           >
//             {total}
//           </div>
//         </div>
//       </section>
//     );
//   }
// }


import * as React from 'react';
import styles from './Opiniongraph.module.scss';
import type { IOpiniongraphProps } from './IOpiniongraphProps';
import { sp } from '@pnp/sp/presets/all';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

type ChoiceType = 'Yes' | 'No' | 'Maybe';

export interface IOpiniongraphState {
  counts: Record<ChoiceType, number>;
  total: number;
  loading: boolean;
  error: string | null;
}

const CHOICE_FIELD_NAME = 'ChoiceField'; // Replace with your internal field name

export default class Opiniongraph extends React.Component<IOpiniongraphProps, IOpiniongraphState> {
  constructor(props: IOpiniongraphProps) {
    super(props);
    this.state = {
      counts: {
        Yes: 0,
        No: 0,
        Maybe: 0,
      },
      total: 0,
      loading: true,
      error: null,
    };
  }

  public async componentDidMount(): Promise<void> {
    try {
      const items: any[] = await sp.web.lists
        .getByTitle('Opinionemp')
        .items.select(CHOICE_FIELD_NAME)();

      const counts: Record<ChoiceType, number> = {
        Yes: 0,
        No: 0,
        Maybe: 0,
      };
      let total = 0;

      items.forEach(item => {
        const choice = item[CHOICE_FIELD_NAME] as ChoiceType;
        if (choice in counts) {
          counts[choice]++;
          total++;
        }
      });

      this.setState({ counts, total, loading: false });
    } catch (error) {
      console.error('Error fetching SharePoint list items:', error);
      this.setState({ error: 'Failed to load data.', loading: false });
    }
  }

  public render(): React.ReactElement<IOpiniongraphProps> {
    const { counts, total, loading, error } = this.state;

    const data = {
      labels: ['Yes', 'No', 'Maybe'],
      datasets: [
        {
          data: [counts.Yes, counts.No, counts.Maybe],
          backgroundColor: ['#36A2EB', '#FF6384', '#FFCE56'],
          borderWidth: 1,
        },
      ],
    };

    const options = {
      plugins: {
        legend: {
          position: 'bottom' as const,
        },
        tooltip: {
          enabled: true,
        },
      },
      cutout: '70%',
    };

    return (
      <section className={styles.opiniongraph}>
         <h1 className={styles.heading}>opinion status</h1>
        {loading ? (
          
          <div style={{ textAlign: 'center', padding: '20px' }}>Loading...</div>
        ) : error ? (
          <div style={{ color: 'red', textAlign: 'center', padding: '20px' }}>{error}</div>
        ) : (
          <div style={{ position: 'relative', width: '300px', margin: '0 auto' }}>
            <Doughnut data={data} options={options} />
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                fontSize: '1.2rem',
                fontWeight: 600,
                color: '#333',
                textAlign: 'center',
              }}
            >
              <div>Total {total}</div>
              
            </div>
          </div>
        )}
      </section>
    );
  }
}

