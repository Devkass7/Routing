import {BrowserRouter, Routes, Route, Link} from "react-router"
import Home from "./Home.jsx"

export default function App(){

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element = {<Home />}/>
            </Routes>
        </BrowserRouter>
    )
   
}