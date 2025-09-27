import { Log } from '@microsoft/sp-core-library';
import {
  BaseApplicationCustomizer,
  PlaceholderContent,
  PlaceholderName
} from '@microsoft/sp-application-base';
import * as React from 'react';
import * as ReactDOM from 'react-dom';

import TopNav from '../TopNav';  // Adjust path based on your folder structure

import * as strings from 'NavigationgApplicationCustomizerStrings';

const LOG_SOURCE: string = 'NavigationgApplicationCustomizer';

export interface INavigationgApplicationCustomizerProperties {
  testMessage?: string;
}

export default class NavigationgApplicationCustomizer
  extends BaseApplicationCustomizer<INavigationgApplicationCustomizerProperties> {

  private topPlaceholder?: PlaceholderContent;

  public onInit(): Promise<void> {
    Log.info(LOG_SOURCE, `Initialized ${strings.Title}`);

    this.context.placeholderProvider.changedEvent.add(this, this.renderPlaceholders.bind(this));
    this.renderPlaceholders();

    return Promise.resolve();
  }

  private renderPlaceholders(): void {
    if (!this.topPlaceholder) {
      this.topPlaceholder = this.context.placeholderProvider.tryCreateContent(PlaceholderName.Top);

      if (!this.topPlaceholder) {
        console.error('Top placeholder not found');
        return;
      }

      if (this.topPlaceholder.domElement) {
        ReactDOM.render(<TopNav />, this.topPlaceholder.domElement as Element);
      }
    }
  }
}
