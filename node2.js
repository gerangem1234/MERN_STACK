
//SERVER CREATE
const http=require("http")
const calci =require("./module")
const app=http.createServer((request, response)=>{
    //MULTIPLE WRITE ALLOW 
    //COMPOLSORY REQUIRED AND PASSED THE sTRING TYPE DATA
 response.write("Hello welcome to node js")
  response.write("Hello welcome to node js 2")
   response.write("Hello welcome to node js 3")
   response.write("addition is", calci(100,200,"+"))
 response.end()

})
const PORT=1000
const HOST="127.0.0.1"
app.listen(PORT,HOST,()=>{
    console.log(`Server is successfully running....http:${PORT}:${HOST}`)
})

