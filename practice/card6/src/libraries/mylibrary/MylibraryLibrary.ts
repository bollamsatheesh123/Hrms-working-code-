// export class MylibraryLibrary {
//   public name(): string {
//     return 'MylibraryLibrary';
//   }
// }


/**
 * MylibraryLibrary
 * 
 * This is your main class in the SPFx Library Component.
 * You can add reusable methods here to share across your SPFx projects.
 */
export class MylibraryLibrary {

  /**
   * Returns the library name.
   */
  public name(): string {
    return 'MylibraryLibrary';
  }

  /**
   * Returns a welcome message optionally customized with the user's name.
   * @param userName Optional user name for personalization
   */
  public getWelcomeMessage(userName?: string): string {
    if (userName) {
      return `Welcome to ${this.name()}, ${userName}!`;
    }
    return `Welcome to ${this.name()}!`;
  }

  /**
   * Adds two numbers and returns the result.
   * @param a First number
   * @param b Second number
   */
  public addNumbers(a: number, b: number): number {
    return a + b;
  }
}
