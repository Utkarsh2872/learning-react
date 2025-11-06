const heading = React.createElement('h1', {id : "heading"}, 'Hello World from React!');
//creating element is a core thing of React... this h1 we created is not an html tag but a react element which is a javascript object.
//1st arg - type of html tag we want to create
//2nd arg - attributes we want to add to that tag in form of an object
//3rd arg - children or inner text of that tag


const parent = React.createElement('div', {id : "parent"},[
    React.createElement('h1', {id : "heading1"}, 'I am child 1'),
    React.createElement('h2', {id : "heading2"}, 'I am child 2')
]);

//we need to create a root first to do dom manipulations inside it.. this root is the place where all the react code will run

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(heading); //this render method will take the react element and convert it into an actual html element and place it inside the root div in index.html... basically puts it up in the dom

// root.render(parent);