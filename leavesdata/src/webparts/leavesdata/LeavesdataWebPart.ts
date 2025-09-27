import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import { sp } from "@pnp/sp/presets/all";

import Leavesdata from './components/Leavesdata';
import { ILeavesdataProps } from './components/ILeavesdataProps';

export interface ILeavesdataWebPartProps {
  description: string;
  siteEmail: string;  // email to filter list data
}

export default class LeavesdataWebPart extends BaseClientSideWebPart<ILeavesdataWebPartProps> {

  public onInit(): Promise<void> {
    return super.onInit().then(_ => {
      sp.setup({
        spfxContext: this.context as any  // <-- fix typing issue here by casting to any
      });
    });
  }

  public render(): void {
    const element: React.ReactElement<ILeavesdataProps> = React.createElement(
      Leavesdata,
      {
        siteEmail: this.properties.siteEmail,
        description: this.properties.description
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
          header: { description: "Configure leave viewer" },
          groups: [
            {
              groupName: "Leave Settings",
              groupFields: [
                PropertyPaneTextField('siteEmail', {
                  label: "User Email (to search)"
                }),
                PropertyPaneTextField('description', {
                  label: "Description"
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
