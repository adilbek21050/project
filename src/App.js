import './App.scss';
import {Route, Routes} from "react-router-dom";
import Header from "./conponent/Header";
import Main from "./conponent/Main";

function App() {

    return (
        <>
            <div className="app">
                <div className="container">
                    <Header/>
                    <Routes>
                        <Route path={"/"} element={<Main/>}/>
                    </Routes>
                </div>
            </div>
        </>
    );
}

export default App;
