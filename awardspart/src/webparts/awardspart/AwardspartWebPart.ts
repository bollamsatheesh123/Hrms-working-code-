import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'AwardspartWebPartStrings';
import Awardspart from './components/Awardspart';
import { IAwardspartProps } from './components/IAwardspartProps';

export interface IAwardspartWebPartProps {
  description: string;
}

export default class AwardspartWebPart extends BaseClientSideWebPart<IAwardspartWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IAwardspartProps> = React.createElement(
      Awardspart,
      {
        description: this.properties.description,
        context: this.context  // Pass context here!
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
