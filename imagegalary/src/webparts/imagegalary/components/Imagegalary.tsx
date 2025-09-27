import * as React from 'react';
import styles from './Imagegalary.module.scss';
import type { IImagegalaryProps } from './IImagegalaryProps';

import { spfi, SPFx } from '@pnp/sp/presets/all';

import '@pnp/sp/webs';
import '@pnp/sp/lists';
import '@pnp/sp/items';

export interface IImageItem {
  Id: number;
  Title: string;
  ImageUrl?: { Url?: string } | null;
}

export interface IImagegalaryState {
  items: IImageItem[];
  selectedImageUrl: string | null;
  isLoading: boolean;
  error?: string;
}

export default class Imagegalary extends React.Component<IImagegalaryProps, IImagegalaryState> {
  private _sp = spfi().using(SPFx(this.props.context));

  constructor(props: IImagegalaryProps) {
    super(props);
    this.state = {
      items: [],
      selectedImageUrl: null,
      isLoading: false,
      error: undefined,
    };
  }

  public componentDidMount(): void {
    this._loadItems();
  }

  private async _loadItems(): Promise<void> {
    this.setState({ isLoading: true, error: undefined });

    try {
      const items: IImageItem[] = await this._sp.web.lists
        .getByTitle("ImageList")
        .items
        .select("Id", "Title", "ImageUrl")();

      this.setState({ items, isLoading: false });
    } catch (error: any) {
      console.error("Error loading items from ImageList", error);
      this.setState({ error: error.message || 'Failed to load images', isLoading: false });
    }
  }

  private _onViewClick = (imageUrl?: string): void => {
    if (imageUrl) {
      this.setState({ selectedImageUrl: imageUrl });
    }
  };

  private _onClearClick = (): void => {
    this.setState({ selectedImageUrl: null });
  };

  public render(): React.ReactElement<IImagegalaryProps> {
    const { items, selectedImageUrl, isLoading, error } = this.state;

    return (
      <section className={styles.imagegalary}>
        <h2>Image Gallery</h2>

        {isLoading && <p>Loading images...</p>}
        {error && <p style={{ color: 'red' }}>Error: {error}</p>}
        {!isLoading && !error && items.length === 0 && <p>No images found.</p>}

        <div className={styles.itemsContainer}>
          {items.map(item => (
            <div key={item.Id} className={styles.item}>
              <div className={styles.titleWrapper}>
                {item.Title}
              </div>
              <div className={styles.buttonWrapper}>
                <button
                  onClick={() => this._onViewClick(item.ImageUrl?.Url)}
                  disabled={!item.ImageUrl?.Url}
                  title={item.ImageUrl?.Url ? "View image" : "No image URL"}
                >
                  View
                </button>
              </div>
            </div>
          ))}
        </div>

        {selectedImageUrl && (
          <div className={styles.preview}>
            <h3>Selected Image</h3>
            <img src={selectedImageUrl} alt="Selected" className={styles.image} />
            <br />
            <button onClick={this._onClearClick}>Close</button>
          </div>
        )}
      </section>
    );
  }
}


// import * as React from 'react';
// import styles from './Imagegalary.module.scss';
// import type { IImagegalaryProps } from './IImagegalaryProps';

// import { spfi, SPFx } from '@pnp/sp/presets/all';
// import '@pnp/sp/webs';
// import '@pnp/sp/lists';
// import '@pnp/sp/items';

// export interface IImageItem {
//   Id: number;
//   Title: string;
//   ImageUrl?: { Url?: string } | null;
// }

// export interface IImagegalaryState {
//   items: IImageItem[];
//   selectedImageUrl: string | null;
//   isLoading: boolean;
//   error?: string;
// }

// export default class Imagegalary extends React.Component<IImagegalaryProps, IImagegalaryState> {
//   private _sp = spfi().using(SPFx(this.props.context));

//   constructor(props: IImagegalaryProps) {
//     super(props);
//     this.state = {
//       items: [],
//       selectedImageUrl: null,
//       isLoading: false,
//       error: undefined,
//     };
//   }

//   public componentDidMount(): void {
//     this._loadItems();
//   }

//   private async _loadItems(): Promise<void> {
//     this.setState({ isLoading: true, error: undefined });

//     try {
//       const items: IImageItem[] = await this._sp.web.lists
//         .getByTitle("ImageList")
//         .items
//         .select("Id", "Title", "ImageUrl")();

//       this.setState({ items, isLoading: false });
//     } catch (error: any) {
//       console.error("Error loading items from ImageList", error);
//       this.setState({ error: error.message || 'Failed to load images', isLoading: false });
//     }
//   }

//   private _onViewClick = (imageUrl?: string): void => {
//     if (imageUrl) {
//       this.setState({ selectedImageUrl: imageUrl });
//     }
//   };

//   private _onClearClick = (): void => {
//     this.setState({ selectedImageUrl: null });
//   };

//   public render(): React.ReactElement<IImagegalaryProps> {
//     const { items, selectedImageUrl, isLoading, error } = this.state;

//     return (
//       <section className={styles.imagegalary}>
//         <h2>Image Gallery</h2>

//         {isLoading && <p>Loading images...</p>}
//         {error && <p style={{ color: 'red' }}>Error: {error}</p>}
//         {!isLoading && !error && items.length === 0 && <p>No images found.</p>}

//         <div className={styles.itemsContainer}>
//           {items.map(item => (
//             <div key={item.Id} className={styles.item}>
//               <div className={styles.buttonWrapper}>
//                 <button
//                   onClick={() => this._onViewClick(item.ImageUrl?.Url)}
//                   disabled={!item.ImageUrl?.Url}
//                   title={item.ImageUrl?.Url ? "View image" : "No image URL"}
//                 >
//                   View
//                 </button>
//               </div>
//               <div className={styles.titleWrapper}>
//                 <strong>{item.Title}</strong>
//               </div>
//             </div>
//           ))}
//         </div>

//         {selectedImageUrl && (
//           <div className={styles.preview}>
//             <h3>Selected Image</h3>
//             <img src={selectedImageUrl} alt="Selected" className={styles.image} />
//             <br />
//             <button onClick={this._onClearClick}>Close</button>
//           </div>
//         )}
//       </section>
//     );
//   }
// }
