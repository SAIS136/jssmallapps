// UI

const getbox = document.querySelector('.box');
const getbtns = document.querySelector('.btns');
const getboxtitle = document.getElementById('boxtitle');

getbox.addEventListener('click',function(e){
    // console.log('hi');

    getbtns.classList.add('show');
    // getbtns.classList.toggle('show');

    smallmenu(e.target);
});

getbox.addEventListener('dblclick',function(){

    getbtns.classList.remove('show');

});

function smallmenu(iconbox){
    // console.log(iconbox);

    if(iconbox.classList.contains('btn-icon')){
        // console.log('yes');

        const geturl = iconbox.getAttribute("data-link");
        // console.log(geturl);

        window.location.href = geturl;

    }else if(iconbox.classList.contains('icn')){
        const geturl = iconbox.parentElement.getAttribute("data-link");

        window.location.href = geturl;

    }else{
        console.log('no');
    }
}

dragme(getbox);

function dragme(box){
    // console.log(box);
    console.log('i am main dragme function')

    let getcx,getcy,setcx,setcy;

    if(getboxtitle){
        getboxtitle.onmousedown = mousedown;
    }

    function mousedown(e){
        console.log('i am main mousedown function')
        // console.log(e.target);

        getcx = e.clientX;
        getcy = e.clientY;
        console.log('Step 1 = ',getcx,getcy);

        document.onmousemove = dragnow;
        document.onmouseup = stopdrag;

        getbtns.classList.remove('show');

    }

    function dragnow(e){
        console.log('i am main dragnow function')

        setcx = getcx - e.clientX;
        setcy = getcy - e.clientY;

        console.log('step 2 =',setcx,setcy);

        getcx = e.clientX;
        getcy = e.clientY;

        const btnleft = box.offsetLeft;
        const btntop = box.offsetTop;

        // console.log(btnleft,btntop);
        // console.log(btnleft-setcx,btntop-setcy);

        box.style.left = (btnleft-setcx) + 'px';
        box.style.top = (btntop-setcy) + 'px';

    }

    function stopdrag(){
        console.log('i am main stopdrag function')
        document.onmousemove = null;
        document.onmouseup = null;

    }
}