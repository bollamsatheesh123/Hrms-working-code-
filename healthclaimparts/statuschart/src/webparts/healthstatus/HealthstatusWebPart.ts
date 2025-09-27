import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'HealthstatusWebPartStrings';
import Healthstatus from './components/Healthstatus';
import { IHealthstatusProps } from './components/IHealthstatusProps';

export interface IHealthstatusWebPartProps {
  description: string;
}

export default class HealthstatusWebPart extends BaseClientSideWebPart<IHealthstatusWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IHealthstatusProps> = React.createElement(
      Healthstatus,
      {
        context: this.context,
        description: this.properties.description // ✅ pass description if needed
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
          header: {
            description: strings.PropertyPaneDescription
          },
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
