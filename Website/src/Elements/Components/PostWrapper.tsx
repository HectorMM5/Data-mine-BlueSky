import { type Post } from "../../Scripts/Post";

interface PostWrapperProps {
  post: Post;
}

function PostWrapper({ post }: PostWrapperProps) {
  return (
    <div className="postWrapper">
      <div className="postTitle">{post.title}</div>
      <div className="bodyText">{post.text}</div>
      {post.embed && <div className="imageContainer">{post.embed}</div>}
      <small>
        ❤️ {post.likes} | 🔁 {post.reposts} | 💬 {post.comments}
      </small>
    </div>
  );
}

export default PostWrapper;
