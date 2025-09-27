import { SPFI } from "@pnp/sp";
import { getSP } from "./pnpjsConfig"; // You need to set this up

export default class SpService {
  private sp: SPFI;

  constructor() {
    this.sp = getSP();
  }

  public async getListCount(): Promise<number> {
    const lists = await this.sp.web.lists();
    return lists.length;
  }

  public async getLibraryCount(): Promise<number> {
    const libs = await this.sp.web.lists.filter("BaseTemplate eq 101")(); // Doc Libraries
    return libs.length;
  }

  public async getPageCount(): Promise<number> {
    const pages = await this.sp.web.lists.getByTitle("Site Pages").items();
    return pages.length;
  }

  public async getPostCount(): Promise<number> {
    const posts = await this.sp.web.lists.getByTitle("Posts").items();
    return posts.length;
  }

  public async getVideoUrl(cardType: string): Promise<string> {
    const items = await this.sp.web.lists.getByTitle("Videos").items.filter(`Title eq '${cardType}'`)();
    return items.length ? items[0].File.ServerRelativeUrl : '';
  }
}
