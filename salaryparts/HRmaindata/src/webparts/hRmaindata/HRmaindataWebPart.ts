import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'HRmaindataWebPartStrings';
import HRmaindata from './components/HRmaindata';
import { IHRmaindataProps } from './components/IHRmaindataProps';

export interface IHRmaindataWebPartProps {
  description: string;
}

export default class HRmaindataWebPart extends BaseClientSideWebPart<IHRmaindataWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IHRmaindataProps> = React.createElement(
      HRmaindata,
      {
        description: this.properties.description,
        context: this.context // ✅ Just pass WebPartContext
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
