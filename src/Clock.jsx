import { useState ,useEffect} from "react";
const clock=()=>{
  const[time,setTime]=useState(new Date());
   const updateTime=()=>{
      setTime(new Date());
    };
  useEffect(()=>{
    const id = setInterval(updateTime,1000);
    return()=> {
      clearInterval(id);
    };
  },[]); 
  return(
    <div>
      <h1>Timer</h1>
      {time.getHours()}:{time.getMinutes()}:{time.getSeconds()}
      <br></br>
      <button onClick={updateTime}>Change Time</button>
    </div>
  )
}
export default clock;