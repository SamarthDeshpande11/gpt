const getCurrentUser=async()=>{
    try {
        const {data}=await AudioParam.get("/api/me")
        console.log(data)
    } catch (error) {
        console.log(error)
    }
}

export default getCurrentUser