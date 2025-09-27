import * as React from 'react';
import styles from './Mediacont.module.scss';
import type { IMediacontProps } from './IMediacontProps';
import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';

interface IListItem {
  Title: string;
  Description: string;
  MediaType: string;
  MediaURL: string;
  Date: string;
}

interface IMediacontState {
  items: IListItem[];
  currentIndex: number;
  loading: boolean;
  isPlaying: boolean;
}

export default class Mediacont extends React.Component<IMediacontProps, IMediacontState> {
  constructor(props: IMediacontProps) {
    super(props);
    this.state = {
      items: [],
      currentIndex: 0,
      loading: true,
      isPlaying: false
    };
  }

  public componentDidMount(): void {
    this._fetchListItems();
  }

  private _fetchListItems(): void {
    const listName = "MediaContent"; // Your list name here
    const url = `${this.props.context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('${listName}')/items?$orderby=ID asc`;

    this.props.context.spHttpClient.get(url, SPHttpClient.configurations.v1)
      .then((response: SPHttpClientResponse) => response.json())
      .then((data) => {
        this.setState({
          items: data.value,
          loading: false,
          currentIndex: 0,
          isPlaying: false
        });
      })
      .catch((error) => {
        console.error("Error fetching list items", error);
        this.setState({ loading: false });
      });
  }

  private _handleNext = (): void => {
    this.setState(prev => ({
      currentIndex: (prev.currentIndex + 1) % prev.items.length,
      isPlaying: false
    }));
  };

  private _handlePrevious = (): void => {
    this.setState(prev => ({
      currentIndex: (prev.currentIndex - 1 + prev.items.length) % prev.items.length,
      isPlaying: false
    }));
  };

  private _handlePlay = (): void => {
    this.setState({ isPlaying: true });
  };

  private _getYouTubeEmbedUrl(url: string | null | undefined): string {
    if (typeof url !== 'string') return '';
    const regExp = /^.*(?:youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[1] ? `https://www.youtube.com/embed/${match[1]}?autoplay=1` : '';
  }

  private _formatDate(dateString: string | null | undefined): string {
    if (!dateString) return 'No Date';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'Invalid Date';
    return date.toLocaleDateString();
  }

  public render(): React.ReactElement<IMediacontProps> {
    const { items, currentIndex, loading, isPlaying } = this.state;

    if (loading) return <div>Loading...</div>;
    if (items.length === 0) return <div>No items found.</div>;

    const item = items[currentIndex];
    const isVideo = item.MediaType?.toLowerCase() === 'video';
    const youtubeEmbedUrl = this._getYouTubeEmbedUrl(item.MediaURL);

    return (
      <section className={styles.mediacont}>
        <div className={styles.mediaCard}>
          <h2>{item.Title}</h2>
          <p>{item.Description}</p>
          <p><strong>Type:</strong> {item.MediaType}</p>

          <div className={styles.mediaContent} style={{ position: 'relative', minHeight: '315px', backgroundColor: '#000' }}>
            {isVideo ? (
              isPlaying ? (
                youtubeEmbedUrl ? (
                  <iframe
                    width="100%"
                    height="315"
                    src={youtubeEmbedUrl}
                    title={item.Title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <video controls autoPlay width="100%" style={{ borderRadius: 8 }}>
                    <source src={item.MediaURL} />
                    Sorry, your browser does not support the video tag.
                  </video>
                )
              ) : (
                <button
                  className={styles.playButton}
                  onClick={this._handlePlay}
                  aria-label="Play Video"
                >
                  ► Play
                </button>
              )
            ) : (
              <a href={item.MediaURL} target="_blank" rel="noopener noreferrer">Open Media</a>
            )}
          </div>

          <p><strong>Date:</strong> {this._formatDate(item.Date)}</p>

          <div className={styles.navButtons}>
            <button onClick={this._handlePrevious} disabled={items.length <= 1}>Previous</button>
            <button onClick={this._handleNext} disabled={items.length <= 1}>Next</button>
          </div>
        </div>
      </section>
    );
  }
}
