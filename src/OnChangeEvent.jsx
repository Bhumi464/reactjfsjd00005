import { useState } from "react";

const OnChangeEvent=()=>{
    const [name,setName]=useState("")
    const [name1,setName1]=useState()

    const data = (e)=>{
        setName(e.target.value)
    }

    const demo=()=>{
        setName1(name)
    }

    return (
        <div>
            <section>
            <label>Name:</label>
            <input type="text" placeholder="Enter Name" onChange={data}></input>
            <button onClick={demo}>Add</button>
            <h2>{name1}</h2>
            </section>
        </div>
    )
}

export default OnChangeEvent