// import * as React from 'react';
// import styles from './Webthreetwo.module.scss';
// import type { IWebthreetwoProps } from './IWebthreetwoProps';


// export default class Webthreetwo extends React.Component<IWebthreetwoProps> {
//   public render(): React.ReactElement<IWebthreetwoProps> {
//     const {

//     } = this.props;

//     return (
//       <section >
        

//       </section>
//     );
//   }
// }

import * as React from 'react';
import styles from './Webthreetwo.module.scss';
import type { IWebthreetwoProps } from './IWebthreetwoProps';

interface ICard {
  title: string;
  url: string;
  image: string;
  hoverImage: string;
}

interface IState {
  hoveredIndex: number | null;
}

export default class Webthreetwo extends React.Component<IWebthreetwoProps, IState> {
  constructor(props: IWebthreetwoProps) {
    super(props);
    this.state = {
      hoveredIndex: null
    };
  }

  private cards: ICard[] = [
    {
      title: 'Presentation',
      url: 'https://sf71.sharepoint.com/sites/govtsite/SitePages/PRESENTATION.aspx',
      image: 'https://www.geeky-gadgets.com/wp-content/uploads/2024/04/How-to-use-PowerPoint-Copilot-AI-to-build-amazing-presentation-slides.webp',
      hoverImage: 'https://www.shutterstock.com/image-photo/group-diverse-software-developers-having-600nw-2288178559.jpg'
    },
    {
      title: 'Incidents',
      url: 'https://sf71.sharepoint.com/sites/govtsite/SitePages/INCEDENTS.aspx',
      image: 'https://static.vecteezy.com/system/resources/previews/015/685/152/non_2x/human-resource-management-strategic-planning-for-success-through-people-business-development-concept-by-choosing-professional-leaders-employee-competency-teamwork-man-pointing-virtual-icon-free-photo.jpg',
      hoverImage: 'https://media.istockphoto.com/id/1467509880/photo/hrm-or-human-resource-management-businessman-holding-magnifier-select-and-accept-to-manager.jpg?s=612x612&w=0&k=20&c=jHwUtais34k9MQ_lq703k1jkF5JXBc10imCBsrT4bHY='
    },
    {
      title: 'Completed Incidents',
      url: 'https://sf71.sharepoint.com/sites/govtsite/SitePages/Completed-incedents.aspx',
      image: 'https://thumbs.dreamstime.com/b/close-up-shot-features-checklist-visually-represented-as-completed-task-wooden-round-checkmarks-rest-atop-vibrant-blue-384462438.jpg',
      hoverImage: 'https://www.shutterstock.com/shutterstock/videos/3715035595/thumb/9.jpg?ip=x480'
    }
  ];

  private handleCardClick = (url: string): void => {
    window.location.href = url;
  };

  public render(): React.ReactElement<IWebthreetwoProps> {
    return (
      <div className={styles.cardContainer}>
        {this.cards.map((card, index) => {
          const isHovered = this.state.hoveredIndex === index;
          const backgroundImage = isHovered ? card.hoverImage : card.image;

          return (
            <div
              key={index}
              className={`${styles.card} ${isHovered ? styles.cardZoom : ''}`}
              style={{
                backgroundImage: `url(${backgroundImage})`
              }}
              onClick={() => this.handleCardClick(card.url)}
              onMouseEnter={() => this.setState({ hoveredIndex: index })}
              onMouseLeave={() => this.setState({ hoveredIndex: null })}
            >
              <div className={styles.cardOverlay}>
                <h3>{card.title}</h3>
              </div>
            </div>
          );
        })}
      </div>
    );
  }
}
