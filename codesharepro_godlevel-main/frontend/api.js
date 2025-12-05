import { LanguageMenu } from "tldraw";

async function getlang(){
    const response =await fetch("https://emkc.org/api/v2/piston/runtimes/", { method: "GET" });
    const data = await response.json();
    data.map((item)=>{
        console.log(`${item.language} : ${item.version}`);
    })
}

getlang()