import { BaseAdaptiveCardView } from '@microsoft/sp-adaptive-card-extension-base';
import { IAdaptiiveAdaptiveCardExtensionProps, IAdaptiiveAdaptiveCardExtensionState } from '../AdaptiiveAdaptiveCardExtension';

export interface ICardViewData {
  title: string;
}

export class CardView extends BaseAdaptiveCardView<
  IAdaptiiveAdaptiveCardExtensionProps,
  IAdaptiiveAdaptiveCardExtensionState,
  ICardViewData
> {
  public get data(): ICardViewData {
    return {
      title: this.properties.title
    };
  }

  public get template(): unknown {
    return {
      type: "AdaptiveCard",
      version: "1.5",
      body: [
        {
          type: "TextBlock",
          text: "${title}",
          weight: "Bolder",
          size: "Medium"
        }
      ]
    };
  }
}
