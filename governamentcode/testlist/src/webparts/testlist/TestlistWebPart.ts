import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'TestlistWebPartStrings';
import Testlist from './components/Testlist';
import { ITestlistProps } from './components/ITestlistProps';

export interface ITestlistWebPartProps {
  description: string;
}

export default class TestlistWebPart extends BaseClientSideWebPart<ITestlistWebPartProps> {

  public render(): void {
    const element: React.ReactElement<ITestlistProps> = React.createElement(
      Testlist,
      {
        context: this.context,        // <-- Pass SPFx context here
        description: this.properties.description // optional, if you use description in Testlist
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
