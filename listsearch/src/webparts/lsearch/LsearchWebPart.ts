import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'LsearchWebPartStrings';
import Lsearch from './components/Lsearch';
import { ILsearchProps } from './components/ILsearchProps';

export interface ILsearchWebPartProps {
  description: string;
}

export default class LsearchWebPart extends BaseClientSideWebPart<ILsearchWebPartProps> {

  public render(): void {
    const element: React.ReactElement<ILsearchProps> = React.createElement(
      Lsearch,
      {
        context: this.context, // ✅ Pass context here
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
