import { useState } from "react";
import LearnerChild from "./LearnerChild";
import { ToastContainer, toast } from 'react-toastify';

const Learner=()=>{
    const [learners,setLearners]=useState({id:101,name:"Rahul",age:20,branch:'AIML'})

    const notify = () => toast("Data saved successfully!");

    const data=()=>{
        setLearners({id:102,name:"Bhumi",age:22,branch:"mca"})
        notify()
    }
    return(
        <div>
            <LearnerChild learner1={learners}/>
            <ToastContainer />
            <button onClick={data}>Add</button>
        </div>
    )
}









// const Learner=()=>{
//     const id1=prompt("enter id")
//     const name1=prompt("enter name")
//     const age1=prompt("enter age")
//     const branch1=prompt("enter branch")
//     const [learners,setLearners]=useState({id:id1,name:name1,age:age1,branch:branch1})
    
//     return(
//         <div>
//             <LearnerChild learner1={learners}/>
//         </div>
//     )
// }

export default Learner