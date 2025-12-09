import React ,{useEffect, useState} from "react"

const Child =({data})=>{
    //if we did not use useEffect it shows only curfrent value
    useEffect(()=>{
        console.log("updated value every time Child : ",data)
    },[data])
    const handleData=()=>{
        console.log("Print latest value : ",data)
    }
    return(
        <>
            <button onClick={handleData}>Click Child</button>
        </>
    )
}
    const Parent=()=>{
        const [data,setData]=useState(0)
    //     useEffect(()=>{
    //     console.log("Update value everyTime Parent : ",data)
    // },[data]) 
    return(
        <>
            <button onClick={()=>setData(data+1)}>Click Parent </button>
            <Child data={data}/>
        </>
    )
}

export default Parent