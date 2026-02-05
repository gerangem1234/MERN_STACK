const http=require('http')
const url=require('url')

const app=http.createServer((req,res)=>{

   
    res.write("<h1>Node JS Server Up....</h1>")

 const url_link="https://www.amazon.in/iPhone-Pro-256-Promotion-Breakthrough/dp/B0FQFYYPZF/?_encoding=UTF8&pd_rd_w=SkMYz&content-id=amzn1.sym.163c611d-45af-44a2-803f-ecf4de66c803%3Aamzn1.symc.b1464ab7-6d6a-4fc8-be8f-f2e9bcc64228&pf_rd_p=163c611d-45af-44a2-803f-ecf4de66c803&pf_rd_r=0CZD7DNWVY4MNDF5MV46&pd_rd_wg=iKxW4&pd_rd_r=d5af7f82-01cf-4559-8af5-1a9de9e99c2b&ref_=pd_hp_d_btf_ci_mcx_mr_ca_id_hp_d"
    
    const result=url.parse(url_link,true)
    
    console.log(result)


    res.end("response end")

})
const PORT=3000
const HOST='127.0.0.1'
app.listen(PORT,HOST,()=>{
    console.log(`Server is running on http://${HOST}:${PORT}`)
})