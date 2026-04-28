// let table = prompt('Enter any number for table:');
// for(let i =1; i <= 10; i++){
//     document.writeln(table , 'x',i,"=",table*i,'<br>');
// }
// let table = document.getElementById('table').value;
// let range = document.getElementById('range').value;
let btn = document.getElementById ('generate');

btn.addEventListener('click',()=>{
    let table = document.getElementById('table').value;
    let range = document.getElementById('range').value;

    for(let i =1; i<=range; i++){
        document.writeln(table , "X", i, "=", table*i,"<br>")
    }
})


