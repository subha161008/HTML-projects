function login=()=>{
let name=document.getElementById("1st").value;
let password=document.getElementById("2nd").value;
    if(name=="admin" && password=="12345"){
        document.getElementById("loginmgs").innerHTML="Login Successfully"
        document.getElementById("registration").style.display="block"
    }else{
        document.getElementById("loginmgs").innerHTML="Not valid"
    }
}