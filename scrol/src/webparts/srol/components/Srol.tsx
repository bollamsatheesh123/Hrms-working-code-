// import * as React from 'react';
// import styles from './Srol.module.scss';
// import { ISrolProps } from './ISrolProps';
// import { sp } from "@pnp/sp/presets/all";

// export interface ISrolState {
//   messages: string[];
// }

// export default class Srol extends React.Component<ISrolProps, ISrolState> {
//   constructor(props: ISrolProps) {
//     super(props);
//     this.state = {
//       messages: []
//     };
//   }

//   public componentDidMount(): void {
//     this.loadMessages();
//   }

//   private loadMessages(): void {
//     // TODO: Replace 'Title' with your actual internal field name for messages!
//     const internalFieldName = "message"; // Change this after you confirm your internal field name

//     sp.web.lists.getByTitle(this.props.listName).items.select(internalFieldName).get()
//       .then(items => {
//         const messages = items.map(item => item[internalFieldName]);
//         this.setState({ messages });
//       })
//       .catch(err => {
//         console.error("Error loading messages:", err);
//       });
//   }

//   public render(): React.ReactElement<ISrolProps> {
//     const { messages } = this.state;

//     return (
//       <div className={styles.marqueeWrapper}>
//         <div className={styles.marquee}>
//           <span>{messages.join(' ❖ ')}</span>
//         </div>
//       </div>
//     );
//   }
// }


import * as React from 'react';
import styles from './Srol.module.scss';
import { ISrolProps } from './ISrolProps';
import { sp } from "@pnp/sp/presets/all";

export interface ISrolState {
  messages: string[];
}

export default class Srol extends React.Component<ISrolProps, ISrolState> {
  constructor(props: ISrolProps) {
    super(props);
    this.state = {
      messages: []
    };
  }

  public componentDidMount(): void {
    this.loadMessages();
  }

  private loadMessages(): void {
    const internalFieldName = "message"; // change to your actual message field internal name if needed

    sp.web.lists.getByTitle(this.props.listName)
      .items.select(internalFieldName)
      .orderBy("Created", false) // descending: newest first
      .top(1)                   // only the latest message
      .get()
      .then(items => {
        const messages = items.length > 0 ? [items[0][internalFieldName]] : [];
        this.setState({ messages });
      })
      .catch(console.error);
  }

  public render(): React.ReactElement<ISrolProps> {
    const { messages } = this.state;
    const messageText = messages.length > 0 ? messages[0] : "No messages found";

    return (
      <div className={styles.marqueeWrapper}>
        <div className={styles.marquee}>
          <span aria-hidden="true">{messageText}</span>
          <span aria-hidden="true">{messageText}</span>
        </div>
      </div>
    );
  }
}
