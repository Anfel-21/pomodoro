document.addEventListener("DOMContentLoaded", () => {

    let time = document.getElementById("time")
    let start = document.getElementById("start")
    let stop = document.getElementById("stop")
    let cont = document.getElementById("continue")
    let reset = document.getElementById("reset")

    let min = 24
    let sec = 59
    let intervalMin = 0
    let intervalSec = 0

    start.addEventListener("click", strt)

    function strt(){
        clr()
        counter()
        intervalMin = setInterval(function(){
            if(min == 0){
                clr()
                pause()       
            }else{
               min--
               counter() 
            }         
        },60000)
    }
    
    
    function counter(){
        sec = 59
        clearInterval(intervalSec);
        intervalSec =   setInterval(function(){
            display() 
            if(sec == 0){
                clearInterval(intervalSec)
            }
            sec--
        },1000)
    }

    function display(){
           if( sec > 9 ){
                time.innerHTML = `<h1>${min} : ${sec}</h1>`
            }
            else{
                time.innerHTML = `<h1>${min} : 0${sec}</h1>`                
            }
    }

    function clr(){
         clearInterval(intervalMin)
         clearInterval(intervalSec)
    }


    function pause(){
        min = 4
        time.innerHTML = `<h1>5 : 00</h1>`
        counter()
        intervalMin = setInterval(function () {
            if (min == 0) {
                clr()
            } else {
                min--
                counter()
            }
        }, 60000)
    }

    
    stop.addEventListener("click", ()=>{
        clr()
        stop.style.display = "none"
        cont.style.display = "flex"
    })


    cont.addEventListener("click", continuance)
    function continuance(){
        cont.style.display = "none"
        stop.style.display = "flex"
        
        clearInterval(intervalSec)
        intervalSec = setInterval(function(){
            display()
            if(sec == 0){
                if(min == 0){
                    clr()
                    pause() 
                } else {
                    min--
                    sec = 59
                }
            } else {
              sec--
            }
        }, 1000)
    }

 
    reset.addEventListener("click", rstart)    
    function rstart(){
        clr()
        time.innerHTML = `<h1>25 : 00</h1>`
        strt()
    }
})