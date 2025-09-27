// import * as React from 'react';
// import styles from './Trainning.module.scss';
// import type { ITrainningProps } from './ITrainningProps';
// import { sp } from "@pnp/sp/presets/all";

// interface IVideoItem {
//   Id: number;
//   Title: string;
//   FileUrl: string; // Direct video URL expected here
// }

// interface ITrainningState {
//   videos: IVideoItem[];
//   playingUrl: string | null;
//   errorMessage: string | null;
// }

// export default class Trainning extends React.Component<ITrainningProps, ITrainningState> {
//   constructor(props: ITrainningProps) {
//     super(props);
//     this.state = {
//       videos: [],
//       playingUrl: null,
//       errorMessage: null,
//     };
//   }

//   public async componentDidMount(): Promise<void> {
//     try {
//       const items: IVideoItem[] = await sp.web.lists
//         .getByTitle("EnglishFiles")
//         .items.select("Id", "Title", "FileUrl")
//         .get();

//       this.setState({ videos: items });
//     } catch (error) {
//       console.error("Error fetching videos", error);
//       this.setState({ errorMessage: "Failed to load videos from SharePoint list." });
//     }
//   }

//   private playVideo = (url: string) => {
//     this.setState({ playingUrl: url, errorMessage: null });
//   };

//   private stopVideo = () => {
//     this.setState({ playingUrl: null, errorMessage: null });
//   };

//   private onVideoError = (ev: React.SyntheticEvent<HTMLVideoElement, Event>) => {
//     console.error("Video failed to load", ev);
//     this.setState({ errorMessage: "Failed to load the video. Please check the URL or permissions." });
//   };

//   public render(): React.ReactElement<ITrainningProps> {
//     const { videos, playingUrl, errorMessage } = this.state;

//     return (
//       <section className={styles.trainning}>
//         <h2>
//           <span className={styles.count}>{videos.length}</span>
//           --English Classes - Videos
//         </h2>

//         {errorMessage && <div style={{ color: 'red', marginBottom: '10px' }}>{errorMessage}</div>}

//         {videos.length === 0 && !errorMessage && <p>No videos found.</p>}

//         <ul>
//           {videos.map(video => (
//             <li key={video.Id}>
//               <strong>{video.Title}</strong>
//               {video.FileUrl ? (
//                 <button onClick={() => this.playVideo(video.FileUrl)}>▶ Play</button>
//               ) : (
//                 <span>No video URL</span>
//               )}
//             </li>
//           ))}
//         </ul>

//         {playingUrl && (
//           <div className={styles.videoPlayer}>
//             <video
//               width="600"
//               controls
//               autoPlay
//               onError={this.onVideoError}
//               key={playingUrl} // ensures video reload on URL change
//             >
//               <source src={playingUrl} type="video/mp4" />
//               Your browser does not support the video tag.
//             </video>
//             <button onClick={this.stopVideo} style={{ marginTop: '10px' }}>
//               ■ Stop
//             </button>
//           </div>
//         )}
//       </section>
//     );
//   }
// }


import * as React from 'react';
import styles from './Trainning.module.scss';
import type { ITrainningProps } from './ITrainningProps';
import { sp } from "@pnp/sp/presets/all";

interface IVideoItem {
  Id: number;
  Title: string;
  FileUrl: string; // Expected to be a YouTube video URL
}

interface ITrainningState {
  videos: IVideoItem[];
  playingUrl: string | null;
  errorMessage: string | null;
}

export default class Trainning extends React.Component<ITrainningProps, ITrainningState> {
  constructor(props: ITrainningProps) {
    super(props);
    this.state = {
      videos: [],
      playingUrl: null,
      errorMessage: null,
    };
  }

  public async componentDidMount(): Promise<void> {
    try {
      const items: IVideoItem[] = await sp.web.lists
        .getByTitle("EnglishFiles")
        .items.select("Id", "Title", "FileUrl")
        .get();

      this.setState({ videos: items });
    } catch (error) {
      console.error("Error fetching videos", error);
      this.setState({ errorMessage: "Failed to load videos from SharePoint list." });
    }
  }

  private playVideo = (url: string) => {
    this.setState({ playingUrl: url, errorMessage: null });
  };

  private stopVideo = () => {
    this.setState({ playingUrl: null, errorMessage: null });
  };

  private getYouTubeEmbedUrl = (url: string): string => {
    const regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w\-]{11})/;
    const match = url.match(regex);
    if (match && match[1]) {
      return `https://www.youtube.com/embed/${match[1]}?autoplay=1`;
    }
    return '';
  };

  public render(): React.ReactElement<ITrainningProps> {
    const { videos, playingUrl, errorMessage } = this.state;

    const embedUrl = playingUrl ? this.getYouTubeEmbedUrl(playingUrl) : '';

    return (
      <section className={styles.trainning}>
        <h2>
          <span className={styles.count}>{videos.length}</span>
          -- English Classes - Videos
        </h2>

        {errorMessage && <div style={{ color: 'red', marginBottom: '10px' }}>{errorMessage}</div>}
        {videos.length === 0 && !errorMessage && <p>No videos found.</p>}

        <ul>
          {videos.map(video => (
            <li key={video.Id}>
              <strong>{video.Title}</strong>
              {video.FileUrl ? (
                <button onClick={() => this.playVideo(video.FileUrl)}>▶ Play</button>
              ) : (
                <span>No video URL</span>
              )}
            </li>
          ))}
        </ul>

        {embedUrl && (
          <div className={styles.videoPlayer}>
            <iframe
              width="600"
              height="340"
              src={embedUrl}
              frameBorder="0"
              allow="autoplay; encrypted-media"
              allowFullScreen
              title="YouTube Video Player"
            ></iframe>
            <button onClick={this.stopVideo} style={{ marginTop: '10px' }}>
              ■ Stop
            </button>
          </div>
        )}
      </section>
    );
  }
}
