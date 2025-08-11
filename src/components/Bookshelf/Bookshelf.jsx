import { useState } from "react";
const Bookshelf= () =>{
    const[stack,setStack]=useState([])
const [formData,setFormData]=useState({
    title:'',
    author:''
})
const handleChange=(event)=>{
    const currentFormData = { ...formData }
    const inputName = event.target.name
    const inputValue = event.target.value
    currentFormData[inputName] = inputValue
    console.log(inputValue)
    setFormData(currentFormData)
}
const handleSubmit=(event)=>{
    event.preventDefault()
    if (formData.title.trim() && formData.author.trim()) {
      setStack((Stack) => [...Stack, formData])
      setFormData({ title: "", author: "" })
    }

}


return(
    <>
    <div className="bookshelfDiv">
  <div className="formDiv">
    <h3>Add a Book</h3>
    <form onSubmit={handleSubmit}>
        <input value={formData.title} name="title" onChange={handleChange}></input>
        <input value={formData.author} name="author" onChange={handleChange}></input>
        <button type="submit">Add Book</button>
    </form>
  </div>
  
  <div className="bookCardsDiv">{
    stack.map((ff,i)=>(
       <li key={i}>
<h1>{ff.title}</h1>
<p>{ff.author}</p>

       </li>
    ))}</div>
</div>
    
    </>
)
}
export default Bookshelf