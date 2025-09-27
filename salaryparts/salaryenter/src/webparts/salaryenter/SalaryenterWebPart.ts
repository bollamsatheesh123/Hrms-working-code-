import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'SalaryenterWebPartStrings';
import Salaryenter from './components/Salaryenter';
import { ISalaryenterProps } from './components/ISalaryenterProps';

export interface ISalaryenterWebPartProps {
  description: string;
}

export default class SalaryenterWebPart extends BaseClientSideWebPart<ISalaryenterWebPartProps> {

  public render(): void {
    const element: React.ReactElement<ISalaryenterProps> = React.createElement(
      Salaryenter,
      {
        description: this.properties.description,
        context: this.context   // ✅ pass SPFx context to component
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
                  label: strings.DescriptionFieldLabel,
                  multiline: true
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
