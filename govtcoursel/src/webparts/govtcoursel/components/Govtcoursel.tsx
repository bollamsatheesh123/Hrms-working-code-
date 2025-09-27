// import * as React from 'react';
// import styles from './Govtcoursel.module.scss';
// import type { IGovtcourselProps } from './IGovtcourselProps';
// import { sp } from "@pnp/sp/presets/all";
// import Slider from "react-slick";

// import 'slick-carousel/slick/slick.css';
// import 'slick-carousel/slick/slick-theme.css';

// interface IEventItem {
//   Title: string;
//   Location: string;
//   Venue: string;
// }

// export default class Govtcoursel extends React.Component<IGovtcourselProps, { items: IEventItem[] }> {
//   constructor(props: IGovtcourselProps) {
//     super(props);
//     this.state = {
//       items: []
//     };
//   }

//   public componentDidMount(): void {
//     sp.setup({
//       sp: {
//         baseUrl: this.props.siteUrl
//       }
//     });

//     this.loadEvents();
//   }

//   private async loadEvents(): Promise<void> {
//     try {
//       const events: IEventItem[] = await sp.web.lists
//         .getByTitle("UpcomingEvents")
//         .items.select("Title", "Location", "Venue")
//         .get();

//       this.setState({ items: events });
//     } catch (error) {
//       console.error("Error loading events:", error);
//     }
//   }

//   public render(): React.ReactElement<IGovtcourselProps> {
//     const settings = {
//       dots: true,
//       infinite: true,
//       speed: 500,
//       slidesToShow: 3,
//       slidesToScroll: 1,
//       autoplay: true,
//       autoplaySpeed: 3000
//     };

//     return (
//       <section className={styles.govtcoursel}>
//         <h2 className={styles.heading}>{this.props.description}</h2>
//         {this.state.items.length > 0 ? (
//           <Slider {...settings}>
//             {this.state.items.map((event, index) => (
//               <div key={index} className={styles.card}>
//                 <h3>{event.Title}</h3>
//                 <p><strong>Location:</strong> {event.Location}</p>
//                 <p><strong>Venue:</strong> {event.Venue}</p>
//               </div>
//             ))}
//           </Slider>
//         ) : (
//           <p>Loading events...</p>
//         )}
//       </section>
//     );
//   }
// }


import * as React from 'react';
import styles from './Govtcoursel.module.scss';
import type { IGovtcourselProps } from './IGovtcourselProps';
import { sp } from '@pnp/sp/presets/all';

import { Swiper, SwiperSlide } from 'swiper/react';

// Correct imports for Swiper 8+
import EffectCoverflow from 'swiper/modules/effect-coverflow/effect-coverflow';
import Pagination from 'swiper/modules/pagination/pagination';
import Navigation from 'swiper/modules/navigation/navigation';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

interface IEventItem {
  Title: string;
  Location: string;
  Venue: string;
}

export default class Govtcoursel extends React.Component<IGovtcourselProps, { items: IEventItem[] }> {
  constructor(props: IGovtcourselProps) {
    super(props);
    this.state = {
      items: []
    };
  }

  public componentDidMount(): void {
    sp.setup({
      sp: {
        baseUrl: this.props.siteUrl
      }
    });

    this.loadEvents();
  }

  private async loadEvents(): Promise<void> {
    try {
      const events = await sp.web.lists.getByTitle('UpcomingEvents')
        .items.select('Title', 'Location', 'Venue')
        .get();

      this.setState({ items: events });
    } catch (error) {
      console.error('Error fetching events:', error);
    }
  }

  public render(): React.ReactElement<IGovtcourselProps> {
    return (
      <section className={styles.govtcoursel}>
        <h2>{this.props.description}</h2>
        {this.state.items.length > 0 ? (
          <Swiper
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={'auto'}
            spaceBetween={40}
            coverflowEffect={{
              rotate: 60,
              stretch: 0,
              depth: 200,
              modifier: 1.5,
              slideShadows: true,
            }}
            pagination={{ clickable: true }}
            navigation={true}
            modules={[EffectCoverflow, Pagination, Navigation]}
            className={styles.swiperContainer}
          >
            {this.state.items.map((event, idx) => (
              <SwiperSlide key={idx} style={{ width: '320px', height: '380px' }}>
                <div className={styles.card}>
                  <h3>{event.Title}</h3>
                  <p><strong>Location:</strong> {event.Location}</p>
                  <p><strong>Venue:</strong> {event.Venue}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <p>Loading events...</p>
        )}
      </section>
    );
  }
}
