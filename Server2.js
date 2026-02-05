const http=require("http")

    const app=http.createServer((res,req)=>{
res.write("hello")
res.end();

    })
    const PORT=1000
    const HOST="127.0.0.1"
    app.Listen(PORT,HOST,()=>{
        console.log(`server sucessfully running..http:${PORT}:${HOST}`);
    })
