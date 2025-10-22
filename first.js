/* First method */
// const parent = document.querySelector('#parent');
// const parent = document.querySelector('.parent');
// const parent = document.querySelector('#parent');
// const parent = document.getElementById('parent');

// parent.addEventListener('click', (e)=>{
//     // console.log(e.target);
//     const child=e.target;
//     document.body.style.backgroundColor = child.id;
// });


/*  second method  */
const parent = document.querySelector('#parent');

parent.addEventListener('click', (e)=>{
    // console.log(e.target);
    const child =e.target;
const body =document.querySelector('body');
    body.style.backgroundColor = child.id;
});



/* third method */
// const parent = document.getElementsByClassName('parent')[0];
// parent.addEventListener('click', (e)=>{
//     console.log(e.target);
// });


/* fourth method */
// const parents = document.querySelectorAll('.parent');
// parents.forEach((parent)=>{
// parent.addEventListener('click', (e)=>{
//     console.log('Clicked:', e.target);
// });
// });



// const parent = document.getElementsByTagName(); used by tag name
// const parent = document.getElementsByName();    used ny nameAttribute


//And so on method for any task to complete in a specific and curious code way!
//Code Your Prosperous career : Techpile Technology 






