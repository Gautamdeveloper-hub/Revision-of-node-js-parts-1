console.log("gautam is good person");

const fs = require("fs")
fs.writeFile("gautam.txt", " hey gauytam you are good developer ", (err)=>{
  if(err)  console.log("file is not created")
    else console.log("file is created succesfully")
})
