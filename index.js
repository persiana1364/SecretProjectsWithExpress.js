//To see how the final website should work, run "node solution.js".
//Make sure you have installed all the dependencies with "npm i".
//The password is ILoveProgramming
import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url"; 
//مسیر پوشه سرور
const __dirName = dirname(fileURLToPath(import.meta.url));
const app = express();
const port = 3000 ;
//ترجمه برای سرور و یافتن فایل های ثابت
app.use(express.urlencoded({extended: true}));
app.use(express.static(__dirName + "/public"));
//مشخص کردن روت ها
app.get("/",(req,res)=>{
    res.sendFile(__dirName + "/public/index.html");
})
app.post("/check", (req,res)=>{
    const yourPass = req.body.password
    const truePass = "ILoveProgramming"

    if (yourPass==truePass){
        res.sendFile(__dirName + "/public/secret.html");
    }else{
        res.sendFile(__dirName + "/public/index.html");
    }
    
})

//ساخت سرور
app.listen(port , ()=>{
    console.log(`Server is running on port ${port}`);
}
)


