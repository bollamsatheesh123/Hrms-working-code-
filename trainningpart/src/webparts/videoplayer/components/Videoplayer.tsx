// import * as React from 'react';
// import styles from './Videoplayer.module.scss';
// import type { IVideoplayerProps } from './IVideoplayerProps';


// export default class Videoplayer extends React.Component<IVideoplayerProps> {
//   public render(): React.ReactElement<IVideoplayerProps> {


//     return (
//       <section>
        
//       </section>
//     );
//   }
// }


import * as React from 'react';
import styles from './Videoplayer.module.scss';
import type { IVideoplayerProps } from './IVideoplayerProps';

export default class Videoplayer extends React.Component<IVideoplayerProps> {
  public render(): React.ReactElement<IVideoplayerProps> {
    const { videoUrl } = this.props;

    return (
      <section className={styles.videoplayer}>
        {!videoUrl ? (
          <div>Please select a video to play.</div>
        ) : (
          <video width="600" controls autoPlay>
            <source src={videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        )}
      </section>
    );
  }
}
