import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'MonthlypayslipWebPartStrings';
import Monthlypayslip from './components/Monthlypayslip';
import { IMonthlypayslipProps } from './components/IMonthlypayslipProps';

import { sp } from '@pnp/sp/presets/all';

export interface IMonthlypayslipWebPartProps {
  description: string;
}

export default class MonthlypayslipWebPart extends BaseClientSideWebPart<IMonthlypayslipWebPartProps> {

  protected async onInit(): Promise<void> {
    await super.onInit();
    sp.setup({
      spfxContext: this.context
    });
  }

  public render(): void {
    const element: React.ReactElement<IMonthlypayslipProps> = React.createElement(
      Monthlypayslip,
      {
        description: this.properties.description,
        domId: `payslip-content-${this.instanceId}` // ✅ Unique ID per WebPart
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
