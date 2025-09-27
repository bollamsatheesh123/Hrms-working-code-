// import * as React from 'react';
// import styles from './Mediaa.module.scss';
// import type { IMediaaProps } from './IMediaaProps';
// import { sp } from '@pnp/sp/presets/all';

// interface IMediaContent {
//   Id: number;
//   Title: string;
//   TYPE: string;
//   url: string;
//   Date: string;
//   Description: string;
// }

// interface IMediaaState {
//   items: IMediaContent[];
//   selectedVideoUrl: string | null;
// }

// export default class Mediaa extends React.Component<IMediaaProps, IMediaaState> {
//   constructor(props: IMediaaProps) {
//     super(props);

//     this.state = {
//       items: [],
//       selectedVideoUrl: null
//     };
//   }

//   public componentDidMount(): void {
//     this._loadListItems();
//   }

//   private _loadListItems(): void {
//     sp.web.lists.getByTitle('Mediacontents').items
//       .select('Id', 'Title', 'TYPE', 'url', 'Date', 'Description')
//       .orderBy('Date', false)
//       .get()
//       .then(items => {
//         this.setState({ items });
//       })
//       .catch(err => {
//         console.error('Error fetching list items: ', err);
//       });
//   }

//   private getYouTubeVideoId(url: string): string | null {
//     const regExp = /^.*(?:youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
//     const match = url.match(regExp);
//     return (match && match[1].length === 11) ? match[1] : null;
//   }

//   private onVideoClick = (url: string): void => {
//     this.setState({ selectedVideoUrl: url });
//   };

//   private onCloseVideo = (): void => {
//     this.setState({ selectedVideoUrl: null });
//   };

//   public render(): React.ReactElement<IMediaaProps> {
//     const { items, selectedVideoUrl } = this.state;

//     return (
//       <section className={styles.mediaa}>
//         <h2>Mediacontents List</h2>
//         <table className={styles.table}>
//           <thead>
//             <tr>
//               <th>Title</th>
//               <th>Type</th>
//               <th>Date</th>
//               <th>Description</th>
//               <th>Video</th>
//             </tr>
//           </thead>
//           <tbody>
//             {items.map(item => (
//               <tr key={item.Id}>
//                 <td>{item.Title}</td>
//                 <td>{item.TYPE}</td>
//                 <td>{new Date(item.Date).toLocaleDateString()}</td>
//                 <td>{item.Description}</td>
//                 <td>
//                   {item.url ? (
//                     <a href="#" onClick={e => { e.preventDefault(); this.onVideoClick(item.url); }}>
//                       Watch Video
//                     </a>
//                   ) : (
//                     'No URL'
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         {selectedVideoUrl && (
//           <div className={styles.videoPlayer}>
//             <h3>Playing Video</h3>
//             <iframe
//               width="560"
//               height="315"
//               src={`https://www.youtube.com/embed/${this.getYouTubeVideoId(selectedVideoUrl)}`}
//               title="YouTube video player"
//               frameBorder="0"
//               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//               allowFullScreen
//             ></iframe>
//             <br />
//             <button onClick={this.onCloseVideo} className={styles.closeButton}>
//               Close Video
//             </button>
//           </div>
//         )}
//       </section>
//     );
//   }
// }


import * as React from 'react';
import styles from './Mediaa.module.scss';
import type { IMediaaProps } from './IMediaaProps';
import { sp } from '@pnp/sp/presets/all';

interface IMediaContent {
  Id: number;
  Title: string;
  TYPE: string;
  url: {
    Url: string;
    Description: string;
  };
  Date: string;
  Description: string;
}

interface IMediaaState {
  items: IMediaContent[];
  selectedVideoUrl: string | null;
}

export default class Mediaa extends React.Component<IMediaaProps, IMediaaState> {
  constructor(props: IMediaaProps) {
    super(props);

    this.state = {
      items: [],
      selectedVideoUrl: null
    };
  }

  public componentDidMount(): void {
    this._loadListItems();
  }

  private _loadListItems(): void {
    sp.web.lists.getByTitle('Mediacontents').items
      .select('Id', 'Title', 'TYPE', 'url', 'Date', 'Description')
      .orderBy('Date', false)
      .get()
      .then(items => {
        this.setState({ items });
      })
      .catch(err => {
        console.error('Error fetching list items: ', err);
      });
  }

  private getYouTubeVideoId(input: any): string | null {
    try {
      const url = typeof input === 'string' ? input : input?.Url;
      if (!url) return null;

      const urlObj = new URL(url);
      if (urlObj.hostname === 'youtu.be') {
        return urlObj.pathname.slice(1);
      }
      if (
        urlObj.hostname === 'www.youtube.com' ||
        urlObj.hostname === 'youtube.com' ||
        urlObj.hostname === 'm.youtube.com'
      ) {
        return urlObj.searchParams.get('v');
      }
      return null;
    } catch (e) {
      console.error('Invalid URL:', input);
      return null;
    }
  }

  private onVideoClick = (url: string): void => {
    this.setState({ selectedVideoUrl: url });
  };

  private onCloseVideo = (): void => {
    this.setState({ selectedVideoUrl: null });
  };

  public render(): React.ReactElement<IMediaaProps> {
    const { items, selectedVideoUrl } = this.state;
    const videoId = this.getYouTubeVideoId(selectedVideoUrl);
    const embedUrl = videoId ? `https://www.youtube.com/embed/${videoId}` : null;

    return (
      <section className={styles.mediaa}>
        <h2>Mediacontents List</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Type</th>
              <th>Date</th>
              <th>Description</th>
              <th>Video</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item.Id}>
                <td>{item.Title}</td>
                <td>{item.TYPE}</td>
                <td>{new Date(item.Date).toLocaleDateString()}</td>
                <td>{item.Description}</td>
                <td>
                  {item.url?.Url ? (
                    <a
                      href="#!"
                      onClick={(e) => {
                        e.preventDefault();
                        this.onVideoClick(item.url.Url); // ✅ Correct usage
                      }}
                    >
                      Watch Video
                    </a>
                  ) : (
                    'No URL'
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {selectedVideoUrl && (
          <div className={styles.videoPlayer}>
            <h3>Playing Video</h3>
            {embedUrl ? (
              <iframe
                width="560"
                height="315"
                src={embedUrl}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            ) : (
              <p>Invalid video URL.</p>
            )}
            <br />
            <button onClick={this.onCloseVideo} className={styles.closeButton}>
              Close Video
            </button>
          </div>
        )}
      </section>
    );
  }
}
