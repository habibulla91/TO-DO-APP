import { useState } from "react";

function Search({onChangeAdd}) {
    const [text, setText] = useState("");
    return (
        <div>
            <div className="search_con">
                <input type="text" className="search_box" value={text} onChange={(e)=> setText(e.target.value)}/>
                <button onClick={()=> {
                    onChangeAdd(text);
                    setText("");
                }} className="search_btn">Add</button>
            </div>
        </div>
    )
}

export default Search
