import { Web } from "@pnp/sp/presets/all";
import { BaseAdaptiveCardExtensionContext } from "@microsoft/sp-adaptive-card-extension-base";

export interface IUserData {
  Title: string;
  Age?: string; // or other fields
}

export class SharePointService {
  private static listName = 'AdaptiveList';

  public static async saveUserData(context: BaseAdaptiveCardExtensionContext, data: IUserData): Promise<void> {
    const web = Web(context.pageContext.web.absoluteUrl);
    try {
      await web.lists.getByTitle(this.listName).items.add(data);
      console.log('User data saved to SharePoint list');
    } catch (error) {
      console.error('Error saving user data to SharePoint list:', error);
      throw error;
    }
  }
}
