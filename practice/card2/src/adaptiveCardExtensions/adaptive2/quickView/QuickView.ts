import {
  ISPFxAdaptiveCard,
  BaseAdaptiveCardQuickView
} from '@microsoft/sp-adaptive-card-extension-base';

import {
  IAdaptive2AdaptiveCardExtensionProps,
  IAdaptive2AdaptiveCardExtensionState
} from '../Adaptive2AdaptiveCardExtension';

import { SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http';

export interface IQuickViewData {}

export class QuickView extends BaseAdaptiveCardQuickView<
  IAdaptive2AdaptiveCardExtensionProps,
  IAdaptive2AdaptiveCardExtensionState,
  IQuickViewData
> {
  public get data(): IQuickViewData {
    return {};
  }

  public get template(): ISPFxAdaptiveCard {
    return require('./template/QuickViewTemplate.json');
  }

  public async onAction(action: any): Promise<void> {
    if (action.type === 'Submit') {
      const { title, name, email } = action.data;

      const safeTitle = title || '';
      const safeName = name || '';
      const safeEmail = email || '';

      try {
        // No need to get list entity type if not sending __metadata

        // Use the exact internal names of your list fields
        const postBody = {
          Title: safeTitle,
          UserName: safeName,  // Replace with your internal field name
          UserEmail: safeEmail // Replace with your internal field name
        };

        console.log('Submitting body:', postBody);

        const postUrl = `${this.context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('UserData')/items`;

        const response: SPHttpClientResponse = await this.context.spHttpClient.post(
          postUrl,
          SPHttpClient.configurations.v1,
          {
            headers: {
              'Accept': 'application/json;odata=nometadata',
              'Content-Type': 'application/json;odata=nometadata; charset=utf-8'
            },
            body: JSON.stringify(postBody)
          }
        );

        if (response.ok) {
          alert('User data submitted successfully!');
        } else {
          const error = await response.json();
          console.error('Submit failed:', error);
          alert(`Failed to submit data: ${JSON.stringify(error)}`);
        }
      } catch (err) {
        console.error('Error submitting data:', err);
        alert(`An error occurred while submitting data: ${err}`);
      }
    }
  }
}
