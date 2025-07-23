import type { ReactNode } from 'react';
import { type Post } from '../../Scripts/Post';

interface PostWrapperProps {
    header: ReactNode;
    img?: ReactNode;
    bodyText: ReactNode;
    post: Post;
}

function PostWrapper({ header, img, bodyText, post }: PostWrapperProps) {
    return (
        <div className="postWrapper">
            <div className='postTitle'>{header}</div>
            <div className="bodyText">{bodyText}</div>
            {img && <div className="imageContainer">{img}</div>}
            <small>❤️ {post.likes} | 🔁 {post.reposts} | 💬 {post.replies}</small>
        </div>
    )
}

export default PostWrapper;
    