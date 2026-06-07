error:

```js
🚨 @parcel/transformer-js: Browser scripts cannot have imports or exports.
/Users/vidishapandey/code/learnings/react/App.js:1:1
> 1 | import React from "react";
>   | ^^^^^^^^^^^^^^^^^^^^^^^^^^
  2 | import ReactDOM from "react-dom";
  3 | 
/Users/vidishapandey/code/learnings/react/index.html:14:1
  13 |     <div id="root">demo</div>
> 14 |     <script src="./App.js"></script>
>    | ^ The environment was originally created here
  15 | </body>
  16 | 
💡 Add the type="module" attribute to the <script> tag.
📝 Learn more
```

> JS treats `<script>` tag as a normal browser script, and therefore it says that the file cannot have import and export statements.
>
>But we know that this script is not normal browser script. therefore as the hint says we need to define the attribute type="module" for this script.