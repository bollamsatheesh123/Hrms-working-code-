import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import { spfi } from '@pnp/sp';
import { SPFx } from '@pnp/sp/behaviors/spfx';
import '@pnp/sp/webs';
import '@pnp/sp/lists';
import '@pnp/sp/items';

import Userget from './components/Userget';
import { IUsergetProps } from './components/IUsergetProps';

export interface IUsergetWebPartProps {}

export default class UsergetWebPart extends BaseClientSideWebPart<IUsergetWebPartProps> {
  public async render(): Promise<void> {
    const userName = this.context.pageContext.user.displayName;

    const sp = spfi().using(SPFx(this.context));

    let sickLeaves = 0;

    try {
      const items = await sp.web.lists.getByTitle("MainLeaves").items
        .filter(`EmployeeName eq '${userName}'`)
        .top(1)();

      if (items.length > 0) {
        sickLeaves = items[0]["Sick Leaves"] || 0;
      }
    } catch (error) {
      console.error("Error fetching Sick Leaves:", error);
    }

    const element: React.ReactElement<IUsergetProps> = React.createElement(Userget, {
      userName: userName,
      sickLeaves: sickLeaves
    });

    ReactDom.render(element, this.domElement);
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }
}
