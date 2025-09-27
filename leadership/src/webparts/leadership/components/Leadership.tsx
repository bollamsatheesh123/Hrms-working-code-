// import * as React from 'react';
// import styles from './Leadership.module.scss';
// import type { ILeadershipProps } from './ILeadershipProps';
// import { sp } from "@pnp/sp/presets/all";

// interface IVideoItem {
//   Title: string;
//   Concept: string;
//   VideoLink: string;
// }

// interface ILeadershipState {
//   videos: IVideoItem[];
//   activeVideo: string | null;
// }

// export default class Leadership extends React.Component<ILeadershipProps, ILeadershipState> {

//   constructor(props: ILeadershipProps) {
//     super(props);

//     this.state = {
//       videos: [],
//       activeVideo: null
//     };
//   }

//   public componentDidMount(): void {
//     sp.web.lists.getByTitle("Leadership").items.select("Title", "Concept", "VideoLink").get().then((items: any[]) => {
//       const formattedVideos = items.map(item => ({
//         Title: item.Title,
//         Concept: item.Concept,
//         VideoLink: item.VideoLink?.Url || item.VideoLink
//       }));
//       this.setState({ videos: formattedVideos });
//     });
//   }

//   private _getYouTubeVideoId(url: string): string {
//     const regExp = /(?:https?:\/\/)?(?:www\.)?youtu(?:be\.com\/watch\?v=|\.be\/)([\w\-]+)/;
//     const match = url.match(regExp);
//     return match && match[1] ? match[1] : '';
//   }

//   private _handlePlay = (videoUrl: string): void => {
//     this.setState({ activeVideo: videoUrl });
//   };

//   public render(): React.ReactElement<ILeadershipProps> {
//     return (
//       <section className={styles.leadership}>
//         {this.state.videos.map((video, index) => (
//           <div key={index} className={styles.videoCard}>
//             <h3>{video.Title}</h3>
//             <p>{video.Concept}</p>
//             <button onClick={() => this._handlePlay(video.VideoLink)}>Play</button>

//             {this.state.activeVideo === video.VideoLink && (
//               <div className={styles.videoWrapper}>
//                 <iframe
//                   width="560"
//                   height="315"
//                   src={`https://www.youtube.com/embed/${this._getYouTubeVideoId(video.VideoLink)}`}
//                   title={video.Title}
//                   frameBorder="0"
//                   allow="autoplay; encrypted-media"
//                   allowFullScreen
//                 />
//               </div>
//             )}
//           </div>
//         ))}
//       </section>
//     );
//   }
// }


//correct code success

// import * as React from 'react';
// import styles from './Leadership.module.scss';
// import type { ILeadershipProps } from './ILeadershipProps';
// import { sp } from "@pnp/sp/presets/all";

// interface IVideoItem {
//   Title: string;
//   Concept: string;
//   VideoLink: string;
// }

// interface ILeadershipState {
//   videos: IVideoItem[];
//   activeVideoIndex: number | null;
// }

// export default class Leadership extends React.Component<ILeadershipProps, ILeadershipState> {
//   constructor(props: ILeadershipProps) {
//     super(props);
//     this.state = {
//       videos: [],
//       activeVideoIndex: null,
//     };
//   }

//   public componentDidMount(): void {
//     sp.web.lists
//       .getByTitle("Leadership")
//       .items.select("Title", "Concept", "VideoLink")
//       .get()
//       .then((items: any[]) => {
//         const formattedVideos = items.map((item) => ({
//           Title: item.Title,
//           Concept: item.Concept,
//           VideoLink: item.VideoLink?.Url || item.VideoLink,
//         }));
//         this.setState({ videos: formattedVideos });
//       })
//       .catch((error) => {
//         console.error("Error fetching videos:", error);
//       });
//   }

//   private _getYouTubeVideoId(url: string): string {
//     // Extract YouTube video ID from URL
//     const regExp =
//       /(?:https?:\/\/)?(?:www\.)?youtu(?:be\.com\/watch\?v=|\.be\/)([\w\-]+)/;
//     const match = url.match(regExp);
//     return match && match[1] ? match[1] : "";
//   }

//   private _handlePlay = (index: number): void => {
//     this.setState({ activeVideoIndex: index });
//   };

//   private _handleStop = (): void => {
//     this.setState({ activeVideoIndex: null });
//   };

//   public render(): React.ReactElement<ILeadershipProps> {
//     const { videos, activeVideoIndex } = this.state;

