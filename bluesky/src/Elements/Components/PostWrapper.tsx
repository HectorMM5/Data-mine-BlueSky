import type { ReactNode } from 'react';

interface PostWrapperProps {
    header: ReactNode;
    img?: ReactNode;
    bodyText: ReactNode;
}

function PostWrapper({ header, img, bodyText }: PostWrapperProps) {
    return (
        <div className="postWrapper">
            <div className='postTitle'>{header}</div>
            <div className="bodyText">{bodyText}</div>
            {img && <div className="imageContainer">{img}</div>}
        </div>
    );
}

export default PostWrapper;
    