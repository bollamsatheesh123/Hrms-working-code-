declare interface IListviiewCommandSetStrings {
  Command1: string;
  Command2: string;
}

declare module 'ListviiewCommandSetStrings' {
  const strings: IListviiewCommandSetStrings;
  export = strings;
}