//     return (
//       <section className={styles.leadership}>
//         {/* Header */}
//         <div className={styles.headerRow}>
//           <div className={styles.headerTitle}>Title</div>
//           <div className={styles.headerConcept}>Concept</div>
//           <div className={styles.headerAction}>Action</div>
//         </div>

//         {/* Video List */}
//         <div className={styles.videoListContainer}>
//           {videos.map((video, index) => (
//             <div key={index} className={styles.videoCard}>
//               <div className={styles.infoRow}>
//                 <div className={styles.title}>{video.Title}</div>
//                 <div className={styles.concept}>{video.Concept}</div>
//                 <div>
//                   {activeVideoIndex === index ? (
//                     <button onClick={this._handleStop}>⏹️ Stop</button>
//                   ) : (
//                     <button onClick={() => this._handlePlay(index)}>▶️ Play</button>
//                   )}
//                 </div>
//               </div>

//               {/* Render iframe only for active video */}
//               {activeVideoIndex === index && (
//                 <div className={styles.videoWrapper}>
//                   <iframe
//                     width="560"
//                     height="315"
//                     src={`https://www.youtube.com/embed/${this._getYouTubeVideoId(
//                       video.VideoLink
//                     )}?autoplay=1`}
//                     title={video.Title}
//                     frameBorder="0"
//                     allow="autoplay; encrypted-media"
//                     allowFullScreen
//                   />
//                   <button
//                     className={styles.stopButton}
//                     onClick={this._handleStop}
//                     aria-label="Stop video"
//                     type="button"
//                   >
//                     ⏹️ Stop
//                   </button>
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       </section>
//     );
//   }
// }



//write telugu code


// import * as React from 'react';
// import styles from './Leadership.module.scss';
// import type { ILeadershipProps } from './ILeadershipProps';
// import { sp } from "@pnp/sp/presets/all";

// interface IVideoItem {
//   Title: string;
//   Concept: string;
//   VideoLink: string;
// }

// interface ILeadershipState {
//   videos: IVideoItem[];
//   activeVideoIndex: number | null;
// }

// export default class Leadership extends React.Component<ILeadershipProps, ILeadershipState> {
//   constructor(props: ILeadershipProps) {
//     super(props);
//     this.state = {
//       videos: [],
//       activeVideoIndex: null,
//     };
//   }

//   public componentDidMount(): void {
//     sp.web.lists
//       .getByTitle("Leadership")
//       .items.select("Title", "Concept", "VideoLink")
//       .get()
//       .then((items: any[]) => {
//         const formattedVideos = items.map((item) => ({
//           Title: item.Title,
//           Concept: item.Concept,
//           VideoLink: item.VideoLink?.Url || item.VideoLink,
//         }));
//         this.setState({ videos: formattedVideos });
//       })
//       .catch((error) => {
//         console.error("Error fetching videos:", error);
//       });
//   }

//   private _getYouTubeVideoId(url: string): string {
//     // Extract YouTube video ID from URL
//     const regExp =
//       /(?:https?:\/\/)?(?:www\.)?youtu(?:be\.com\/watch\?v=|\.be\/)([\w\-]+)/;
//     const match = url.match(regExp);
//     return match && match[1] ? match[1] : "";
//   }

//   private _handlePlay = (index: number): void => {
//     this.setState({ activeVideoIndex: index });
//   };

//   private _handleStop = (): void => {
//     this.setState({ activeVideoIndex: null });
//   };

//   public render(): React.ReactElement<ILeadershipProps> {
//     const { videos, activeVideoIndex } = this.state;

//     return (
//       <section className={styles.leadership}>
//         {/* Header */}
//         <div className={styles.headerRow}>
//           <div className={styles.headerTitle}>శీర్షిక</div>
//           <div className={styles.headerConcept}>ఆలోచన</div>
//           <div className={styles.headerAction}>చర్య</div>
//         </div>

//         {/* Video List */}
//         <div className={styles.videoListContainer}>
//           {videos.map((video, index) => (
//             <div key={index} className={styles.videoCard}>
//               <div className={styles.infoRow}>
//                 <div className={styles.title}>{video.Title}</div>
//                 <div className={styles.concept}>{video.Concept}</div>
//                 <div>
//                   {activeVideoIndex === index ? (
//                     <button onClick={this._handleStop}>⏹️ నిలుపు</button>
//                   ) : (
//                     <button onClick={() => this._handlePlay(index)}>▶️ ప్రారంభించు</button>
//                   )}
//                 </div>
//               </div>

