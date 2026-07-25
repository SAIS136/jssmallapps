// UI

const database = [
    {
        question:'Choose Traffic Light ?',
        a:'./img/traffic.jpg',
        b:'./img/mountain.jpg',
        c:'./img/ambulance.jpg',
        d:'./img/airport.jpg',
        correctanswer:'a'
    },
    {
        question:'Choose Mountain ?',
        a:'./img/ambulance.jpg',
        b:'./img/mountain.jpg',
        c:'./img/traffic.jpg',
        d:'./img/airport.jpg',
        correctanswer:'b'
    },
    {
        question:'Choose Ambulance Truck ?',
        a:'./img/ambulance.jpg',
        b:'./img/airport.jpg',
        c:'./img/mountain.jpg',
        d:'./img/traffic.jpg',
        correctanswer:'a'
    },
    {
        question:'Choose Airport ?',
        a:'./img/traffic.jpg',
        b:'./img/mountain.jpg',
        c:'./img/ambulance.jpg',
        d:'./img/airport.jpg',
        correctanswer:'d'
    },
];

// console.log(database);
// console.log(database[0].b);

const getcontainer = document.querySelector('.container');
const getquestion = document.querySelector('.question');
const getinputs = document.querySelectorAll('.answer'); // Nodelist

// console.log(getinputs);

const geta_img = document.getElementById('a_img'),
    getb_img = document.getElementById('b_img'),
    getc_img = document.getElementById('c_img'),getd_img = document.getElementById('d_img');

const getbtn = document.querySelector('.btn');

let curridx = 0;
let score = 0;

function startquestion(){
    const currqes = database[curridx];

    getquestion.textContent = currqes.question;
    geta_img.src = currqes.a;
    getb_img.src = currqes.b;
    getc_img.src = currqes.c;
    getd_img.src = currqes.d;
}
startquestion();

function getsingleinput(){
    let answer;

    getinputs.forEach(function(getinput){
        // console.log(getinput);

        if(getinput.checked){
            // console.log(getinput.id);
            answer = getinput.id;
        }

    });

    return answer;
}

getbtn.addEventListener('click',function(){
    // console.log('i am working');

    const getanswer = getsingleinput();
    // console.log(getanswer);

    if(getanswer){
        // question 0
        // curridx 0

        if(getanswer === database[curridx].correctanswer){
            score++;
        }

        curridx++;
        // console.log(curridx);

        // 0 1 2 3  <  4
        if(curridx < database.length){
            startquestion();
            removeselected();
        }else{
            // console.log(score);

            getcontainer.innerHTML= `
            <h3>Total Score : ${score*25}</h3>
            <h4>You answered correctly at ${score}/${database.length} question.</h4>
            <!-- <button type="button" class="btn" ondblclick="window.location.reload();">Double Click to reload</button> -->
            <button type="button" class="btn" onclick="doubleclick();">Double Click to reload</button>`
        }
    }else{
        window.alert('Choose One Answer');
    }
});

function removeselected(){
    getinputs.forEach(function(getinput){
        return getinput.checked = false;
    });
}

let clicktimes = 0

function doubleclick(){

    // console.log(clicktimes);

    if(clicktimes === 0){

        clicktimes = Date.now();
        console.log(clicktimes);
    }else{
        if((Date.now() - clicktimes) < 1000){
            window.location.reload();
            clicktimes = 0;
        }else{

        clicktimes = Date.now();
        }
    }


}