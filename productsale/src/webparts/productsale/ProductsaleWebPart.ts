


import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import { sp } from "@pnp/sp/presets/all";

import Productsale from './components/Productsale';
import { IProductsaleProps } from './components/IProductsaleProps';

export interface IProductsaleWebPartProps {}

export default class ProductsaleWebPart extends BaseClientSideWebPart<IProductsaleWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IProductsaleProps> = React.createElement(Productsale, {
      Siteurl: this.context.pageContext.web.absoluteUrl,
      ListName: "ProductList",
      context: this.context
    });

    ReactDom.render(element, this.domElement);
  }

  protected onInit(): Promise<void> {
    return super.onInit().then(_ => {
      sp.setup({
        spfxContext: this.context
      });
    });
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }
}

