import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'WebthreeWebPartStrings';
import Webthree from './components/Webthree';
import { IWebthreeProps } from './components/IWebthreeProps';

export interface IWebthreeWebPartProps {
  description: string;
}

export default class WebthreeWebPart extends BaseClientSideWebPart<IWebthreeWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IWebthreeProps> = React.createElement(
      Webthree,
      {
        description: this.properties.description // pass description prop if needed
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
