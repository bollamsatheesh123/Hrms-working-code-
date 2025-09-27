

import { IPropertyPaneConfiguration, PropertyPaneTextField } from '@microsoft/sp-property-pane';

export class AdaptivePropertyPane {
  public getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: { description: 'Configure the card' },
          groups: [
            {
              groupFields: [
                PropertyPaneTextField('title', {
                  label: 'Card Title'
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
