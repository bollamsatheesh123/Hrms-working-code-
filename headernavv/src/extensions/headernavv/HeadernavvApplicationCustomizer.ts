
// import { Log } from '@microsoft/sp-core-library';
// import {
//   BaseApplicationCustomizer,
//   PlaceholderContent,
//   PlaceholderName
// } from '@microsoft/sp-application-base';
// import * as strings from 'HeadernavvApplicationCustomizerStrings';
// import styles from '../AppCustomizer.module.scss';
// import { escape } from '@microsoft/sp-lodash-subset';

// const LOG_SOURCE: string = 'HeadernavvApplicationCustomizer';

// export interface IHeadernavvApplicationCustomizerProperties {
//   Top: string;
//   Bottom: string;
// }

// export default class HeadernavvApplicationCustomizer
//   extends BaseApplicationCustomizer<IHeadernavvApplicationCustomizerProperties> {

//   private _topPlaceholder: PlaceholderContent | undefined;
//   private _bottomPlaceholder: PlaceholderContent | undefined;

//   public onInit(): Promise<void> {
//     Log.info(LOG_SOURCE, `Initialized ${strings.Title}`);
//     this.context.placeholderProvider.changedEvent.add(this, this._renderPlaceHolders);
//     return Promise.resolve();
//   }

//   private _renderPlaceHolders(): void {
//     console.log("Available placeholders:", this.context.placeholderProvider.placeholderNames);

//     // Top Placeholder
//     if (!this._topPlaceholder) {
//       this._topPlaceholder = this.context.placeholderProvider.tryCreateContent(
//         PlaceholderName.Top,
//         { onDispose: this._onDispose }
//       );

//       if (this._topPlaceholder?.domElement) {
//         const topText = escape(this.properties?.Top || "(Top property was not defined.)");
//         this._topPlaceholder.domElement.innerHTML = `
//           <div class="${styles.app}">
//             <div class="${styles.top}">
//               <i class="ms-Icon ms-Icon--Info" aria-hidden="true"></i> ${topText}
//             </div>
//           </div>`;
//       }
//     }

//     // Bottom Placeholder
//     if (!this._bottomPlaceholder) {
//       this._bottomPlaceholder = this.context.placeholderProvider.tryCreateContent(
//         PlaceholderName.Bottom,
//         { onDispose: this._onDispose }
//       );

//       if (this._bottomPlaceholder?.domElement) {
//         const bottomText = escape(this.properties?.Bottom || "(Bottom property was not defined.)");
//         this._bottomPlaceholder.domElement.innerHTML = `
//           <div class="${styles.app}">
//             <div class="${styles.bottom}">
//               <i class="ms-Icon ms-Icon--Info" aria-hidden="true"></i> ${bottomText}
//             </div>
//           </div>`;
//       }
//     }
//   }

//   private _onDispose(): void {
//     console.log('[HeadernavvApplicationCustomizer] Disposed placeholders.');
//   }
// }



import { Log } from '@microsoft/sp-core-library';
import {
  BaseApplicationCustomizer,
  PlaceholderContent,
  PlaceholderName
} from '@microsoft/sp-application-base';

import * as strings from 'HeadernavvApplicationCustomizerStrings';
import styles from '../AppCustomizer.module.scss';

const LOG_SOURCE: string = 'HeadernavvApplicationCustomizer';

export interface IHeadernavvApplicationCustomizerProperties {
  Top: string;
  Bottom: string;
}

export default class HeadernavvApplicationCustomizer
  extends BaseApplicationCustomizer<IHeadernavvApplicationCustomizerProperties> {

  private _topPlaceholder: PlaceholderContent | undefined;
  private _bottomPlaceholder: PlaceholderContent | undefined;

  public onInit(): Promise<void> {
    Log.info(LOG_SOURCE, `Initialized ${strings.Title}`);
    this.context.placeholderProvider.changedEvent.add(this, this._renderPlaceholders);
    return Promise.resolve();
  }

  private _renderPlaceholders(): void {
    // Top Navigation
    if (!this._topPlaceholder) {
      this._topPlaceholder = this.context.placeholderProvider.tryCreateContent(
        PlaceholderName.Top,
        { onDispose: this._onDispose }
      );

      if (this._topPlaceholder?.domElement) {
        this._topPlaceholder.domElement.innerHTML = `
          <div class="${styles.app}">
            <div class="${styles.topNav}">
              <ul class="${styles.navList}">
                <li class="${styles.navItem}"><a href="/sites/FYIairline/SitePages/Locations.aspx">Documents</a></li>
                <li class="${styles.navItem}"><a href="/sites/FYIairline/SitePages/Locations.aspx">Files</a></li>
                <li class="${styles.navItem}"><a href="/sites/FYIairline">Home</a></li>
                <li class="${styles.navItem}"><a href="/sites/FYIairline/SitePages/Locations.aspx">Closed Files</a></li>
                <li class="${styles.navItem}"><a href="/sites/FYIairline/SitePages/Locations.aspx">Completed Files</a></li>
              </ul>
            </div>
          </div>`;
      }
    }

    // Bottom Navigation
    if (!this._bottomPlaceholder) {
      this._bottomPlaceholder = this.context.placeholderProvider.tryCreateContent(
        PlaceholderName.Bottom,
        { onDispose: this._onDispose }
      );

      if (this._bottomPlaceholder?.domElement) {
        this._bottomPlaceholder.domElement.innerHTML = `
          <div class="${styles.app}">
            <div class="${styles.bottomNav}">
              <ul class="${styles.navList}">
                <li class="${styles.navItem}"><a href="/sites/FYIairline/SitePages/Locations.aspx">Closed Files</a></li>
                <li class="${styles.navItem}"><a href="/sites/FYIairline/SitePages/Locations.aspx">Pending Files</a></li>
                <li class="${styles.navItem}"><a href="/sites/FYIairline/SitePages/Locations.aspx">Target Files</a></li>
                <li class="${styles.navItem}"><a href="/sites/FYIairline/SitePages/Locations.aspx">Working Tasks</a></li>
              </ul>
            </div>
          </div>`;
      }
    }
  }

  private _onDispose(): void {
    console.log('Disposed custom top and bottom placeholders.');
  }
}
