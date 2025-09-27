import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'HrattendeWebPartStrings';
import Hrattende from './components/Hrattende';
import { IHrattendeProps } from './components/IHrattendeProps';

export interface IHrattendeWebPartProps {
  description: string;
}

export default class HrattendeWebPart extends BaseClientSideWebPart<IHrattendeWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IHrattendeProps> = React.createElement(
      Hrattende,
      {
        description: this.properties.description,
        context: this.context   // 👈 pass SPFx context to React component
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
