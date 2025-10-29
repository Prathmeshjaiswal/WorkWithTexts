import React, {useState} from 'react'


export default function TextForm(props) {
    const[text,setText] = useState("This is sample text...");


    const handleUpperClick =()=>{
        setText(text.toUpperCase());
    }
    const handleOnChange =(event)=>{
        setText(event.target.value);

    }
    const handleLowerClick =()=>{
        setText(text.toLowerCase());
    }
  return (
    <>
    <div className={`container text-${props.mode==="light"?"black":"white"}`}>      
        <h1>{props.heading}</h1>
        <div className ="mybox bg-black">
        <textarea className="form-control" value ={text} id="mybox" onChange={handleOnChange} rows="7"></textarea>
        </div>
        <button className="btn btn-primary my-4" onClick={handleUpperClick} >convert to UpperCase</button>
        <button className="btn btn-primary mx-2 " onClick ={handleLowerClick}>Convert to LowerCase</button>
        {/* <button className ="btn btn-dark" onClick={hadleTheme}>{btntext}</button> */}
    </div>

    <div className ={`container text-${props.mode==="light"?"black":"white"}`}>
        <h3>Your summary of text------></h3>
        <p>{text.split(" ").length} words and {text.length} characters</p>
        <p>{0.008*text.split(" ").length} minutes it will take to read text</p>
    </div>
    </>
  )
}
