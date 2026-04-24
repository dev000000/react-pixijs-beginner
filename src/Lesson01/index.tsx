import React, { useEffect } from 'react';
import { Application } from 'pixi.js';

const Lesson01: React.FC = () => {
    const mycanvas = React.createRef<HTMLDivElement>();
    useEffect(() => {
        const app = new Application();
        app.init({
            width: 800,
            height: 600,
            backgroundColor: 0x1099bb,
        }).then(() => {
            mycanvas.current?.appendChild(app.canvas);
        })

    }, []);
    return (
        <div id='mycanvas' ref={mycanvas}></div>
    )
}
export default Lesson01