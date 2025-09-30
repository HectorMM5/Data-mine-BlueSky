export interface Post {
  author: string;
  text: string;
  embed: string[]; 
  likes: number;
  reposts: number;
  comments: number;
}