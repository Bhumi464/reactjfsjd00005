import {useState } from "react";

const ResizeEvent=()=>{
    const [size, setSize]=useState({width:window.innerWidth,height:window.innerHeight})
    const updateSize=()=>{
        setSize({width:window.innerWidth,height:window.innerHeight})
    }
    window.addEventListener("resize",updateSize)
    

    return(
        <div>
        <h2>Width: {size.width}px</h2>
        <h2>Height: {size.height}px</h2>
        </div>
    )
}

export default ResizeEvent