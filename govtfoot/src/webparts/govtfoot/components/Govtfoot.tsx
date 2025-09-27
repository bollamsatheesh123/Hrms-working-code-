import * as React from 'react';
import styles from './Govtfoot.module.scss';
import { IGovtfootProps } from './IGovtfootProps';

export default class Govtfoot extends React.Component<IGovtfootProps> {
  public render(): React.ReactElement<IGovtfootProps> {
    return (
      <section className={styles.container}>
        <div className={styles.grid}>

          {/* Media Column */}
          <div className={styles.column}>
            <div className={styles.title}>Media</div>
            <a className={styles.linkBox} href="/sites/your-site/Lists/PhotoGallery">Photo Gallery</a>
            <a className={styles.linkBox} href="/sites/your-site/Lists/VideoGallery">Video Gallery</a>
            <a className={styles.linkBox} href="/sites/your-site/Lists/NewsPress">News & Press Releases</a>
          </div>

          {/* Directory Links Column */}
          <div className={styles.column}>
            <div className={styles.title}>Directory Links</div>
            <a className={styles.linkBox} href="/sites/your-site/Lists/StateWeb">State Web</a>
            <a className={styles.linkBox} href="/sites/your-site/Lists/DistrictWeb">District Web</a>
            <a className={styles.linkBox} href="/sites/your-site/Lists/OtherWeb">Other Web</a>
            
          </div>

          {/* Emergency Contact Column */}
          <div className={styles.column}>
            <div className={styles.title}>Emergency Contact</div>
            <a className={styles.linkBox} href="/sites/your-site/Lists/Police">Police</a>
            <a className={styles.linkBox} href="/sites/your-site/Lists/Fire">Fire</a>
            <a className={styles.linkBox} href="/sites/your-site/Lists/Ambulance">Ambulance</a>
          </div>

          {/* Follow Us Column */}
          {/* <div className={styles.column}>
            <div className={styles.title}>Follow Us</div>
            <a className={styles.linkBox} href="https://www.instagram.com" target="_blank">Instagram</a>
            <a className={styles.linkBox} href="https://www.facebook.com" target="_blank">Facebook</a>
            <a className={styles.linkBox} href="https://www.linkedin.com" target="_blank">LinkedIn</a>
          </div> */}
          <div className={styles.column}>
  <div className={styles.title}>Follow Us</div>

  <a className={styles.linkBox} href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
    <img
      src="https://cdn-icons-png.flaticon.com/16/2111/2111463.png"
      alt="Instagram"
      style={{ width: 16, height: 16, marginRight: 8, verticalAlign: 'middle' }}
    />
    Instagram
  </a>

  <a className={styles.linkBox} href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
    <img
      src="https://cdn-icons-png.flaticon.com/16/733/733547.png"
      alt="Facebook"
      style={{ width: 16, height: 16, marginRight: 8, verticalAlign: 'middle' }}
    />
    Facebook
  </a>

  <a className={styles.linkBox} href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
    <img
      src="https://cdn-icons-png.flaticon.com/16/174/174857.png"
      alt="LinkedIn"
      style={{ width: 16, height: 16, marginRight: 8, verticalAlign: 'middle' }}
    />
    LinkedIn
  </a>
</div>
{/* <div className={styles.column}>
  <div className={styles.title}>Follow Us</div>

  <a className={styles.linkBox} href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
    <img
      src="https://cdn-icons-png.flaticon.com/24/2111/2111463.png"
      alt="Instagram"
      style={{ width: 24, height: 24 }}
    />
  </a>

  <a className={styles.linkBox} href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
    <img
      src="https://cdn-icons-png.flaticon.com/24/733/733547.png"
      alt="Facebook"
      style={{ width: 24, height: 24 }}
    />
  </a>

  <a className={styles.linkBox} href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
    <img
      src="https://cdn-icons-png.flaticon.com/24/174/174857.png"
      alt="LinkedIn"
      style={{ width: 24, height: 24 }}
    />
  </a>
</div> */}


        </div>
      </section>
    );
  }
}

