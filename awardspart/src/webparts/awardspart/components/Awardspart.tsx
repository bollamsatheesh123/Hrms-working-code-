// import * as React from 'react';
// import styles from './Awardspart.module.scss';
// import { IAwardspartProps } from './IAwardspartProps';
// import { sp } from '@pnp/sp/presets/all';

// interface IAward {
//   Id: number;
//   Title: string;
//   AwardDate: string;
//   ImageUrl: string;
// }

// interface IAwardspartState {
//   awards: IAward[];
//   selectedImageUrl: string | null;
// }

// export default class Awardspart extends React.Component<IAwardspartProps, IAwardspartState> {
//   constructor(props: IAwardspartProps) {
//     super(props);

//     sp.setup({
//       spfxContext: this.props.context
//     });

//     this.state = {
//       awards: [],
//       selectedImageUrl: null
//     };
//   }

//   public componentDidMount() {
//     this.loadAwards();
//   }

//   private async loadAwards(): Promise<void> {
//     try {
//       const listName = "awards&recog";

//       const items: any[] = await sp.web.lists.getByTitle(listName)
//         .items.select("Id", "Title", "AwardDate", "ImageUrl")
//         .top(5000)
//         .get();

//       const baseUrl = this.props.context.pageContext.web.absoluteUrl;

//       const awardsWithImages: IAward[] = items.map(item => {
//         let imageUrl = '';

//         if (item.ImageUrl) {
//           if (typeof item.ImageUrl === 'string') {
//             imageUrl = item.ImageUrl;
//           } else if (typeof item.ImageUrl === 'object' && item.ImageUrl.Url) {
//             imageUrl = item.ImageUrl.Url;
//           }
//         }

//         if (imageUrl && imageUrl.indexOf('/') === 0) {
//           imageUrl = baseUrl + imageUrl;
//         }

//         return {
//           Id: item.Id,
//           Title: item.Title,
//           AwardDate: item.AwardDate,
//           ImageUrl: imageUrl
//         };
//       });

//       this.setState({ awards: awardsWithImages });
//     } catch (error) {
//       console.error("Error loading awards: ", error);
//     }
//   }

//   private onViewImage = (imageUrl: string) => {
//     this.setState({ selectedImageUrl: imageUrl });
//   };

//   private closeImage = () => {
//     this.setState({ selectedImageUrl: null });
//   };

//   public render(): React.ReactElement<IAwardspartProps> {
//     const { awards, selectedImageUrl } = this.state;

//     return (
//       <section>
//         <h2 className={styles.mainTitle}>Awards Titles and Dates</h2>

//         <div className={styles.listContainer}>
//           {awards.map((award) => (
//             <div key={award.Id} className={styles.listItem}>
//               <span className={styles.title}>{award.Title}</span>
//               <span className={styles.date}>
//                 {award.AwardDate
//                   ? new Date(award.AwardDate).toLocaleDateString(undefined, {
//                       year: 'numeric',
//                       month: 'short',
//                       day: 'numeric',
//                     })
//                   : 'N/A'}
//               </span>
//               <button
//                 className={styles.viewButton}
//                 onClick={() => this.onViewImage(award.ImageUrl)}
//                 disabled={!award.ImageUrl}
//               >
//                 View
//               </button>
//             </div>
//           ))}
//         </div>

//         {selectedImageUrl && (
//           <div className={styles.imageContainer}>
//             <img src={selectedImageUrl} alt="Award" className={styles.displayedImage} />
//             <button className={styles.closeBtn} onClick={this.closeImage}>
//               Close
//             </button>
//           </div>
//         )}
//       </section>
//     );
//   }
// }



import * as React from 'react';
import styles from './Awardspart.module.scss';
import { IAwardspartProps } from './IAwardspartProps';
import { sp } from '@pnp/sp/presets/all';

interface IAward {
  Id: number;
  Title: string;
  AwardDate: string;
  ImageUrl: string;
}

interface IAwardspartState {
  awards: IAward[];
  selectedImageUrl: string | null;
}

export default class Awardspart extends React.Component<IAwardspartProps, IAwardspartState> {
  constructor(props: IAwardspartProps) {
    super(props);

    sp.setup({
      spfxContext: this.props.context
    });

    this.state = {
      awards: [],
      selectedImageUrl: null
    };
  }

  public componentDidMount() {
    this.loadAwards();
  }

  private async loadAwards(): Promise<void> {
    try {
      const listName = "awards&recog";

      const items: any[] = await sp.web.lists.getByTitle(listName)
        .items.select("Id", "Title", "AwardDate", "ImageUrl")
        .get();

      const baseUrl = this.props.context.pageContext.web.absoluteUrl;

      const awardsWithImages: IAward[] = items.map(item => {
        let imageUrl = '';

        if (item.ImageUrl) {
          if (typeof item.ImageUrl === 'string') {
            imageUrl = item.ImageUrl;
          } else if (typeof item.ImageUrl === 'object' && item.ImageUrl.Url) {
            imageUrl = item.ImageUrl.Url;
          }
        }

        if (imageUrl && imageUrl.indexOf('/') === 0) {
          imageUrl = baseUrl + imageUrl;
        }

        return {
          Id: item.Id,
          Title: item.Title,
          AwardDate: item.AwardDate,
          ImageUrl: imageUrl
        };
      });

      this.setState({ awards: awardsWithImages });
    } catch (error) {
      console.error("Error loading awards: ", error);
    }
  }

  private onViewImage = (imageUrl: string) => {
    this.setState({ selectedImageUrl: imageUrl });
  };

  private closeImage = () => {
    this.setState({ selectedImageUrl: null });
  };

  public render(): React.ReactElement<IAwardspartProps> {
    const { awards, selectedImageUrl } = this.state;

    return (
      <section>
        {/* Header Row */}
        <div className={styles.headerRow}>
          <span className={styles.titleHeader}>Awards Titles</span>
          <span className={styles.dateHeader}>Publish Date</span>
          <span className={styles.viewHeader}>View</span>
        </div>

        {/* Awards List */}
        <div className={styles.listContainer}>
          {awards.map((award) => (
            <div key={award.Id} className={styles.listItem}>
              <span className={styles.title}>{award.Title}</span>
              <span className={styles.date}>
                {award.AwardDate
                  ? new Date(award.AwardDate).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })
                  : 'N/A'}
              </span>
              <button
                className={styles.viewButton}
                onClick={() => this.onViewImage(award.ImageUrl)}
                disabled={!award.ImageUrl}
                title={award.ImageUrl ? "View Image" : "No Image Available"}
              >
                View
              </button>
            </div>
          ))}
        </div>

        {/* Image Viewer */}
        {selectedImageUrl && (
          <div className={styles.imageContainer} onClick={this.closeImage}>
            <img
              src={selectedImageUrl}
              alt="Award"
              className={styles.displayedImage}
              onClick={e => e.stopPropagation()}
            />
            <button className={styles.closeBtn} onClick={this.closeImage}>
              Close
            </button>
          </div>
        )}
      </section>
    );
  }
}
