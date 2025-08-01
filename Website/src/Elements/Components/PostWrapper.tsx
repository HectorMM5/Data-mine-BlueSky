import { type Post } from "../../Scripts/Post";
import "../Stylesheets/PostWrapper.css";

interface PostWrapperProps {
  post: Post;
}

function PostWrapper({ post }: PostWrapperProps) {
  return (
    <div className="postWrapper">
      <div className="bodyText">{post.text}</div>
      {post.embed && <div className="imageContainer">{post.embed}</div>}
      <div className="statistics">
        ❤️ {post.likes} | 🔁 {post.reposts} | 💬 {post.comments}
      </div>
    </div>
  );
}

export default PostWrapper;
