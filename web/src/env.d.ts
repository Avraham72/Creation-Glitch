// media.ts (shared with the phone app) uses require() for its pictures; on the web it gives the picture's address.
declare function require(path: string): number;
