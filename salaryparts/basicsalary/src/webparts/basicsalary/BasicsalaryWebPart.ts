import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'BasicsalaryWebPartStrings';
import Basicsalary from './components/Basicsalary';
import { IBasicsalaryProps } from './components/IBasicsalaryProps';

export interface IBasicsalaryWebPartProps {
  description: string;
}

export default class BasicsalaryWebPart extends BaseClientSideWebPart<IBasicsalaryWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IBasicsalaryProps> = React.createElement(
      Basicsalary,
      {
        context: this.context,        // ✅ Pass SPFx context
        description: this.properties.description // (optional if you want description)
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
