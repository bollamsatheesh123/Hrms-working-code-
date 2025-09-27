// import * as React from 'react';
// import styles from './Qlinks.module.scss';
// import type { IQlinksProps } from './IQlinksProps';

// const socialMediaLinks = [
//   {
//     name: 'Facebook',
//     image: 'https://images.macrumors.com/t/YGBiFEtr9o7VeuewEkYglZlIvgw=/800x0/article-new/2021/03/Facebook-Feature.jpg?lossy',
//     url: 'https://www.facebook.com',
//   },
//   {
//     name: 'Instagram',
//     image: 'https://images.macrumors.com/t/OniJMhcV6YgGKoi8nDO_K4k69nU=/800x0/article-new/2021/03/Instagram-Feature-2.jpg?lossy',
//     url: 'https://www.instagram.com',
//   },
//   {
//     name: 'Twitter',
//     image: 'https://upload.wikimedia.org/wikipedia/commons/b/b7/X_logo.jpg',
//     url: 'https://www.twitter.com',
//   },
//   {
//     name: 'LinkedIn',
//     image: 'https://d30i16bbj53pdg.cloudfront.net/wp-content/uploads/2016/10/linkedin-earnings1.png',
//     url: 'https://www.linkedin.com',
//   }
// ];

// export default class Qlinks extends React.Component<IQlinksProps> {
//   public render(): React.ReactElement<IQlinksProps> {
//     return (
//       <section className={styles.container}>
//         {socialMediaLinks.map((media, index) => (
//           <div
//             key={index}
//             className={styles.card}
//             onClick={() => window.open(media.url, '_blank')}
//           >
//             <img src={media.image} alt={media.name} className={styles.icon} />
//             <h3>{media.name}</h3>
//           </div>
//         ))}
//       </section>
//     );
//   }
// }


import * as React from 'react';
import styles from './Qlinks.module.scss';
import type { IQlinksProps } from './IQlinksProps';

const socialMediaLinks = [
  {
    name: 'Facebook',
    bgImage: 'https://images.macrumors.com/t/YGBiFEtr9o7VeuewEkYglZlIvgw=/800x0/article-new/2021/03/Facebook-Feature.jpg?lossy',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg',
    url: 'https://www.facebook.com',
  },
  {
    name: 'Instagram',
    bgImage: 'https://images.macrumors.com/t/OniJMhcV6YgGKoi8nDO_K4k69nU=/800x0/article-new/2021/03/Instagram-Feature-2.jpg?lossy',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg',
    url: 'https://www.instagram.com',
  },
  {
    name: 'Twitter',
    bgImage: 'https://upload.wikimedia.org/wikipedia/commons/b/b7/X_logo.jpg',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Logo_of_Twitter.svg',
    url: 'https://www.twitter.com',
  },
  {
    name: 'LinkedIn',
    bgImage: 'https://d30i16bbj53pdg.cloudfront.net/wp-content/uploads/2016/10/linkedin-earnings1.png',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png',
    url: 'https://www.linkedin.com',
  }
];

export default class Qlinks extends React.Component<IQlinksProps> {
  public render(): React.ReactElement<IQlinksProps> {
    return (
      <section className={styles.container}>
        {socialMediaLinks.map((media, index) => (
          <div
            key={index}
            className={styles.card}
            style={{ backgroundImage: `url(${media.bgImage})` }}
            onClick={() => window.open(media.url, '_blank')}
          >
            <img
              src={media.logo}
              alt={`${media.name} logo`}
              className={styles.overlayImage}
            />
            <h3>{media.name}</h3>
          </div>
        ))}
      </section>
    );
  }
}
