import React from "react";

// 🔧 Step 1: Add a props interface to allow children
interface BodyProps {
    children?: React.ReactNode;
}

const bodyStyle: React.CSSProperties = {
    minHeight: "100vh",
    background: "#181a1b",
    color: "#e0e0e0",
    fontFamily: "Segoe UI, Arial, sans-serif",
    margin: 0,
    padding: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
};

const cardStyle: React.CSSProperties = {
    background: "#23272a",
    borderRadius: "12px",
    padding: "2rem 3rem",
    boxShadow: "0 4px 24px rgba(0,0,0,0.5)",
    textAlign: "center",
    maxWidth: "400px",
};

const headingStyle: React.CSSProperties = {
    fontSize: "2rem",
    marginBottom: "1rem",
    color: "#61dafb",
};

// 🔧 Step 2: Accept props in the component, including children
const Body: React.FC<BodyProps> = ({ children }) => (
    <div style={bodyStyle}>
        <div style={cardStyle}>
            <h1 style={headingStyle}>Welcome to Bluesky</h1>
            <p>This is a dark themed body page. Start building your app here!</p>
            
            {/* 🔧 Step 3: Render any child content passed to <Body> */}
            {children}
        </div>
    </div>
);

export default Body;
