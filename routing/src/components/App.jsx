import {BrowserRouter, Routes, Route, Link} from "react-dom"


export default function App(){

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element = {<Home />}/>
            </Routes>
        </BrowserRouter>
    )
   
}