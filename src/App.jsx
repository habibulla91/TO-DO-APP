

import { useState } from "react"
import Entry from "./assets/components/Entry"
import Search from "./assets/components/Search"


function App() {
  const [add, setAdd] = useState([
    {name : "C++", id: "0"},
    {name : "Java", id: "1"},
    {name : "Python", id: "2"},
    {name : "React JS", id: "3"},
  ]);
  function handleAdd(text){
    if(!text) return alert("Please enter Name");
    setAdd(prev => [
      ...prev,
      {name: text, id:add.length},
    ])
  }
  function handleDelete(id){
      setAdd(add.filter(t => t.id !== id));
  }
  return (
    <>
      <div className="main_con">
        <Entry onHandleDelete={handleDelete} task={add}/>
        <Search onChangeAdd={handleAdd}/>
      </div>
    </>
  )
}

export default App
