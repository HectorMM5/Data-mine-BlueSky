import type { ReactNode } from 'react';

interface PostWrapperProps {
    header: ReactNode;
    img?: ReactNode;
    row: ReactNode;
}

function PostWrapper({ header, img, row }: PostWrapperProps) {
    return (
        <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 16, maxWidth: 400, margin: '0 auto' }}>
            <div style={{ marginBottom: 8 }}>{header}</div>
            <div className="post-row">{row}</div>
            {img && <div style={{ marginBottom: 12 }}>{img}</div>}
        </div>
    );
}

export default PostWrapper;
    