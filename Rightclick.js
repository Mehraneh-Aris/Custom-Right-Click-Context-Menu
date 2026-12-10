const contextmenu = document.querySelector('.container');
const submenu = document.querySelector('.share-menu');

document.addEventListener('contextmenu', (e) => {
    e.preventDefault()
    let x = e.clientX;
    let y = e.clientY;
    
    let winwidth = window.innerWidth;
    let winheight = window.innerHeight;
    
    let cmwidth = contextmenu.offsetWidth;
    let cmheight = contextmenu.offsetHeight;
    
    x = x > winwidth - cmwidth ? winwidth - cmwidth : x;
    y = y > winheight - cmheight ? winheight - cmheight : y;
    
    contextmenu.style.left = `${x}px`
    contextmenu.style.top = `${y}px`
    
    if(x>(winwidth - cmwidth - submenu.offsetWidth)){
        submenu.style.left = '-170px'
    }else {
       submenu.style.left = '200px' 
    }

    contextmenu.style.visibility = 'visible'
})

document.addEventListener('click', () => {
    contextmenu.style.visibility = 'hidden'
})
