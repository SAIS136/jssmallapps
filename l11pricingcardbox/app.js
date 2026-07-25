// UI

const getcheckbox = document.getElementById('togglecheckbox');
const getchecklabel = document.getElementById('togglelabel');
let getbasic = document.getElementById('basic'),
    getpro = document.getElementById('pro'),
    getmst = document.getElementById('mst');


    getcheckbox.addEventListener('click',function(){
        // console.log('hi');

        if(getcheckbox.checked){
            // console.log('yes');

            [getbasic.textContent,getpro.textContent,getmst.textContent] = [120,240,360];

            // getbasic.textContent = 120;
            // getpro.textContent = 240;
            // getmst.textContent = 360;

        }else{
            // console.log('no')
            
            [getbasic.textContent,getpro.textContent,getmst.textContent] = [10,20,30];


            // getbasic.textContent = 10;
            // getpro.textContent = 20;
            // getmst.textContent = 30;
        }


    });