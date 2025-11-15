
export default function ({title , state , stateFunction}){
    return(
        <div className="inpts">
            <h4>{title}</h4>
            <input type="number" onChange={(e)=>{stateFunction(e.target.value)}} value={state} ></input>
        </div>
    )
}