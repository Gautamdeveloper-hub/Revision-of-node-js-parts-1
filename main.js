const http = require("http");
const server = http.createServer((req, res, next) => {
  console.log(req.url, req.method);
  res.setHeader("Content-Type", "text/html");
  res.write(`
      <Html>
        <Head>
        <titel>My first page</title>
        </Head>
        <Body>
         <h2> Welcome to gautam coding </h2>
         <form action="/submit-detalis" method="POST">
           <input id="name" type="text" palceholdert="Enter Your name" required/>
              <br>  </br>
          <input id="password" type="text" palceholdert="Enter Your password" required />
               <br>  </br>
           <input type="submit" value="submit" />
           res.end()

          </form>
        </Body>
      </Html>
     

    `);
  // process.exit();
});
server.listen(4000, () => {
  console.log(`server is runnig on adddress http://localhost:4000`);
});
