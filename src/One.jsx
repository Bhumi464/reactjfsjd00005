// import Seven from './Seven.jsx'

// function Two() {
//     return(
//         <div>
//             <h2>js developer</h2>
//             <Three/>
//         </div>
//     )
// }

// const Three =() =>{
//     return(
//         <div>
//             <h2>java developer</h2>
//         </div>
//     )
// }

// function One() {
//     return(
//         <div>
//             <h2>Hello react and JS and css and html</h2>
//             <Two/>
//             {/* <Three/> */}
//             <Seven/>
//         </div>
//     )
// }
// export default One


// import './One.css'

let name = "Bhumi"
let branch = "MCA"

function One() {
    return(
        <div>
            <h3 id='demo'>My name is {name} and branch is {branch}</h3>
            <img className='image' src='data:image/jpeg;base64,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' alt=''></img>
        </div>
    )
}

//property destruction
// const One = (props)=>{
//     const {name,age,branch} = props.name1
//     return(
//         <div>
//             {/* <One1/> */}
//             <h2>{name}</h2>
//             <h2>{age}</h2>
//             <h2>{branch}</h2>
//         </div>
//     )
// }
export default One