import * as React from 'react';
import styles from './Media.module.scss';
import type { IMediaProps } from './IMediaProps';

interface SocialCard {
  name: string;
  image: string;
  videoFileName: string;
  url: string;
}

const cards: SocialCard[] = [
  {
    name: "Facebook",
    image: "https://static1.howtogeekimages.com/wordpress/wp-content/uploads/2022/03/facebook_logo_hero_1200x675.jpg?q=50&fit=crop&w=1140&h=&dpr=1.5",
    videoFileName: "facebook.mp4",
    url: "https://www.facebook.com"
  },
  {
    name: "Twitter",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Logo_of_Twitter.svg",
    videoFileName: "twitter.mp4",
    url: "https://x.com/?lang=en"
  },
  {
    name: "Instagram",
    image: "https://images.unsplash.com/photo-1666408738188-212c470d08b0?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    videoFileName: "instagram.mp4",
    url: "https://www.instagram.com"
  },
  {
    name: "LinkedIn",
    image: "https://d30i16bbj53pdg.cloudfront.net/wp-content/uploads/2016/10/linkedin-earnings1.png",
    videoFileName: "linkedin.mp4",
    url: "https://www.linkedin.com"
  },
  {
    name: "YouTube",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e1/Logo_of_YouTube_%282015-2017%29.svg",
    videoFileName: "youtube.mp4",
    url: "https://www.youtube.com"
  },
  {
    name: "Pinterest",
    image: "https://www.logo.wine/a/logo/Pinterest/Pinterest-Logo.wine.svg",
    videoFileName: "pinterest.mp4",
    url: "https://www.pinterest.com"
  }
];

const LIBRARY_PATH = "/sites/yoursite/SiteAssets/socialvideo/";

export default class Media extends React.Component<IMediaProps, { hoveredIndex: number | null }> {
  constructor(props: IMediaProps) {
    super(props);
    this.state = { hoveredIndex: null };
  }

  private handleMouseEnter = (index: number) => {
    this.setState({ hoveredIndex: index });
  };

  private handleMouseLeave = () => {
    this.setState({ hoveredIndex: null });
  };

  public render(): React.ReactElement<IMediaProps> {
    return (
      <section className={styles.container}>
        <div className={styles.cardGrid}>
          {cards.map((card, index) => (
            <div
              key={index}
              className={styles.card}
              onMouseEnter={() => this.handleMouseEnter(index)}
              onMouseLeave={this.handleMouseLeave}
            >
              <div className={`${styles.cardInner} ${this.state.hoveredIndex === index ? styles.cardFlipped : ''}`}>
                <div
                  className={styles.cardFront}
                  style={{ backgroundImage: `url(${card.image})` }}
                >
                  <div className={styles.overlay}>
                    <h3>{card.name}</h3>
                  </div>
                </div>

                <div className={styles.cardBack}>
                  <video
                    className={styles.cardVideo}
                    src={`${LIBRARY_PATH}${card.videoFileName}`}
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                  <div className={styles.overlay}>
                    <h3>{card.name}</h3>
                    <button
                      className={styles.openButton}
                      onClick={() => window.open(card.url, '_blank')}
                    >
                      Open
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }
}
