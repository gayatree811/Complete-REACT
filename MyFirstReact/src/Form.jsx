function handelformsubmit(event){
    event.preventDefault();
    console.log("form was submited")
}

export default function Form(){
    return(
        <form>
            <input placeholder="write somthing" ></input>
            <button onClick={handelformsubmit}>submit</button>
        </form>
    )
}