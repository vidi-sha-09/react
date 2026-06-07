- vscode - emmet - html:5

### create heading using html
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>React App</title>
</head>
<body>
    <div id="root">
        <h1>Hello World</h1>
    </div>
</body>
</html>
```

### Js

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>React App</title>
</head>
<body>
    <div id="root"></div>
    <script>
        const heading = document.createElement("h1");
        heading.innerHTML = "Hello world from javascript code";
        const root = document.getElementById("root");
        root.appendChild(heading);
    </script>
</body>
</html>
```

### React 

browser donot understand react code.
get react in our project
1. cdn react - go through it
    once cdn links added . browser will understand the react code
    ```html
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>React App</title>
    </head>
    <body>
        <div id="root">
        </div>
    <script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
    ```


### the links here are the links to actual react code ->

```html
<script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
<script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></

</body>
</html>
```
- the code in these links are just a normal js code provided to us by facebook developers.
- injected to our project
- src="https://unpkg.com/react@18/umd/react.development.js" - core file of react
- src="https://unpkg.com/react-dom@18/umd/react-dom.development.js" - react dom file, library useful for dom operations, need to modify the dom.

- why 2 files? 
    - can be 1 also - no, because react works on multiple devices, mobile and windows/brosers etc.
- react doesnot only work on browsers, also works on mobile phones - react native, react 3d. there are diff functions, methods that are used inside react native etc.
- main file is core react thing
- dom - bridge between react and browsers - react dom - to connect to dom
- these 2script files injected into code - super powers that react and react dom is giving to us. we have to use these powers and build large scale applications.
- this will enable to build the super powerful applications.

- react needs a root to perform dom operation.
- it has simple apis. intuitive.
- root place we will render everything inside it


### what is crossorigin? ---- The crossorigin attribute in an HTML script tag tells the browser how to handle a script fetched from a third-party domain.

> CORS: It stands for cross-origin resource sharing. It is a mechanism by which one webpage requests to another domain for fetching out the resource like audio, video, script, etc. from the third party server without leaking their credentials information. 

### use react and build basic html program.

```html
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>React App</title>
</head>

<body>
    <div id="root">
    </div>
    <script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
    <script>
        const heading = React.createElement('h1', {}, "Hello from React!");

        const root = ReactDOM.createRoot(document.getElementById("root"));

        root.render(heading)
    </script>
</body>

</html>
```

- react gives us super power ways to amnipulate dom
- most costly operations in a webpage - most imp hit - when the dom nodes need to be manipulated - DOM tree gets changed
- adding/removing nodes from DOM. - all the frameworks and lib try to optimise it.
- react gives these helper functions to make these things work in a performat way.


#### what does React.createElement gives us?
what is the heading here?
```
const heading = React.createElement('h1', { id: "heading" }, "Hello from React!");

```


it is an OBJECT - react element - react h1 element - normal js object
it has props:
props are children plus attributes that we pass in:
```
props: 
    children: 
        "Hello from React!"
    id: 
        "heading"
```
- root.render(heading) -> takes the react obj javascript object and put it inside the root (converts object to html tag). heading is basically a h1 tag that browser understands
> ReactElement(Object) => HTML(Browser Understands)


#### HOWEVER IT IS A VERY COMPLICATED, TIDIOUS AND UNTIDY WAY OF WRITING A COMPLEX CODE WIT MULTIPLE ELEMENTS INSIDE DOM.
eg:
```js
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
        React.createElement('div', { id: "child1" },
            [
                React.createElement('h1', {}, "I am h1 tag"),
                React.createElement('h2', {}, "I am h2 tag")
            ]
        ),
        React.createElement('div', { id: "child2" },
            [
                React.createElement('h1', {}, "I am h1 tag"),
                React.createElement('h2', {}, "I am h2 tag")
            ]
        )
    ]
)
```

- this is why there is something known qas JSX. 
- many beleive that react can only be written inside JSX
- react in itself doesnt depend on jsx - but it makes writing react easier

> why script in body and not in head?
>
> why script in body and not outside it?

- ROOT.RENDER() - **REPLACES** ANYTHING THAT WE HAVE INSIDE ROOT ELEMENT. THAT MEANS ANYTHING INSIDE THIS DIV WITH ID AS ROOT WILL BE REPLACED BY THE ONE BEING PASSED IN RENDER FUNCTION.

- React only works inside div id root, any element before or after root div will NOT be replaced by react. ONLY the ones INSIDE ROOT will be replaced by react.

- React is called as a libraray also - it can work ona small portion of a page, only the place where div is root is there.
- Framework affects whole app.