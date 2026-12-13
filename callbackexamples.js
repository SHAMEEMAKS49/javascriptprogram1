function login(callback){
    setTimeout(()=>{
        console.log("login successful");
        callback();
    },2000);
}
function dashboard(){
    console.log("welcome dashboard");
}
login(dashboard);


