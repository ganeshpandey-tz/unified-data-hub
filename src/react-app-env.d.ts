// Type declarations for importing CSS files
declare module '*.css' {
  const content: { [className: string]: string };
  export default content;
}

// For side-effect CSS imports
declare module '*.css' {
  const content: any;
  export = content;
}
