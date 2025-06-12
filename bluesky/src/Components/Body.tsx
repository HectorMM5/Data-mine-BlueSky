import React from "react";
import PostWrapper from "./PostWrapper";
import Topbar from "./Topbar/Topbar";

interface BodyProps {
    children?: React.ReactNode;
}

const bodyStyle: React.CSSProperties = {
    minHeight: "100vh",
    minWidth: "100vw",
    background: "#181a1b",
    color: "#e0e0e0",
    fontFamily: "Segoe UI, Arial, sans-serif",
    margin: 0,
    padding: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
};

const contentStyle: React.CSSProperties = {
    background: "#23272a",
    borderRadius: "12px",
    padding: "20vh 30vw",
    boxShadow: "0 4px 24px rgba(0,0,0,0.5)",
    textAlign: "center",
    maxWidth: "500px",
    width: "100%",
    marginTop: "2rem",
    alignItems: "center",
};

const Body: React.FC<BodyProps> = ({ }) => (
    <div style={bodyStyle}>
        <Topbar />
        <div style={contentStyle}>
            <h1 style={{ fontSize: "2rem", marginBottom: "1rem", color: "#61dafb" }}>
                Welcome to Bluesky
            </h1>
            <p>This is a dark themed body page. Start building your app here!</p>
            <PostWrapper
                header={<h2>Feed Title</h2>}
                row={<p>This is where posts will go!</p>}
                img={<img src="someurl.png" alt="Preview" />}
            />
        </div>
    </div>
);

export default Body;
