import './App.css'
import {Header} from "./site/Header.tsx";
import {Body} from "./site/Body.tsx";
import {Footer} from "./site/Footer.tsx";

function App() {
    return (
        <div className="app">
            <Header titleForHeader="NEW HEADER"/>
            <Body titleForBody = "NEW BODY"/>
            <Footer titleForFooter="NEW FOOTER"/>
        </div>
    )
}

export default App
