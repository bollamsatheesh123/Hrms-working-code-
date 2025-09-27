import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'CalenderpieWebPartStrings';
import Calenderpie from './components/Calenderpie';
import { ICalenderpieProps } from './components/ICalenderpieProps';

export interface ICalenderpieWebPartProps {
  description: string;
}

export default class CalenderpieWebPart extends BaseClientSideWebPart<ICalenderpieWebPartProps> {

  public render(): void {
    // Pass the web part properties as props to the React component
    const element: React.ReactElement<ICalenderpieProps> = React.createElement(
      Calenderpie,
      {
        description: this.properties.description,
        context: this.context // if your Calenderpie component uses the context for PnPjs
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
