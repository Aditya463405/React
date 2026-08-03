const root = document.getElementById('root');

const element = React.createElement('h1', {id:"first", className:"header", style:{background:"blue", fontSize:"20px", color:"White"} }, "Hello, World!");
const element2 = React.createElement('h2', {id:"first", className:"header", style:{background:"black", fontSize:"20px", color:"White"} }, "Bhai Bolte");

const div1 = React.createElement('div', {}, [element, element2]);  // New div //

// ReactDOM.render(element, root);

const root2 = ReactDOM.createRoot(root);  // Access karne ke liye container ka reference lena hoga
root2.render(div1);
// root2.render(element2);