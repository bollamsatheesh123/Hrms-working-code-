import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'NewmonthchartWebPartStrings';
import Newmonthchart from './components/Newmonthchart';
import { INewmonthchartProps } from './components/INewmonthchartProps';

export interface INewmonthchartWebPartProps {
  description: string;
}

export default class NewmonthchartWebPart extends BaseClientSideWebPart<INewmonthchartWebPartProps> {

  public render(): void {
    const element: React.ReactElement<INewmonthchartProps> = React.createElement(
      Newmonthchart,
      {
        description: this.properties.description,
        context: this.context // ✅ Pass SPFx context here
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
