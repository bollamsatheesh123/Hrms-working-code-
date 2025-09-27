import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'HRdatamonthwiseslipWebPartStrings';
import HRdatamonthwiseslip from './components/HRdatamonthwiseslip';
import { IHRdatamonthwiseslipProps } from './components/IHRdatamonthwiseslipProps';

export interface IHRdatamonthwiseslipWebPartProps {
  description: string;
}

export default class HRdatamonthwiseslipWebPart extends BaseClientSideWebPart<IHRdatamonthwiseslipWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IHRdatamonthwiseslipProps> = React.createElement(
      HRdatamonthwiseslip,
      {
        description: this.properties.description,
        context: this.context // ✅ pass SPFx context to React component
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
