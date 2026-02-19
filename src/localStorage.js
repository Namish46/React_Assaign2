import React, { useState } from "react";
function useLocalStorage(key,initVal){
    let getVal=localStorage.getItem(key);
    if(getVal==null){
        getVal=initVal;
    }
    const [val,setVal]=useState(getVal);
    const setGetval=(newVal)=>{
    setVal(newVal);
    localStorage.setItem(key,newVal);
    }
    return [val,setGetval];
}
export default useLocalStorage;