import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'AprtconWebPartStrings';
import Aprtcon from './components/Aprtcon';
import { IAprtconProps } from './components/IAprtconProps';

export interface IAprtconWebPartProps {
  description: string;
}

export default class AprtconWebPart extends BaseClientSideWebPart<IAprtconWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IAprtconProps> = React.createElement(
      Aprtcon,
      {
        context: this.context // ✅ Pass context here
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
