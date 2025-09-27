import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'CeoanounceWebPartStrings';
import Ceoanounce from './components/Ceoanounce';
import { ICeoanounceProps } from './components/ICeoanounceProps';

export interface ICeoanounceWebPartProps {
  description: string;
}

export default class CeoanounceWebPart extends BaseClientSideWebPart<ICeoanounceWebPartProps> {

  public render(): void {
    const element: React.ReactElement<ICeoanounceProps> = React.createElement(
      Ceoanounce,
      {
        context: this.context,        // Pass SPFx context here
        description: this.properties.description // Optional, if your component uses this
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
