const Log = require('./logger');
async function main(){
    await Log(
        "frontend",
        "info",
        "component",
        "Login page rendered successfully"
    );
    await Log(
        "frontend",
        "error",
        "hook",
        "recerived string,expected bool"
    ); 
}
main();