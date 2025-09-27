import { IPropertyPaneConfiguration, PropertyPaneTextField } from '@microsoft/sp-property-pane';
import * as strings from 'AddaptiveAdaptiveCardExtensionStrings';

export class AddaptivePropertyPane {
  public getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: {
            description: strings.PropertyPaneDescription
          },
          groups: [
            {
              groupFields: [
                PropertyPaneTextField('title', {
                  label: strings.TitleFieldLabel,
                  // Optionally add placeholder or multiline here
                  placeholder: 'Enter card title'
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
