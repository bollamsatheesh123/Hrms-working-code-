import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'HealthclaiminputWebPartStrings';
import Healthclaiminput from './components/Healthclaiminput';
import { IHealthclaiminputProps } from './components/IHealthclaiminputProps';

// WebPart properties
export interface IHealthclaiminputWebPartProps {
  description: string;
}

export default class HealthclaiminputWebPart extends BaseClientSideWebPart<IHealthclaiminputWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IHealthclaiminputProps> = React.createElement(
      Healthclaiminput,
      {
        context: this.context,              // SPFx context
        description: this.properties.description // Add this if you want to pass description
      }
    );

    ReactDom.render(element, this.domElement);
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: { description: strings.PropertyPaneDescription },
          groups: [
            {
              groupName: strings.BasicGroupName,
              groupFields: [
                PropertyPaneTextField('description', {
                  label: strings.DescriptionFieldLabel
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
