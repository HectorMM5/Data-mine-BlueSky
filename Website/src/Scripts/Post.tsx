export interface Post {
  author: string;
  text: string;
  embed: string | null; 
  likes: number;
  reposts: number;
  comments: number;
}