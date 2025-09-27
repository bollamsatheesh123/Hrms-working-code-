import {
  BaseAdaptiveCardQuickView,
  IActionArguments
} from '@microsoft/sp-adaptive-card-extension-base';

import {
  IAdaptiiveAdaptiveCardExtensionProps,
  IAdaptiiveAdaptiveCardExtensionState
} from '../AdaptiiveAdaptiveCardExtension';

import { SPHttpClient } from '@microsoft/sp-http';

import template from './template.json';

export interface IQuickViewData {
  title: string;
}

export class QuickView extends BaseAdaptiveCardQuickView<
  IAdaptiiveAdaptiveCardExtensionProps,
  IAdaptiiveAdaptiveCardExtensionState,
  IQuickViewData
> {
  public get data(): IQuickViewData {
    return {
      title: "Enter your details"
    };
  }

  public get template(): Record<string, unknown> {
    return template;
  }

  public async onAction(action: IActionArguments): Promise<void> {
    if (action.type === 'Submit' && action.data.id === 'submitForm') {
      const { titleField, name, email } = action.data;

      if (!titleField || !name || !email) {
        alert('Please fill in all fields.');
        return;
      }

      try {
        await this.context.spHttpClient.post(
          `${this.context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('UserData')/items`,
          SPHttpClient.configurations.v1,
          {
            headers: {
              Accept: 'application/json;odata=nometadata',
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              Title: titleField,
              Name: name,
              Email: email
            })
          }
        );

        alert('Data saved successfully!');
        this.quickViewNavigator.close();
      } catch (error) {
        alert(`Error saving data: ${error}`);
      }
    }
  }
}
