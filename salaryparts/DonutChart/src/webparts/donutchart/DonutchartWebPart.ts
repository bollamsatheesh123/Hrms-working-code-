import { Version } from "@microsoft/sp-core-library";
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField,
} from "@microsoft/sp-property-pane";
import { BaseClientSideWebPart } from "@microsoft/sp-webpart-base";
import * as React from "react";
import * as ReactDom from "react-dom";
import Donutchart from "./components/Donutchart";
import { IDonutchartProps } from "./components/IDonutchartProps";

import { sp } from "@pnp/sp/presets/all"; // ✅ use v2 SPFx preset

export interface IDonutchartWebPartProps {
  description: string;
}

export default class DonutchartWebPart extends BaseClientSideWebPart<IDonutchartWebPartProps> {

  protected onInit(): Promise<void> {
    return super.onInit().then(_ => {
      sp.setup({
        spfxContext: this.context // ✅ initialize context
      });
    });
  }

  public render(): void {
    const element: React.ReactElement<IDonutchartProps> = React.createElement(
      Donutchart,
      { description: this.properties.description }
    );

    ReactDom.render(element, this.domElement);
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse("1.0");
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: { description: "Settings" },
          groups: [
            {
              groupName: "General",
              groupFields: [
                PropertyPaneTextField("description", { label: "Description" })
              ]
            }
          ]
        }
      ]
    };
  }
}
