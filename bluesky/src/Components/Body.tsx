import React from "react"
import PostWrapper from "./PostWrapper"
import Topbar from "./Topbar/Topbar"
import ImageLandscape from '../assets/image.png'
import './Body.css'

interface BodyProps {
    children?: React.ReactNode;
}

function Body({ children }: BodyProps) {
    return (
        <div className="bodyStyle">
            <Topbar />
            <div className="contentStyle">
                <h1 style={{ fontSize: "2rem", marginBottom: "1rem", color: "#61dafb" }}>
                    Welcome to Bluesky
                </h1>

                <PostWrapper
                    header={<h2>Feed Title</h2>}
                    row={<p>This is where posts will go!</p>}
                    img={<img src={ImageLandscape} style={{ objectFit: "cover", width: "100%", height: "auto" }} alt="Preview" />}
                />
            </div>
        </div>
    );
}

export default Body;
