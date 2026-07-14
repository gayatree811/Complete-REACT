function PrintHello(){
    console.log("bye");
}
function printBye(){
    console.log("hello");
}

export default function Button(){
    return(
        <div>
            <button onClick={PrintHello}>Click me</button>
            <p onClick={printBye}>this is paragraph</p>
        </div>
    )
}