//               {/* Render iframe only for active video */}
//               {activeVideoIndex === index && (
//                 <div className={styles.videoWrapper}>
//                   <iframe
//                     width="560"
//                     height="315"
//                     src={`https://www.youtube.com/embed/${this._getYouTubeVideoId(
//                       video.VideoLink
//                     )}?autoplay=1`}
//                     title={video.Title}
//                     frameBorder="0"
//                     allow="autoplay; encrypted-media"
//                     allowFullScreen
//                   />
//                   <button
//                     className={styles.stopButton}
//                     onClick={this._handleStop}
//                     aria-label="Stop video"
//                     type="button"
//                   >
//                     ⏹️ నిలుపు
//                   </button>
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       </section>
//     );
//   }
// }



// src/webparts/leadership/components/Leadership.tsx
import * as React from 'react';
import styles from './Leadership.module.scss';
import type { ILeadershipProps } from './ILeadershipProps';
import { sp } from "@pnp/sp/presets/all";

interface IVideoItem {
  Title: string;
  Concept: string;
  VideoLink: string;
}

interface ILeadershipState {
  videos: IVideoItem[];
  activeVideoIndex?: number; // changed from null to undefined
}

export default class Leadership extends React.Component<ILeadershipProps, ILeadershipState> {
  constructor(props: ILeadershipProps) {
    super(props);
    this.state = {
      videos: [],
      activeVideoIndex: undefined, // changed here
    };
  }

  public componentDidMount(): void {
    sp.web.lists
      .getByTitle("Leadership")
      .items.select("Title", "Concept", "VideoLink")
      .get()
      .then((items: unknown[]) => { // changed any[] to unknown[]
        // safely cast and map
        const formattedVideos = items.map((item) => {
          const i = item as Partial<IVideoItem & { VideoLink?: { Url?: string } }>;
          return {
            Title: i.Title || "",
            Concept: i.Concept || "",
            VideoLink: i.VideoLink?.Url || (typeof i.VideoLink === "string" ? i.VideoLink : ""),
          };
        });
        this.setState({ videos: formattedVideos });
      })
      .catch((error) => {
        console.error("Error fetching videos:", error);
      });
  }

  private _getYouTubeVideoId(url: string): string {
    // Removed unnecessary escape before hyphen
    const regExp = /(?:https?:\/\/)?(?:www\.)?youtu(?:be\.com\/watch\?v=|\.be\/)([\w-]+)/;
    const match = url.match(regExp);
    return match && match[1] ? match[1] : "";
  }

  private _handlePlay = (index: number): void => {
    this.setState({ activeVideoIndex: index });
  };

  private _handleStop = (): void => {
    this.setState({ activeVideoIndex: undefined }); // changed null to undefined
  };

  public render(): React.ReactElement<ILeadershipProps> {
    const { description } = this.props;
    const { videos, activeVideoIndex } = this.state;

    return (
      <section className={styles.leadership}>
        <h2>{description}</h2>

        <div className={styles.headerRow}>
          <div className={styles.headerTitle}>శీర్షిక</div>
          <div className={styles.headerConcept}>ఆలోచన</div>
          <div className={styles.headerAction}>చర్య</div>
        </div>

        <div className={styles.videoListContainer}>
          {videos.map((video, index) => (
            <div key={index} className={styles.videoCard}>
              <div className={styles.infoRow}>
                <div className={styles.title}>{video.Title}</div>
                <div className={styles.concept}>{video.Concept}</div>
                <div>
                  {activeVideoIndex === index ? (
                    <button onClick={this._handleStop}>⏹️ నిలుపు</button>
                  ) : (
                    <button onClick={() => this._handlePlay(index)}>▶️ ప్రారంభించు</button>
                  )}
                </div>
              </div>

              {activeVideoIndex === index && (
                <div className={styles.videoWrapper}>
                  <iframe
                    width="560"
                    height="315"
                    src={`https://www.youtube.com/embed/${this._getYouTubeVideoId(video.VideoLink)}?autoplay=1`}
                    title={video.Title}
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                    style={{ border: 'none' }}
                  />
                  <button
                    className={styles.stopButton}
                    onClick={this._handleStop}
                    aria-label="Stop video"
                    type="button"
                  >
                    ⏹️ నిలుపు
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    );
  }
}

