import { Log } from '@microsoft/sp-core-library';
import {
  BaseApplicationCustomizer,
  PlaceholderContent,
  PlaceholderName
} from '@microsoft/sp-application-base';
import { escape } from '@microsoft/sp-lodash-subset';

import * as strings from 'AppcustomApplicationCustomizerStrings';
import styles from '../AppCustomizer.module.scss'; // ✅ FIXED

const LOG_SOURCE: string = 'AppcustomApplicationCustomizer';

export interface IAppcustomApplicationCustomizerProperties {
  top: string;
  Bottom: string;
}

export default class AppcustomApplicationCustomizer
  extends BaseApplicationCustomizer<IAppcustomApplicationCustomizerProperties> {

  private _topPlaceholder: PlaceholderContent | undefined;
  private _bottomPlaceholder: PlaceholderContent | undefined;

  public onInit(): Promise<void> {
    Log.info(LOG_SOURCE, `Initialized ${strings.Title}`);
    this.context.placeholderProvider.changedEvent.add(this, this._renderPlaceholders);
    return Promise.resolve();
  }

  private _renderPlaceholders(): void {
    console.log("AppcustomApplicationCustomizer._renderPlaceholders()");
    console.log(
      "Available placeholders: ",
      this.context.placeholderProvider.placeholderNames
        .map(name => PlaceholderName[name])
        .join(", ")
    );

    // Top placeholder
    if (!this._topPlaceholder) {
      this._topPlaceholder = this.context.placeholderProvider.tryCreateContent(
        PlaceholderName.Top,
        { onDispose: this._onDispose }
      );

      if (!this._topPlaceholder) {
        console.error("The expected placeholder (Top) was not found.");
        return;
      }

      if (this.properties && this._topPlaceholder.domElement) {
        const topString: string = this.properties.top || "";
        this._topPlaceholder.domElement.innerHTML = `
          <div class="${styles.app}">
            <div class="${styles.top}">
              <i class="ms-Icon ms-Icon--Info" aria-hidden="true"></i> ${escape(topString)}
            </div>
          </div>`;
      }
    }

    // Bottom placeholder
    if (!this._bottomPlaceholder) {
      this._bottomPlaceholder = this.context.placeholderProvider.tryCreateContent(
        PlaceholderName.Bottom,
        { onDispose: this._onDispose }
      );

      if (!this._bottomPlaceholder) {
        console.error("The expected placeholder (Bottom) was not found.");
        return;
      }

      if (this.properties && this._bottomPlaceholder.domElement) {
        const bottomString: string = this.properties.Bottom || "";
        this._bottomPlaceholder.domElement.innerHTML = `
          <div class="${styles.app}">
            <div class="${styles.Bottom}">
              <i class="ms-Icon ms-Icon--Info" aria-hidden="true"></i> ${escape(bottomString)}
            </div>
          </div>`;
      }
    }
  }

  private _onDispose(): void {
    console.log('[AppcustomApplicationCustomizer._onDispose] Disposed custom top and bottom placeholders.');
  }
}
