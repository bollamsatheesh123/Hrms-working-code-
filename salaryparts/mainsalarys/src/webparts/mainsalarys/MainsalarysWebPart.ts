import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import Mainsalarys from './components/Mainsalarys';
import { IMainsalarysProps } from './components/IMainsalarysProps';
import { sp } from "@pnp/sp/presets/all";

export interface IMainsalarysWebPartProps {
  description: string;
}

export default class MainsalarysWebPart extends BaseClientSideWebPart<IMainsalarysWebPartProps> {

  public onInit(): Promise<void> {
    return super.onInit().then(_ => {
      sp.setup({ spfxContext: this.context });
    });
  }

  public render(): void {
    const element: React.ReactElement<IMainsalarysProps> = React.createElement(
      Mainsalarys,
      {
        description: this.properties.description,
        items: [],
        spContext: this.context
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
}
