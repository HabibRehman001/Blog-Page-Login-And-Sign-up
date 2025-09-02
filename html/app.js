
function onClick(){
    var email = document.getElementsByClassName('inpt1')[0].value;
    var password = document.getElementsByClassName('inpt2')[0].value;
    var savedInfos = localStorage.getItem('infos');
    var savedInfos = JSON.parse(localStorage.getItem('infos'));


    let firstUser = savedInfos[0];
    console.log(firstUser);
    
    var email2 = firstUser.email
    password2 = firstUser.password
    if(email === email2 && password === password2){
        window.location.href = "blog.html"
    }
    else{
        alert("login failed")
    }
    // var firstUser = savedInfos[0];
    // if(email === firstUser.email && password === firstUser.password){
        
}    