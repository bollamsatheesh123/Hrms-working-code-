import * as React from 'react';
import styles from './Videos.module.scss';
import type { IVideosProps } from './IVideosProps';

import { sp } from '@pnp/sp/presets/all';

interface IVideoItem {
  title: string;
  videoUrl: string;
}

interface IVideosState {
  videoItems: IVideoItem[];
  hoveredIndex: number | null;
}

export default class Videos extends React.Component<IVideosProps, IVideosState> {
  constructor(props: IVideosProps) {
    super(props);
    this.state = {
      videoItems: [],
      hoveredIndex: null
    };
  }

  public componentDidMount(): void {
    this.loadVideos();
  }

  private async loadVideos(): Promise<void> {
    try {
      const items = await sp.web.lists.getByTitle("Videos").items.select("Title", "VideoUrl").get();

      const videos = items.map((item: any) => ({
        title: item.Title,
        videoUrl: item.VideoUrl?.Url || ''
      }));

      this.setState({ videoItems: videos });
    } catch (error) {
      console.error("Failed to load videos:", error);
    }
  }

  private handleMouseEnter = (index: number): void => {
    this.setState({ hoveredIndex: index });
  };

  private handleMouseLeave = (): void => {
    this.setState({ hoveredIndex: null });
  };

  public render(): React.ReactElement<IVideosProps> {
    const { videoItems, hoveredIndex } = this.state;

    return (
      <section className={styles.container}>
        {videoItems.map((video, index) => (
          <div
            key={index}
            className={styles.videoWrapper}
            onMouseEnter={() => this.handleMouseEnter(index)}
            onMouseLeave={this.handleMouseLeave}
          >
            <video
              className={styles.video}
              src={video.videoUrl}
              muted
              loop
              autoPlay={hoveredIndex === index}
              style={{ display: hoveredIndex === index ? 'block' : 'none' }}
            />
            <div className={`${styles.title} ${hoveredIndex === index ? styles.fadeOut : ''}`}>
              {video.title}
            </div>
          </div>
        ))}
      </section>
    );
  }
}
