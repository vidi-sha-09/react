import React from "react";
import ReactDOM from "react-dom/client";

/**
 * <div id="parent">
 *  <div id="child1">
 *       <h1>I am h1 tag</h1>
 *       <h2>I am h2 tag</h2>
 *  </div>
 *  <div id="child2">
 *       <h1>I am h1 tag</h1>
 *       <h2>I am h2 tag</h2>
 *  </div>
 * </div>
*/

const parent = React.createElement('div',
    { id: "parent" },
    [
        React.createElement('div', { id: "child1", key: "child1" },
            [
                React.createElement('h1', { key: "child1h1" }, "This is a react tutorial"),
                React.createElement('h2', { key: "child1h2" }, "I am h2 tag")
            ]
        ),
        React.createElement('div', { id: "child2", key: "chuld2" },
            [
                React.createElement('h1', { key: "child2h1" }, "I am h1 tag"),
                React.createElement('h2', { key: "child2h2" }, "I am h2 tag")
            ]
        )
    ]
)

console.log(parent);// object
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent) //responsible to take object convert to h1 tag and put in root