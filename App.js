import React from "react";
import ReactDOM from "react-dom/client";


const Title = () =>  (
    <div id="title">
    <h1>This is a title component</h1>
    </div>
)


const MainContent = () => {
    return (
    <div id="main">
        {/* {Title()} */}
        <Title />
        <h2>This is a main component.</h2>
    </div>
)
};



const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<MainContent />);