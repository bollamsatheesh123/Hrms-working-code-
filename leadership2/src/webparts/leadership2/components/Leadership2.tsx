// import * as React from 'react';
// import styles from './Leadership2.module.scss';
// import type { ILeadership2Props } from './ILeadership2Props';
// import { sp } from "@pnp/sp/presets/all";

// interface ILeadershipItem {
//   Id: number;
//   Title: string;
//   Concept: string;
//   VideoLink: {
//     Url: string;
//     Description: string;
//   };
// }

// interface ILeadership2State {
//   items: ILeadershipItem[];
//   selectedVideoId: number | null;
// }

// export default class Leadership2 extends React.Component<ILeadership2Props, ILeadership2State> {
//   constructor(props: ILeadership2Props) {
//     super(props);
//     this.state = {
//       items: [],
//       selectedVideoId: null
//     };
//   }

//   public componentDidMount(): void {
//     sp.web.lists.getByTitle('Leadership')
//       .items.select('Id', 'Title', 'Concept', 'VideoLink')
//       .get()
//       .then(items => this.setState({ items }))
//       .catch(error => console.error("Error fetching items:", error));
//   }

//   private onPlayClick = (id: number) => {
//     this.setState({ selectedVideoId: id });
//   };

//   private onStopClick = () => {
//     this.setState({ selectedVideoId: null });
//   };

//   private getYouTubeEmbedUrl = (url: string): string => {
//     try {
//       const parsed = new URL(url);
//       let videoId = '';

//       if (parsed.hostname === 'youtu.be') {
//         videoId = parsed.pathname.slice(1);
//       } else {
//         videoId = parsed.searchParams.get('v') || '';
//       }

//       return videoId
//         ? `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1`
//         : '';
//     } catch {
//       return '';
//     }
//   };

//   public render(): React.ReactElement<ILeadership2Props> {
//     const { items, selectedVideoId } = this.state;

//     return (
//       <section className={styles.leadership2}>
//         <h1>Leadership Videos</h1>
//         <ul className={styles.list}>
//           {items.map(item => {
//             const isPlaying = item.Id === selectedVideoId;
//             return (
//               <li key={item.Id} className={styles.listItem}>
//                 <div className={styles.itemRow}>
//                   <h3 className={styles.title}>{item.Title}</h3>
//                   <p className={styles.concept}>{item.Concept}</p>
//                   {!isPlaying && (
//                     <button
//                       className={styles.playButton}
//                       onClick={() => this.onPlayClick(item.Id)}
//                     >
//                       Play
//                     </button>
//                   )}
//                 </div>

//                 {isPlaying && (
//                   <div className={styles.videoWrapper}>
//                     <iframe
//                       key={selectedVideoId}
//                       width="560"
//                       height="315"
//                       src={this.getYouTubeEmbedUrl(item.VideoLink.Url)}
//                       title={item.Title}
//                       allow="autoplay; encrypted-media; fullscreen"
//                       allowFullScreen
//                       className={styles.videoIframe}
//                     ></iframe>
//                     <button className={styles.stopButton} onClick={this.onStopClick}>
//                       Stop
//                     </button>
//                   </div>
//                 )}
//               </li>
//             );
//           })}
//         </ul>
//       </section>
//     );
//   }
// }

import * as React from 'react';
import styles from './Leadership2.module.scss';
import type { ILeadership2Props } from './ILeadership2Props';
import { sp } from "@pnp/sp/presets/all";

interface ILeadershipItem {
  Id: number;
  Title: string;
  Concept: string;
  VideoLink: {
    Url: string;
    Description: string;
  };
}

interface ILeadership2State {
  items: ILeadershipItem[];
  selectedVideoId: number | null;
}

export default class Leadership2 extends React.Component<ILeadership2Props, ILeadership2State> {
  constructor(props: ILeadership2Props) {
    super(props);
    this.state = {
      items: [],
      selectedVideoId: null
    };
  }

  public componentDidMount(): void {
    sp.web.lists.getByTitle('Leadership')
      .items.select('Id', 'Title', 'Concept', 'VideoLink')
      .get()
      .then(items => this.setState({ items }))
      .catch(error => console.error("Error fetching items:", error));
  }

  private onPlayClick = (id: number) => {
    this.setState({ selectedVideoId: id });
  };

  private onStopClick = () => {
    this.setState({ selectedVideoId: null });
  };

  private getYouTubeEmbedUrl = (url: string): string => {
    try {
      const parsed = new URL(url);
      let videoId = '';

      if (parsed.hostname === 'youtu.be') {
        videoId = parsed.pathname.slice(1);
      } else {
        videoId = parsed.searchParams.get('v') || '';
      }

      return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1` : '';
    } catch {
      return '';
    }
  };

  public render(): React.ReactElement<ILeadership2Props> {
    const { items, selectedVideoId } = this.state;

    return (
      <section className={styles.leadership2}>
        <h1>నాయకత్వ వీడియోలు</h1>

        {/* Header */}
        <div className={`${styles.gridRow} ${styles.gridHeader}`}>
          <div className={styles.gridCell}>శీర్షిక</div>
          <div className={styles.gridCell}>భావన</div>
          <div className={styles.gridCell}>చర్య </div>
        </div>

        {/* Scrollable items container */}
        <div className={styles.itemsContainer}>
          {items.map(item => {
            const isPlaying = item.Id === selectedVideoId;

            return (
              <div key={item.Id} className={styles.gridRow}>
                <div className={styles.gridCell}>{item.Title}</div>
                <div className={styles.gridCell}>{item.Concept}</div>
                <div className={styles.gridCell}>
                  {!isPlaying && (
                    <button
                      className={styles.playButton}
                      onClick={() => this.onPlayClick(item.Id)}
                    >
                      ప్రారంభించు
                    </button>
                  )}
                </div>

                {isPlaying && (
                  <div className={styles.videoWrapper}>
                    <iframe
                      key={selectedVideoId}
                      width="560"
                      height="315"
                      src={this.getYouTubeEmbedUrl(item.VideoLink.Url)}
                      title={item.Title}
                      allow="autoplay; encrypted-media; fullscreen"
                      allowFullScreen
                      className={styles.videoIframe}
                    ></iframe>
                    <button className={styles.stopButton} onClick={this.onStopClick}>
                    ఆపు
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    );
  }
}
