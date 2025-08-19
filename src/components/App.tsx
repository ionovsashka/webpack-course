import React from 'react';
import classes from "./App.modules.scss"
import {Link, Outlet} from "react-router-dom";
import avatarPng from "@/assets/avatar.png"
import avatarJpg from "@/assets/avatar.jpg"
import ImageSvg from "@/assets/app-image.svg"

function a(): void {
    b()
}

function b(): void {
    throw new Error("Not implemented.");
}

export const App = () => {
    const [count, setCount] = React.useState(0);

    const increment = () => {
        //setCount(prevCount => prevCount + 1)
        b()
    };

    // /**
    //  * На данном примере мы видим, что с помощью DefinePlugin
    //  * мы смогли поместить переменную сборки в код и на основе
    //  * этой переменной сделать ветвление.
    //  *
    //  * Таким образом из кода можно убирать логирование в прод сборке, менять
    //  * расширение картинок и так далее.
    //  */
    // if (__PLATFORM__ === "desktop") {
    //     return <h1>PLATFORM IS DESKTOP</h1>
    // }
    //
    // if (__PLATFORM__ === "mobile") {
    //     return <h1>PLATFORM IS MOBILE</h1>
    // }
    //
    // a("123");

    return (
        <div data-testid={"AppTestId"}>
            <h1 data-testid={"Platform"}>PLATFORM={__PLATFORM__}</h1>
            <div>
                <img width={100} height={100} src={avatarPng} alt=""/>
                <img width={100} height={100} src={avatarJpg} alt=""/>
            </div>
            <div>
                <ImageSvg  width={50} height={50} style={{ color: "green" }}/>
            </div>
            <Link to={`/about`}>about</Link>
            <Link to={`/shop`}>shop</Link>
            <h1>{count}</h1>
            <button className={classes.button} onClick={increment}><span>inc</span></button>
            <Outlet />
        </div>
    )
}