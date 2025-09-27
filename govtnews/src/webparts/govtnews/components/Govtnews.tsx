// import * as React from 'react';
// import styles from './Govtnews.module.scss';
// import type { IGovtnewsProps } from './IGovtnewsProps';
// import { sp } from "@pnp/sp/presets/all";

// interface INewsItem {
//   Title: string;
//   Image: { Url: string };
//   Id: number;
// }

// const ITEMS_PER_PAGE = 3;

// const Govtnews: React.FC<IGovtnewsProps> = () => {
//   const [newsItems, setNewsItems] = React.useState<INewsItem[]>([]);
//   const [currentIndex, setCurrentIndex] = React.useState(0);

//   React.useEffect(() => {
//     sp.web.lists.getByTitle("Newslist").items.select("Id", "Title", "Images").get()
//       .then((items) => setNewsItems(items))
//       .catch(console.error);
//   }, []);

//   const next = () => {
//     if (currentIndex + ITEMS_PER_PAGE < newsItems.length) {
//       setCurrentIndex(currentIndex + ITEMS_PER_PAGE);
//     }
//   };

//   const prev = () => {
//     if (currentIndex - ITEMS_PER_PAGE >= 0) {
//       setCurrentIndex(currentIndex - ITEMS_PER_PAGE);
//     }
//   };

//   const visibleItems = newsItems.slice(currentIndex, currentIndex + ITEMS_PER_PAGE);

//   return (
//     <section className={styles.govtnews}>
//       <div className={styles.navButtons}>
//         <button onClick={prev} disabled={currentIndex === 0}>←</button>
//         <button onClick={next} disabled={currentIndex + ITEMS_PER_PAGE >= newsItems.length}>→</button>
//       </div>

//       <div className={styles.cardsContainer}>
//         {visibleItems.map(item => (
//           <div key={item.Id} className={styles.card}>
//             <div className={styles.imageContainer}>
//               <img src={item.Image?.Url} alt={item.Title} />
//             </div>
//             <div className={styles.title}>{item.Title}</div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Govtnews;

import * as React from 'react';
import styles from './Govtnews.module.scss';
import type { IGovtnewsProps } from './IGovtnewsProps';
import { sp } from "@pnp/sp/presets/all";

interface INewsItem {
  Id: number;
  Title: string;
  NewsImage?: string;  // Image URL string (optional)
}

const ITEMS_PER_PAGE = 2;

const Govtnews: React.FC<IGovtnewsProps> = () => {
  const [newsItems, setNewsItems] = React.useState<INewsItem[]>([]);
  const [currentIndex, setCurrentIndex] = React.useState(0);

  React.useEffect(() => {
    sp.web.lists.getByTitle("Newslist").items
      .select("Id", "Title", "Images")
      .get()
      .then(items => {
        setNewsItems(items);
      })
      .catch(error => {
        console.error('Error fetching news items:', error);
      });
  }, []);

  const next = () => {
    if (currentIndex + ITEMS_PER_PAGE < newsItems.length) {
      setCurrentIndex(currentIndex + ITEMS_PER_PAGE);
    }
  };

  const prev = () => {
    if (currentIndex - ITEMS_PER_PAGE >= 0) {
      setCurrentIndex(currentIndex - ITEMS_PER_PAGE);
    }
  };

  const visibleItems = newsItems.slice(currentIndex, currentIndex + ITEMS_PER_PAGE);

  return (
    <section className={styles.govtnews}>
      <div className={styles.navButtons}>
        <button onClick={prev} disabled={currentIndex === 0}>←</button>
        <button onClick={next} disabled={currentIndex + ITEMS_PER_PAGE >= newsItems.length}>→</button>
      </div>

      <div className={styles.cardsContainer}>
        {visibleItems.length > 0 ? visibleItems.map(item => (
          <div key={item.Id} className={styles.card}>
            <div className={styles.imageContainer}>
              <img
                src={item.NewsImage || 'https://via.placeholder.com/300x150?text=No+Image'}
                alt={item.Title}
                loading="lazy"
              />
            </div>
            <div className={styles.title}>{item.Title}</div>
          </div>
        )) : (
          <div>No news items to display.</div>
        )}
      </div>
    </section>
  );
};

export default Govtnews;
