// import * as React from 'react';
// import styles from './Imagebg.module.scss';
// import { sp } from '@pnp/sp/presets/all';
// import type { IImagebgProps } from './IImagebgProps';

// interface IImageItem {
//   Title: string;
//   ImageUrl: { Url: string }; // 👈 If using hyperlink field
// }

// interface IImagebgState {
//   items: IImageItem[];
//   backgroundImage: string;
// }

// export default class Imagebg extends React.Component<IImagebgProps, IImagebgState> {
//   constructor(props: IImagebgProps) {
//     super(props);
//     this.state = {
//       items: [],
//       backgroundImage: ''
//     };

//     sp.setup({
//       spfxContext: this.props.context
//     });
//   }

//   public async componentDidMount(): Promise<void> {
//     try {
//       const items = await sp.web.lists
//         .getByTitle("ImageList")
//         .items
//         .select("Title", "ImageUrl")
//         .get();

//       this.setState({ items });
//     } catch (error) {
//       console.error("Error loading SharePoint items", error);
//     }
//   }

//   private handleMouseEnter = (url: string): void => {
//     this.setState({ backgroundImage: url });
//   };

//   private handleMouseLeave = (): void => {
//     this.setState({ backgroundImage: '' });
//   };

//   public render(): React.ReactElement<IImagebgProps> {
//     const { backgroundImage, items } = this.state;

//     return (
//       <section
//         className={styles.container}
//         style={{
//           backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'none',
//           backgroundSize: 'cover',
//           backgroundPosition: 'center',
//           transition: 'background-image 0.5s ease-in-out'
//         }}
//       >
//         <ul className={styles.titleList}>
//           {items.map((item, index) => (
//             <li
//               key={index}
//               className={styles.titleItem}
//               onMouseEnter={() => this.handleMouseEnter(item.ImageUrl?.Url)}
//               onMouseLeave={this.handleMouseLeave}
//             >
//               {item.Title}
//             </li>
//           ))}
//         </ul>
//       </section>
//     );
//   }
// }

import * as React from 'react';
import styles from './Imagebg.module.scss';
import { sp } from '@pnp/sp/presets/all';
import type { IImagebgProps } from './IImagebgProps';

interface IImageItem {
  Title: string;
  ImageUrl: { Url: string }; // adjust if your field type is different
}

interface IImagebgState {
  items: IImageItem[];
  backgroundImage: string;
  isHovered: boolean;
}

export default class Imagebg extends React.Component<IImagebgProps, IImagebgState> {
  constructor(props: IImagebgProps) {
    super(props);
    this.state = {
      items: [],
      backgroundImage: '',
      isHovered: false
    };

    sp.setup({
      spfxContext: this.props.context
    });
  }

  public async componentDidMount(): Promise<void> {
    try {
      const items = await sp.web.lists
        .getByTitle("ImageList")
        .items
        .select("Title", "ImageUrl")
        .get();

      this.setState({ items });
    } catch (error) {
      console.error("Error loading SharePoint items", error);
    }
  }

  private handleMouseEnter = (url: string): void => {
    this.setState({ backgroundImage: url });
  };

  private handleMouseLeaveTitle = (): void => {
    this.setState({ backgroundImage: '' });
  };

  private handleWebPartEnter = (): void => {
    this.setState({ isHovered: true });
  };

  private handleWebPartLeave = (): void => {
    this.setState({ isHovered: false, backgroundImage: '' });
  };

  public render(): React.ReactElement<IImagebgProps> {
    const { backgroundImage, items, isHovered } = this.state;

    const containerStyle: React.CSSProperties = isHovered && backgroundImage
      ? {
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transition: 'background-image 0.5s ease-in-out'
        }
      : {
          backgroundColor: '#f2f2f2', // Light default background
          transition: 'background 0.5s ease-in-out'
        };

    return (
      <section
        className={styles.container}
        style={containerStyle}
        onMouseEnter={this.handleWebPartEnter}
        onMouseLeave={this.handleWebPartLeave}
      >
        <ul className={styles.titleList}>
          {items.map((item, index) => (
            <li
              key={index}
              className={styles.titleItem}
              onMouseEnter={() => this.handleMouseEnter(item.ImageUrl?.Url)}
              onMouseLeave={this.handleMouseLeaveTitle}
            >
              {item.Title}
            </li>
          ))}
        </ul>
      </section>
    );
  }
}
