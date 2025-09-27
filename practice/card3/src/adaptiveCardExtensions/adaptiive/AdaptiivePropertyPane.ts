import { IPropertyPaneConfiguration, PropertyPaneTextField } from '@microsoft/sp-property-pane';

export class AdaptiivePropertyPane {
  public getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: { description: 'Basic Settings' },
          groups: [
            {
              groupFields: [
                PropertyPaneTextField('title', {
                  label: 'Title'
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
