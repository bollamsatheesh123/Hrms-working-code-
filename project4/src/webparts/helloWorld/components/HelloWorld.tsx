// import * as React from 'react';
// import styles from './HelloWorld.module.scss';
// import type { IHelloWorldProps } from './IHelloWorldProps';
// //import { escape } from '@microsoft/sp-lodash-subset';

// export default class HelloWorld extends React.Component<IHelloWorldProps> {
//   public render(): React.ReactElement<IHelloWorldProps> {
//     const {
      
      
      
//       hasTeamsContext,
      
//     } = this.props;

//     return (
//       <section className={`${styles.helloWorld} ${hasTeamsContext ? styles.teams : ''}`}>
//         <div className={styles.welcome}>
          
          
          
//         </div>
       
//       </section>
//     );
//   }
// }



import * as React from 'react';
import styles from './HelloWorld.module.scss';
import type { IHelloWorldProps } from './IHelloWorldProps';
import { sp } from "@pnp/sp"; // Updated import
import "@pnp/sp/webs"; // Import necessary modules
import "@pnp/sp/lists"; // Import necessary modules
import "@pnp/sp/items"; // Import necessary modules

interface IState {
  jobTitle: string;
  message: string;
}

export default class HelloWorld extends React.Component<IHelloWorldProps, IState> {
  constructor(props: IHelloWorldProps) {
    super(props);
    this.state = {
      jobTitle: '',
      message: ''
    };
  }

  private handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ jobTitle: event.target.value });
  };

  private handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      await sp.web.lists.getByTitle("Your List Name").items.add({
        Title: this.state.jobTitle
      });
      this.setState({ message: 'Job title added successfully!', jobTitle: '' });
    } catch (error) {
      console.error(error);
      this.setState({ message: 'Error adding job title.' });
    }
  };

  public render(): React.ReactElement<IHelloWorldProps> {
    const { hasTeamsContext } = this.props;

    return (
      <section className={`${styles.helloWorld} ${hasTeamsContext ? styles.teams : ''}`}>
        <div className={styles.welcome}>
          <h2>Add Job Title</h2>
          <form onSubmit={this.handleSubmit}>
            <input
              type="text"
              value={this.state.jobTitle}
              onChange={this.handleChange}
              placeholder="Enter job title"
              required
            />
            <button type="submit">Add</button>
          </form>
          {this.state.message && <div>{this.state.message}</div>}
        </div>
      </section>
    );
  }
}
