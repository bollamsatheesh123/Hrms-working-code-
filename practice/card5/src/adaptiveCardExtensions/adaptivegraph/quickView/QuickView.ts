import {
  ISPFxAdaptiveCard,
  BaseAdaptiveCardQuickView
} from '@microsoft/sp-adaptive-card-extension-base';
import * as strings from 'AdaptivegraphAdaptiveCardExtensionStrings';
import {
  IAdaptivegraphAdaptiveCardExtensionProps,
  IAdaptivegraphAdaptiveCardExtensionState
} from '../AdaptivegraphAdaptiveCardExtension';

export interface IQuickViewData {
  title: string;
  subTitle: string;
  populationData: {
    country: string;
    year: number;
    population: number;
  }[];
}

export class QuickView extends BaseAdaptiveCardQuickView<
  IAdaptivegraphAdaptiveCardExtensionProps,
  IAdaptivegraphAdaptiveCardExtensionState,
  IQuickViewData
> {
  public get data(): IQuickViewData {
    return {
      title: strings.Title,
      subTitle: strings.SubTitle,
      populationData: this.state.items.map(i => ({
        country: i.Country,
        year: i.Year,
        population: i.Population
      }))
    };
  }

  public get template(): ISPFxAdaptiveCard {
    return require('./template/QuickViewTemplate.json');
  }
}
