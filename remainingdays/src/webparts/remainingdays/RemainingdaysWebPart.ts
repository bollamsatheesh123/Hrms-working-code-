import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'RemainingdaysWebPartStrings';
import Remainingdays from './components/Remainingdays';
import { IRemainingdaysProps } from './components/IRemainingdaysProps';

export interface IRemainingdaysWebPartProps {
  description: string;
}

export default class RemainingdaysWebPart extends BaseClientSideWebPart<IRemainingdaysWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IRemainingdaysProps> = React.createElement(
      Remainingdays,
      {
        description: this.properties.description // ✅ pass description prop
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
