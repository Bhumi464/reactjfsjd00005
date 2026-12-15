import { useState } from "react";
//import { useEffect } from "react";
import Two from './Two'
import One from './One'

const Hooks=()=>{
    const[data,setData]=useState(true)

    // useEffect(()=>{if(data=="raju"){
    //     setData("ramesh")
    // }
    // else{
    //     setData("akash")
    // }
    // },[])

    return(
        <div>
            {data?<One/>:<Two/>}
        </div>
    )
}

export default Hooks