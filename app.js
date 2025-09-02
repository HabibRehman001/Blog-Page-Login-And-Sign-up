var infos =[];
function onClick(){
let email = document.getElementsByClassName('inpt2')[0].value
let password = document.getElementsByClassName('inpt3')[0].value
let name = document.getElementsByClassName('inpt1')[0].value


var info = {
    name : name,
    email : email,
    password : password
}
infos.push(info)
console.log(infos);
  

localStorage.setItem('infos', JSON.stringify(infos));
email = ''
password = ''
name = ''
window.location.href = "html/signin.html"
};
var get = document.getElementsByClassName('inpt1')[0].value

