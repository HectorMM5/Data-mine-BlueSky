export interface Post {
  title: string;
  text: string;
  likes: number;
  reposts: number;
  comments: number;
  embed: string | null; // Assuming embed is an image URL or null
}