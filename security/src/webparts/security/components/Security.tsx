import * as React from 'react';
import styles from './Security.module.scss';
import type { ISecurityProps } from './ISecurityProps';
import SpService from './SpService';
import { ICardData } from './ICardData';

interface ISecurityState {
  cards: ICardData[];
}

export default class Security extends React.Component<ISecurityProps, ISecurityState> {
  private spService: SpService;

  constructor(props: ISecurityProps) {
    super(props);

    this.state = {
      cards: [],
    };

    this.spService = new SpService();
  }

  public async componentDidMount(): Promise<void> {
    const [lists, libs, pages, posts] = await Promise.all([
      this.spService.getListCount(),
      this.spService.getLibraryCount(),
      this.spService.getPageCount(),
      this.spService.getPostCount(),
    ]);

    const [listVideo, libVideo, pageVideo, postVideo] = await Promise.all([
      this.spService.getVideoUrl('lists'),
      this.spService.getVideoUrl('libs'),
      this.spService.getVideoUrl('pages'),
      this.spService.getVideoUrl('posts'),
    ]);

    const cards: ICardData[] = [
      { title: 'Lists', count: lists, videoUrl: listVideo },
      { title: 'Libraries', count: libs, videoUrl: libVideo },
      { title: 'Pages', count: pages, videoUrl: pageVideo },
      { title: 'Posts', count: posts, videoUrl: postVideo },
    ];

    this.setState({ cards });
  }

  public render(): React.ReactElement<ISecurityProps> {
    return (
      <section className={styles.security}>
        <h2>{this.props.description}</h2>
        <div className={styles.cardContainer}>
          {this.state.cards.map((card, index) => (
            <div key={index} className={styles.card}>
              <Card {...card} />
            </div>
          ))}
        </div>
      </section>
    );
  }
}

const Card: React.FC<ICardData> = ({ title, count, videoUrl }) => {
  const [hover, setHover] = React.useState(false);

  return (
    <div
      className={styles.cardInner}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {hover && videoUrl && (
        <video autoPlay muted loop className={styles.backgroundVideo}>
          <source src={videoUrl} type="video/mp4" />
        </video>
      )}
      <div className={styles.overlay}>
        <h3>{title}</h3>
        <p>{count}</p>
      </div>
    </div>
  );
};
