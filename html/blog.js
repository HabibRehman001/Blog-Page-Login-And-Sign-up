let h1 = document.querySelector('h1');
let h2 = document.querySelector('h2');
var inpt1 = document.querySelector('#inpt1');
let main1 = document.querySelector('.main1');
let main = document.querySelector('.main');
var savedInfos = localStorage.getItem('infos');
var savedInfos = JSON.parse(localStorage.getItem('infos'));
var savedInfos = JSON.parse(localStorage.getItem('infos'));

if (savedInfos && savedInfos.length > 0) {
    let name = savedInfos[0].name;
    h1.innerText = 'Hello ' + name + ' Welcome to your Blog Page';
    h2.innerText = 'Welcome ' + name + ' write your blog below';
} else {
    h1.innerText = 'Welcome Guest';
    h2.innerText = 'Please sign up or log in to continue';
}

// hide the form initially
main1.style.display = 'none';
let name = savedInfos[0].name;
h1.innerText = 'Hello ' + name + ' Welcome to your Blog Page';
h2.innerText = 'Welcome ' + name + ' write your blog below';
main1.style.display = 'none';

function create() {
    main1.style.display = 'flex';
    main.style.display = 'none';
    inpt1.value = name; 
};
function done() {
    main1.style.display = 'none';
    main.style.display = 'flex';

    let val1 = inpt1.value;
    let val2 = document.querySelector('#inpt2').value;
    let val3 = document.querySelector('#inpt3').value;

    // Create blog container
    let blog = document.createElement('div');

    let spn1 = document.createElement('span');
    let spn2 = document.createElement('span');
    let spn3 = document.createElement('span');

    spn1.innerText = val1;
    spn2.innerText = val2;
    spn3.innerText = val3;

    blog.append(spn1, spn2, spn3);


    let btns = document.createElement('div');
    btns.classList.add('btns');


    let btn = document.createElement('button');
    btn.classList.add('btn13');
    btn.innerText = 'edit';
    btn.addEventListener('click', function () {

        main1.style.display = 'flex';
        main.style.display = 'none';


        inpt1.value = spn1.innerText;
        document.querySelector('#inpt2').value = spn2.innerText;
        document.querySelector('#inpt3').value = spn3.innerText;


        let enterBtn = document.querySelector('#btn1');
        enterBtn.onclick = function () {

            spn1.innerText = inpt1.value;
            spn2.innerText = document.querySelector('#inpt2').value;
            spn3.innerText = document.querySelector('#inpt3').value;


            main1.style.display = 'none';
            main.style.display = 'flex';


            enterBtn.onclick = done;
        };
    });


    let btn1 = document.createElement('button');
    btn1.classList.add('btn12');
    btn1.innerText = 'delete';
    btn1.addEventListener('click', function () {
        blog.remove();
    });


    btns.append(btn, btn1);


    blog.appendChild(btns);


    let blog1 = document.querySelector('.blog1');
    blog1.appendChild(blog);

    blog.style.display = 'flex';
    blog.style.flexDirection = 'column';
    blog.style.height = '150px';
    blog.style.width = '300px';
    blog.style.border = '1px solid black';
    blog.style.margin = '10px';
    blog.style.padding = '5px';
}

function logOut() {
    localStorage.clear()
    window.location.href = 'signin.html'
}