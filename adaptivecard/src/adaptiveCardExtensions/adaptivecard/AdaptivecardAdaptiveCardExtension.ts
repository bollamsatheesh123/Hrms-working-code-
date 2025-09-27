import { IPropertyPaneConfiguration } from '@microsoft/sp-property-pane';
import { BaseAdaptiveCardExtension } from '@microsoft/sp-adaptive-card-extension-base';
import { sp } from '@pnp/sp/presets/all';

import { CardView } from './cardView/CardView';
import { QuickView } from './quickView/QuickView';
import { AdaptivecardPropertyPane } from './AdaptivecardPropertyPane';

export interface IAdaptivecardAdaptiveCardExtensionProps {
  title: string;
}

export interface IAdaptivecardAdaptiveCardExtensionState {}

const CARD_VIEW_REGISTRY_ID = 'Adaptivecard_CARD_VIEW';
export const QUICK_VIEW_REGISTRY_ID = 'Adaptivecard_QUICK_VIEW';

export default class AdaptivecardAdaptiveCardExtension extends BaseAdaptiveCardExtension<
  IAdaptivecardAdaptiveCardExtensionProps,
  IAdaptivecardAdaptiveCardExtensionState
> {
  private _deferredPropertyPane: AdaptivecardPropertyPane;

  public onInit(): Promise<void> {
    // Setup PnPjs with SPFx context
    sp.setup({
      spfxContext: this.context
    });

    this.state = {};

    this.cardNavigator.register(CARD_VIEW_REGISTRY_ID, () => new CardView());
    this.quickViewNavigator.register(QUICK_VIEW_REGISTRY_ID, () => new QuickView());

    this._deferredPropertyPane = new AdaptivecardPropertyPane();

    return Promise.resolve();
  }

  protected renderCard(): string | undefined {
    return CARD_VIEW_REGISTRY_ID;
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return this._deferredPropertyPane.getPropertyPaneConfiguration();
  }
}
