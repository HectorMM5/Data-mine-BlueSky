import React from 'react';
import type { ReactNode } from 'react';

interface PostWrapperProps {
    img: ReactNode;
    header: ReactNode;
    row: ReactNode;
}

const PostWrapper: React.FC<PostWrapperProps> = ({ img, header, row }) => (
    <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 16, maxWidth: 400 }}>
        <div style={{ marginBottom: 12 }}>{img}</div>
        <div style={{ marginBottom: 8 }}>{header}</div>
        <div>{row}</div>
    </div>
);

export default PostWrapper;