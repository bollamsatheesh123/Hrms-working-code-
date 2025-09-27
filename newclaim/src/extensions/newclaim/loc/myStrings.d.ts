declare interface INewclaimCommandSetStrings {
  Command1: string;
  Command2: string;
}

declare module 'NewclaimCommandSetStrings' {
  const strings: INewclaimCommandSetStrings;
  export = strings;
}
