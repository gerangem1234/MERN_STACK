
 const http=require("http")
 const app=http.createServer((request, response)=>{
   

  response.write("<h1>Node Js Server</h1>")
  
  response.end()
 
 })
const PORT=1000

const HOST="127.0.0.1"

app.listen(PORT,HOST,()=>{
    console.log(`server successfully..http://${HOST}:${PORT}`);
})
