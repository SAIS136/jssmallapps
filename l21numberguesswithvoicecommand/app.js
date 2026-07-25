// UI
const minnum = document.querySelector('.minnumber'),
    maxnum = document.querySelector('.maxnumber'),
    getgameform = document.getElementById('gameform'),
    getinput = document.querySelector('#guessnumber'),
    getbtn = document.querySelector('#btn'),
    message1 = document.querySelector('.message1'),
    message2 = document.querySelector('.message2');

const getmicbtn = document.getElementById('mic-btn');
const getvocctn = document.getElementById('voice-container');

const min = 10,
        max = 20,
        // winningnum = 5;
        winningnum = randomnum(min,max);

let gameleft = 3;

minnum.textContent = min;
maxnum.innerText = max;

// For Chrome Browser Support
window.SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

let getrec = new window.SpeechRecognition;

getmicbtn.addEventListener('click',function(){
    // console.log('i am working');
    // console.log(getrec);

    // start() default function from Recognition api
    getrec.start();

    getrec.addEventListener('result',(e)=>talking(e));
});



function talking(ele){
    // console.log(ele);
    // console.log(ele.results[0][0].transcript);

    const micresult = ele.results[0][0].transcript;
    // console.log(micresult);

    micmessage(micresult);
    getnumber(micresult);
}

function micmessage(msg){
    getvocctn.innerHTML = `<span>Did you say !!! ${msg}</span>`;
  }

  function getnumber(msg){
    const getnum = +msg;
    // console.log(getnum);
    // console.log(typeof getnum);

    if(Number.isNaN(getnum)){
        getvocctn.innerHTML = `<div>This is not a valid number.</div>`;
        return false;
    }

    getinput.value = getnum;

    // stop() default function from Recognition api
    getrec.stop();

  }

getbtn.addEventListener('click',function(e){

    // console.log('i am working');
    // console.log(getinput.value);
    // console.log(typeof getinput.value); // string

    // let guess = Number(getinput.value);
    // let guess = +getinput.value;
    let guess = parseInt(getinput.value);

    // console.log(guess);
    // console.log(typeof guess); // number

    if(guess < min || guess > max || isNaN(guess)){
        // console.log(`Please enter a number between ${min} to ${max}`);
        // message2.textContent = `Please enter a number between ${min} to ${max}`
        setmessage2(`Please enter a number between ${min} to ${max}`,"red")
    };

    if(guess === winningnum){
        // Gameover WON
        // console.log('You Won');

        // disable getinput
            // getinput.disabled = true;

        // getinput border color to green
            // getinput.style.borderColor = 'green';

        // message1 alert
            // gameover , green color
            // message1.textContent = `${winningnum} is correct!. You Won.`;
            // message1.style.color = 'green';
            // setmessage1(`${winningnum} is correct!. You Won.`,"green");

        // Play again
            // getbtn.value = 'Play Again';

        gameover(true,`${winningnum} is correct!. You Won.`);

    }else{
        // gameleft--; // 2 1 0
        gameleft -= 1; // 2 1 0

        // console.log(gameleft);

        if(gameleft === 0){
            // Gameover LOSE

            // disable getinput
            // getinput.disabled = true;

            // getinput border color to red
            // getinput.style.borderColor = 'red';

            // message1 alert
                // gameover , red color
            // message1.textContent = `Game Over, You Lost, The correct number is ${winningnum}.`;
            // message1.style.color = 'red';

            // setmessage1(`Game Over, You Lost, The correct number is ${winningnum}.`,"red")

            // Play again
            // getbtn.value = 'Play Again';

        gameover(false,`Game Over, You Lost, The correct number is ${winningnum}.`);


        }else{
            // Continue GAME

            // getinput border color to red
            getinput.style.borderColor = 'red';

            // message1 alert
                // incorrect , left
            // message1.textContent = `${guess} is incorrect !! , ${gameleft} guess left.`;
            // message1.style.color = 'blue';
            setmessage1(`${guess} is incorrect !! , ${gameleft} guess left.`,"blue")

            // clear getinput old value
            getinput.value = '';

            // getinput auto focus
            getinput.focus();
        }

    };

    e.preventDefault();
});



function setmessage1(msg,color){
    message1.textContent = msg;
    message1.style.color = color;
}

function setmessage2(msg,color){
    message2.textContent = msg;
    message2.style.color = color;

    setTimeout(function(){
        message2.textContent = '';
    },2000);
}


function gameover(won,msg){

    // let color = won === true ? 'green' : 'red';

    let color;
    won === true ? color='green' : color='red';


    // disable getinput
    getinput.disabled = true;

    // getinput border color to green
    getinput.style.borderColor = color;

    // message1 alert
    // gameover , green color
    setmessage1(msg,color);

    // Play again
    getbtn.value = 'Play Again';

        // add class
        // getbtn.className='btn reload';
        // getbtn.className += ' reload';

        getbtn.classList.add('reload');

}


getgameform.addEventListener('mousedown',function(e){

    if(e.target.classList.contains('reload')){
        window.location.reload(); // reload page
        // console.log('hi');
    }
})

function randomnum(min,max){

    let getrdm = Math.round(Math.random()*(max-min)+1);
    return getrdm;

}

// console.log(randomnum(1,10));

// console.log(winningnum);