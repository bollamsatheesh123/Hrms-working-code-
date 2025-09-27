import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'LeavesdisplayWebPartStrings';
import Leavesdisplay from './components/Leavesdisplay';
import { ILeavesdisplayProps } from './components/ILeavesdisplayProps';

export interface ILeavesdisplayWebPartProps {
  description: string;
}

export default class LeavesdisplayWebPart extends BaseClientSideWebPart<ILeavesdisplayWebPartProps> {

  public render(): void {
    const element: React.ReactElement<ILeavesdisplayProps> = React.createElement(
      Leavesdisplay,
      {
        context: this.context,        // Pass SPFx context to React component
        description: this.properties.description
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
