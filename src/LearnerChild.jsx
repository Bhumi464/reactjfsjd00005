const LearnerChild=(Learner)=>{
    const {id,name,age,branch}=Learner.learner1

    return(
        <div>
            <h2>{id}</h2>
            <h2>{name}</h2>
            <h2>{age}</h2>
            <h2>{branch}</h2>
        </div>
    )
}

export default LearnerChild