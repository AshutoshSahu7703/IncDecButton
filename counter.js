let inc = document.querySelector('#inc'); 
let dec = document.querySelector('#dec');
let num = document.querySelector('#num');
let count = 0;

inc.addEventListener('click', function() {
    count++;
    num.textContent = count;
})

dec.addEventListener('click', function() {
    count--;
    num.textContent = count;
})