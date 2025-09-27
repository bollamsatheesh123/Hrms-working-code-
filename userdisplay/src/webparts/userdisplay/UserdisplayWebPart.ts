import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'UserdisplayWebPartStrings';
import Userdisplay from './components/Userdisplay';
import { IUserdisplayProps } from './components/IUserdisplayProps';

export interface IUserdisplayWebPartProps {
  description: string;
}

export default class UserdisplayWebPart extends BaseClientSideWebPart<IUserdisplayWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IUserdisplayProps> = React.createElement(
      Userdisplay,
      {
        context: this.context // ✅ Pass context prop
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


