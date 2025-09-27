import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import Healthclaim from './components/Healthclaim';
import { IHealthclaimProps } from './components/IHealthclaimProps';

export interface IHealthclaimWebPartProps {
  description: string;
  medicalReport: string;
  remarks: string;
  approver: string;
}

export default class HealthclaimWebPart extends BaseClientSideWebPart<IHealthclaimWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IHealthclaimProps> = React.createElement(
      Healthclaim,   // ✅ use our component
      {
        description: this.properties.description,
        siteUrl: this.context.pageContext.web.absoluteUrl,
        spHttpClient: this.context.spHttpClient,

        // ✅ new props
        medicalReport: this.properties.medicalReport,
        remarks: this.properties.remarks,
        approver: this.properties.approver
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
          header: { description: 'Health Claim Settings' },
          groups: [
            {
              groupName: 'Basic',
              groupFields: [
                PropertyPaneTextField('description', {
                  label: 'Description'
                }),
                PropertyPaneTextField('medicalReport', {
                  label: 'Medical Report (image URL)'
                }),
                PropertyPaneTextField('remarks', {
                  label: 'Remarks'
                }),
                PropertyPaneTextField('approver', {
                  label: 'Approver (email or name)'
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
