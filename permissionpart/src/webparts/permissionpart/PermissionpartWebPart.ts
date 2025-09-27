import * as React from 'react';
import * as ReactDom from 'react-dom';
import Permissionpart from './components/Permissionpart';
import { IPermissionpartProps } from './components/IPermissionpartProps';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

export default class PermissionpartWebPart extends BaseClientSideWebPart<{}> {

  public render(): void {
    const element: React.ReactElement<IPermissionpartProps> = React.createElement(
      Permissionpart,
      {
        context: this.context
      }
    );

    ReactDom.render(element, this.domElement);
  }
}
