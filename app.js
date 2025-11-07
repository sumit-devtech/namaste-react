const heading = React.createElement("h1", { id: "heading" }, "Hello from React'!");
const child = React.createElement("div", { id: "child" }, heading);
const child1 = React.createElement("div", { id: "child" }, heading);

const parent = React.createElement("div", { id: "parent" }, [child, child1]);


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
console.log(parent);