// import * as React from 'react';
// import styles from './HelloWorld.module.scss';
// import type { IHelloWorldProps } from './IHelloWorldProps';
// //import { escape } from '@microsoft/sp-lodash-subset';

// export default class HelloWorld extends React.Component<IHelloWorldProps> {
//   public render(): React.ReactElement<IHelloWorldProps> {
//     const {
      
//       isDarkTheme,
      
//       hasTeamsContext,
      
//     } = this.props;

//     return (
//       <section className={`${styles.helloWorld} ${hasTeamsContext ? styles.teams : ''}`}>
//         <div className={styles.welcome}>
//           <img alt="" src={isDarkTheme ? require('../assets/welcome-dark.png') : require('../assets/welcome-light.png')} className={styles.welcomeImage} />
          
          
          
//         </div>
//         <div>
//           <h1>Enter the below details</h1>

//         </div>
//       </section>
//     );
//   }
// }


import * as React from 'react';
import { useState } from 'react';
import { spfi, SPFx, SPFI } from "@pnp/sp";
import "@pnp/sp/webs"; // Import required for sp.web
import "@pnp/sp/lists"; // Import required for sp.web.lists
import "@pnp/sp/items"; // Import required for sp.web.lists.getByTitle(...).items
import { WebPartContext } from '@microsoft/sp-webpart-base';

import { IHelloWorldProps } from './IHelloWorldProps';

const StatusDashboard: React.FC<IHelloWorldProps> = ({ siteUrl, context }) => {
  const getSpfiInstance = (context: WebPartContext): SPFI => spfi().using(SPFx(context));
  
  // State for form inputs
  const [title, setTitle] = useState<string>('');
  const [studentName, setStudentName] = useState<string>('');
  
  // Handle form submission
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (title && studentName) {
      const sp = getSpfiInstance(context);

      try {
        // Insert the Title and Student Name into the "Incentive Approvals" list
        await sp.web.lists.getByTitle("students").items.add({
          Title: title,
          StudentName: studentName,
        });

        // Reset form fields after submission
        setTitle('');
        setStudentName('');

        alert("Student data has been added to the SharePoint list.");
      } catch (error) {
        console.error("Error inserting data into SharePoint:", error);
        alert("There was an error inserting data into SharePoint.");
      }
    } else {
      alert("Please fill in both the Title and Student Name fields.");
    }
  };

  return (
    <div>
      <h2>Incentive Approvals Form</h2>

      {/* Form to insert data into SharePoint list */}
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter Title"
            required
          />
        </div>
        <div>
          <label htmlFor="studentName">Student Name:</label>
          <input
            type="text"
            id="studentName"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Enter Student Name"
            required
          />
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default StatusDashboard;
