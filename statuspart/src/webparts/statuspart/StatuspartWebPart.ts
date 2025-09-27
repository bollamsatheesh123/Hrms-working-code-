import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'StatuspartWebPartStrings';
import Statuspart from './components/Statuspart';
import { IStatuspartProps } from './components/IStatuspartProps';

export interface IStatuspartWebPartProps {
  description: string;
}

export default class StatuspartWebPart extends BaseClientSideWebPart<IStatuspartWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IStatuspartProps> = React.createElement(
      Statuspart,
      {
        description: this.properties.description,
        context: this.context  // Pass SPFx context for current user, API calls, etc.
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
