// import * as React from 'react';
// import { sp } from '@pnp/sp/presets/all';
// import styles from './Styles.module.scss';
// import type { IStylesProps } from './IStylesProps';

// interface IStylesState {
//   employees: { Id: number; Title: string; Name: string; Status: string }[];
//   videoUrl: string;
//   isHovered: boolean;
// }

// export default class Styles extends React.Component<IStylesProps, IStylesState> {
//   constructor(props: IStylesProps) {
//     super(props);

//     this.state = {
//       employees: [],
//       videoUrl: '',
//       isHovered: false,
//     };
//   }

//   public async componentDidMount(): Promise<void> {
//     sp.setup({ spfxContext: this.props.context });

//     try {
//       // Fetch employees from EmployeeList
//       const employees = await sp.web.lists
//         .getByTitle('EmployeeList')
//         .items.select('Id', 'Title', 'Name', 'Status')
//         .get();

//       // Get current site serverRelativeUrl
//       const siteUrl = this.props.context.pageContext.web.serverRelativeUrl;

//       // Get latest video file from videoss library
//       const files = await sp.web
//         .getFolderByServerRelativeUrl(`${siteUrl}/videoss`)
//         .files.orderBy('TimeLastModified', false)
//         .top(1)
//         .get();

//       const videoUrl =
//         files.length > 0
//           ? `${window.location.origin}${files[0].ServerRelativeUrl}`
//           : '';

//       this.setState({ employees, videoUrl });
//     } catch (error) {
//       console.error('Error loading data:', error);
//     }
//   }

//   private _onMouseEnter = (): void => {
//     this.setState({ isHovered: true });
//   };

//   private _onMouseLeave = (): void => {
//     this.setState({ isHovered: false });
//   };

//   public render(): React.ReactElement<IStylesProps> {
//     const { employees, videoUrl, isHovered } = this.state;

//     return (
//       <section
//         className={styles.container}
//         onMouseEnter={this._onMouseEnter}
//         onMouseLeave={this._onMouseLeave}
//       >
//         {isHovered && videoUrl && (
//           <video
//             className={styles.bgVideo}
//             autoPlay
//             loop
//             muted
//             playsInline
//             preload="auto"
//           >
//             <source src={videoUrl} type="video/mp4" />
//             Your browser does not support the video tag.
//           </video>
//         )}

//         <div className={styles.overlayText}>
//           <h2>Employee List</h2>
//           {employees.length === 0 ? (
//             <p>Loading employees...</p>
//           ) : (
//             <ul>
//               {employees.map((emp) => (
//                 <li key={emp.Id}>
//                   <strong>{emp.Title}</strong> — {emp.Name} —{' '}
//                   <em>{emp.Status}</em>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       </section>
//     );
//   }
// }


import * as React from 'react';
import { sp } from '@pnp/sp/presets/all';
import styles from './Styles.module.scss';
import type { IStylesProps } from './IStylesProps';

interface IStylesState {
  employees: { Id: number; Title: string; Name: string; Status: string }[];
  videoUrl: string;
  isHovered: boolean;
}

export default class Styles extends React.Component<IStylesProps, IStylesState> {
  constructor(props: IStylesProps) {
    super(props);
    this.state = {
      employees: [],
      videoUrl: '',
      isHovered: false
    };
  }

  public async componentDidMount(): Promise<void> {
    sp.setup({ spfxContext: this.props.context });

    try {
      const employees = await sp.web.lists
        .getByTitle('EmployeeList')
        .items.select('Id', 'Title', 'Name', 'Status')
        .get();

      const siteUrl = this.props.context.pageContext.web.serverRelativeUrl;
      const files = await sp.web
        .getFolderByServerRelativeUrl(`${siteUrl}/videoss`)
        .files.orderBy('TimeLastModified', false)
        .top(1)
        .get();

      const videoUrl = files.length > 0
        ? `${window.location.origin}${files[0].ServerRelativeUrl}`
        : '';

      this.setState({ employees, videoUrl });
    } catch (error) {
      console.error('Error loading data:', error);
    }

    document.addEventListener('mousemove', this._createNeonParticle);
  }

  public componentWillUnmount(): void {
    document.removeEventListener('mousemove', this._createNeonParticle);
  }

  private _onMouseEnter = (): void => {
    this.setState({ isHovered: true });
  };

  private _onMouseLeave = (): void => {
    this.setState({ isHovered: false });
  };

  private _createNeonParticle = (e: MouseEvent): void => {
    const particle = document.createElement('div');
    particle.className = styles.neonParticle;
    particle.style.left = `${e.clientX}px`;
    particle.style.top = `${e.clientY}px`;
    document.body.appendChild(particle);

    setTimeout(() => {
      particle.remove();
    }, 800);
  };

  public render(): React.ReactElement<IStylesProps> {
    const { employees, videoUrl, isHovered } = this.state;

    return (
      <section
        className={`${styles.container} ${isHovered ? styles.hoverEffect : ''}`}
        onMouseEnter={this._onMouseEnter}
        onMouseLeave={this._onMouseLeave}
      >
        {isHovered && videoUrl && (
          <video className={styles.bgVideo} autoPlay loop muted playsInline>
            <source src={videoUrl} type="video/mp4" />
          </video>
        )}

        <div className={styles.overlayText}>
          <h2>Employee List</h2>
          {employees.length === 0 ? (
            <p>Loading employees...</p>
          ) : (
            <table className={styles.employeeTable}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Name</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {employees.map(emp => (
                  <tr key={emp.Id}>
                    <td>{emp.Id}</td>
                    <td>{emp.Title}</td>
                    <td>{emp.Name}</td>
                    <td>{emp.Status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    );
  }
}
