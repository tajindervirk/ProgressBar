let grow = 0
let btn = document.querySelector('button')
let Dpercent = document.querySelector('.Dpercent')
let inner = document.querySelector('.inner')

btn.addEventListener('click',function(){
    btn.style.pointerEvents = 'none'
    
    let num = 50 + Math.floor(Math.random()*50)
    
    console.log('Your file will be downloaded in',num/10,'seconds');

    let int = setInterval(() => {
        grow++;
        
        Dpercent.innerHTML = grow+'%'
        inner.style.width = grow+'%'
        inner.style.height = grow+'%'
    },num);

    setTimeout(() => {
        clearInterval(int)
        btn.innerHTML = 'Downloaded'
        btn.style.opacity = 0.5
    }, num*100);

});

