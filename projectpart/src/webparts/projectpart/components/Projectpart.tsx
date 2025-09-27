// import * as React from 'react';
// import styles from './Projectpart.module.scss';
// import type { IProjectpartProps } from './IProjectpartProps';


// export default class Projectpart extends React.Component<IProjectpartProps> {
//   public render(): React.ReactElement<IProjectpartProps> {


//     return (
//       <section >
        
//       </section>
//     );
//   }
// }


// import * as React from 'react';
// import styles from './Projectpart.module.scss';
// import type { IProjectpartProps } from './IProjectpartProps';

// export default class Projectpart extends React.Component<IProjectpartProps> {

//   private handleNavigation = (url: string): void => {
//     window.location.href = url;
//   };

//   public render(): React.ReactElement<IProjectpartProps> {
//     return (
//       <section className={styles.projectpartContainer}>
//         <div className={styles.menuItem} title="Menu Icon">
//           ☰
//         </div>
//         <div className={styles.menu}>
//           <span onClick={() => this.handleNavigation("https://yourtenant.sharepoint.com/sites/yoursite/Employees")}>Employees</span>
//           <span onClick={() => this.handleNavigation("https://yourtenant.sharepoint.com/sites/yoursite/Documents")}>Documents</span>
//           <span onClick={() => this.handleNavigation("https://yourtenant.sharepoint.com/sites/yoursite/Files")}>Files</span>
//           <span onClick={() => this.handleNavigation("https://yourtenant.sharepoint.com/sites/yoursite/Data")}>Data</span>
//           <span onClick={() => this.handleNavigation("https://yourtenant.sharepoint.com/sites/yoursite/CompleteFiles")}>Complete Files</span>
//           <span onClick={() => this.handleNavigation("https://yourtenant.sharepoint.com/sites/yoursite/Folder")}>Folder</span>
//         </div>
//       </section>
//     );
//   }
// }


import * as React from 'react';
import styles from './Projectpart.module.scss';
import type { IProjectpartProps } from './IProjectpartProps';

interface IProjectpartState {
  isOpen: boolean;
}

export default class Projectpart extends React.Component<IProjectpartProps, IProjectpartState> {
  constructor(props: IProjectpartProps) {
    super(props);
    this.state = {
      isOpen: false
    };
  }

  private toggleDropdown = (): void => {
    this.setState(prev => ({ isOpen: !prev.isOpen }));
  };

  private handleNavigation = (url: string): void => {
    window.location.href = url;
  };

  public render(): React.ReactElement<IProjectpartProps> {
    return (
      <div className={styles.container}>
        <div className={styles.iconSection}>
          <div className={styles.dropdownIcon} onClick={this.toggleDropdown} title="Open Menu">
          ▼
          </div>

          {this.state.isOpen && (
            <div className={styles.dropdownMenu}>
              <div onClick={() => this.handleNavigation("https://sf71.sharepoint.com/sites/FYIairline/SitePages/Documents.aspx")}>Result</div>
              <div onClick={() => this.handleNavigation("https://sf71.sharepoint.com/sites/FYIairline/SitePages/Documents.aspx")}>Complete</div>
              <div onClick={() => this.handleNavigation("https://sf71.sharepoint.com/sites/FYIairline/SitePages/Documents.aspx")}>Pending</div>
              <div onClick={() => this.handleNavigation("https://sf71.sharepoint.com/sites/FYIairline/SitePages/Documents.aspx")}>Closed</div>
            </div>
          )}
        </div>

        <div className={styles.verticalMenu}>
          <div onClick={() => this.handleNavigation("https://sf71.sharepoint.com/sites/FYIairline/SitePages/Documents.aspx")}>Documents</div>
          <div onClick={() => this.handleNavigation("https://sf71.sharepoint.com/sites/FYIairline/SitePages/Documents.aspx")}>Folders</div>
          <div onClick={() => this.handleNavigation("https://sf71.sharepoint.com/sites/FYIairline/SitePages/Documents.aspx")}>Files</div>
          <div onClick={() => this.handleNavigation("https://sf71.sharepoint.com/sites/FYIairline/SitePages/Documents.aspx")}>Total Files</div>
          <div onClick={() => this.handleNavigation("https://sf71.sharepoint.com/sites/FYIairline/SitePages/Documents.aspx")}>Complete Files</div>
          <div onClick={() => this.handleNavigation("https://sf71.sharepoint.com/sites/FYIairline/SitePages/Documents.aspx")}>Total Files</div>
          <div onClick={() => this.handleNavigation("https://sf71.sharepoint.com/sites/FYIairline/SitePages/Documents.aspx")}>Complete Files</div>
          <div onClick={() => this.handleNavigation("https://sf71.sharepoint.com/sites/FYIairline/SitePages/Documents.aspx")}>Total Files</div>
          
        </div>
      </div>
    );
  }
}
