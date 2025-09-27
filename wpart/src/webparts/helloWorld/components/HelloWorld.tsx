// import * as React from 'react';
// //import styles from './HelloWorld.module.scss';
// import type { IHelloWorldProps } from './IHelloWorldProps';
// //import { escape } from '@microsoft/sp-lodash-subset';

// export default class HelloWorld extends React.Component<IHelloWorldProps> {
//   public render(): React.ReactElement<IHelloWorldProps> {


//     return (
//       <section >
        
//       </section>
//     );
//   }
// }

// import * as React from 'react';
// import { IHelloWorldProps } from './IHelloWorldProps';
// import { sp } from '@pnp/sp/presets/all';
// import { Stack, Text } from '@fluentui/react';

// interface IHelloWorldState {
//   pendingCount: number;
//   completeCount: number;
//   rejectedCount: number;
//   message: string;
// }

// export default class HelloWorld extends React.Component<IHelloWorldProps, IHelloWorldState> {
//   constructor(props: IHelloWorldProps) {
//     super(props);
//     this.state = {
//       pendingCount: 0,
//       completeCount: 0,
//       rejectedCount: 0,
//       message: ''
//     };

//     sp.setup({
//       spfxContext: this.props.context
//     });
//   }

//   public componentDidMount(): void {
//     this.getStatusCounts();
//   }

//   private getStatusCounts = async (): Promise<void> => {
//     try {
//       const items = await sp.web.lists.getByTitle(this.props.ListName).items.select('Status').get();

//       let pendingCount = 0;
//       let completeCount = 0;
//       let rejectedCount = 0;

//       items.forEach((item: any) => {
//         switch (item.Status) {
//           case 'Pending':
//             pendingCount++;
//             break;
//           case 'Complete':
//             completeCount++;
//             break;
//           case 'Rejected':
//             rejectedCount++;
//             break;
//         }
//       });

//       this.setState({ pendingCount, completeCount, rejectedCount });
//     } catch (error) {
//       console.error('Error:', error);
//       this.setState({ message: 'Error fetching data from SharePoint list.' });
//     }
//   };

//   private cardStyle: React.CSSProperties = {
//     border: '1px solid #ddd',
//     borderRadius: 8,
//     padding: 16,
//     marginBottom: 16,
//     backgroundColor: '#ffffff',
//     boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
//   };

//   public render(): React.ReactElement<IHelloWorldProps> {
//     return (
//       <section style={{ padding: 20, maxWidth: 600, margin: '0 auto' }}>
//         <Text variant="xLarge">Status Overview</Text>

//         <Stack style={this.cardStyle}>
//           <Text variant="large">Pending</Text>
//           <Text>{this.state.pendingCount}</Text>
//         </Stack>

//         <Stack style={this.cardStyle}>
//           <Text variant="large">Complete</Text>
//           <Text>{this.state.completeCount}</Text>
//         </Stack>

//         <Stack style={this.cardStyle}>
//           <Text variant="large">Reject</Text>
//           <Text>{this.state.rejectedCount}</Text>
//         </Stack>

//         {this.state.message && (
//           <Text style={{ color: 'red' }}>{this.state.message}</Text>
//         )}
//       </section>
//     );
//   }
// }



import * as React from 'react';
import { IHelloWorldProps } from './IHelloWorldProps';
import { sp } from '@pnp/sp/presets/all';
import { Stack, Text } from '@fluentui/react';

interface IHelloWorldState {
  pendingCount: number;
  completeCount: number;
  rejectedCount: number;
  message: string;
}

export default class HelloWorld extends React.Component<IHelloWorldProps, IHelloWorldState> {
  constructor(props: IHelloWorldProps) {
    super(props);
    this.state = {
      pendingCount: 0,
      completeCount: 0,
      rejectedCount: 0,
      message: ''
    };

    sp.setup({
      spfxContext: this.props.context
    });
  }

  public componentDidMount(): void {
    this.getStatusCounts();
  }

  private getStatusCounts = async (): Promise<void> => {
    try {
      const items = await sp.web.lists.getByTitle(this.props.ListName).items.select('Status').get();

      let pendingCount = 0;
      let completeCount = 0;
      let rejectedCount = 0;

      items.forEach((item: any) => {
        switch (item.Status?.toLowerCase()) {
          case 'pending':
            pendingCount++;
            break;
          case 'complete':
            completeCount++;
            break;
          case 'rejected':
            rejectedCount++;
            break;
        }
      });

      this.setState({ pendingCount, completeCount, rejectedCount });
    } catch (error) {
      console.error('Error:', error);
      this.setState({ message: 'Error fetching data from SharePoint list.' });
    }
  };

  private getCardStyle = (color: string): React.CSSProperties => ({
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
    backgroundColor: color,
    color: '#fff',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    transform: 'scale(1)',
  });


  public render(): React.ReactElement<IHelloWorldProps> {
    return (
      <section style={{ padding: 20, maxWidth: 600, margin: '0 auto' }}>
        <Text variant="xLarge" style={{ marginBottom: 20 }}>Status Overview</Text>

        {/* Pending */}
        <Stack
          style={this.getCardStyle('#fbbc04')}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.03)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          <Text variant="large">Pending files</Text>
          <Text variant="xxLarge">{this.state.pendingCount}</Text>
        </Stack>

        {/* Complete */}
        <Stack
          style={this.getCardStyle('#34a853')}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.03)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          <Text variant="large">Complete files</Text>
          <Text variant="xxLarge">{this.state.completeCount}</Text>
        </Stack>

        {/* Rejected */}
        <Stack
          style={this.getCardStyle('#ea4335')}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.03)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          <Text variant="large">Rejected files</Text>
          <Text variant="xxLarge">{this.state.rejectedCount}</Text>
        </Stack>

        {this.state.message && (
          <Text style={{ color: 'red', marginTop: 10 }}>{this.state.message}</Text>
        )}
      </section>
    );
  }
}
