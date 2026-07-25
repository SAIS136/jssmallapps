// UI

const languages = ['Nodejs','Reactjs','Vuejs','Laravel'];
const colors = ['red','skyblue','violet','yellow'];
const gettxtani = document.querySelector('.txtani');
const gettextlights = document.querySelectorAll('.text-light');

// console.log(languages);
// console.log(languages[0]); // give index take value

// console.log(languages.indexOf('Reactjs')); // give value take index 1
// console.log(languages.indexOf('laravel')); // give value take index -1
// console.log(languages.indexOf('Laravel')); // give value take index 3

// console.log(colors[languages.indexOf('Reactjs')]); // skyblue
// console.log(colors[languages.indexOf('Vuejs')]); // violet


// return 0 to 3

function* generator(){
    var idx = 0;

    while(true){
        yield idx++;

        if(idx > 3){
            idx = 0;
        }
    }
  }

const genfun = generator();
// console.log(genfun.next()); // {value: 0, done: false}
// console.log(genfun.next().value) // 0       0
// console.log(genfun.next().value) // 1       1
// console.log(genfun.next().value) // 2       2
// console.log(genfun.next().value) // 3       3
// console.log(genfun.next().value) // 4       0
// console.log(genfun.next().value) // 5       1

// console.log(languages[genfun.next().value]); // Nodejs
// console.log(languages[genfun.next().value]); // Reactjs
// console.log(languages[genfun.next().value]); // Vuejs
// console.log(languages[genfun.next().value]); // Laravel
// console.log(languages[genfun.next().value]); // Nodejs
// console.log(languages[genfun.next().value]); // Reactjs


function showwords(word){
    // console.log(word); // Nodejs
    // console.log(word[0]); // N

    let x = 0;

    gettxtani.innerHTML = '';
    gettxtani.classList.add(colors[languages.indexOf(word)]);

    // gettxtani.innerHTML = word;
    // gettxtani.innerHTML = word[0];  //N
    // gettxtani.innerHTML += word[1]; //No
    // gettxtani.innerHTML += word[2]; //Nod

    let showinterval = setInterval(function () {

        if(x >= word.length){
            clearInterval(showinterval);
            deletewords();
        }else{
            gettxtani.innerHTML += word[x];
            x++;
        }

      },400);

}


function deletewords(){

    let getword = gettxtani.innerHTML;
    // console.log(getword); // Nodejs

    let getlastidx = getword.length-1; // 6-1
    // console.log(getlastidx); // 5

    let delinterval = setInterval(function () {

        if(getlastidx >= 0){
            gettxtani.innerHTML = gettxtani.innerHTML.substring(0,gettxtani.innerHTML.length-1);
            getlastidx--;
        }else{
            // remove old color
            gettxtani.classList.remove(colors[languages.indexOf(getword)]);

            // get new language
            showwords(languages[genfun.next().value]);
           clearInterval(delinterval)
        }

      },100);
}

showwords(languages[genfun.next().value]); // Nodejs


// console.log(gettextlights); // NodeList(2) [h2.text-light, p.text-light]
gettextlights.forEach(function(gettextlight){
    // console.log(gettextlight);

    let arrtexts = gettextlight.textContent.split('');
    // console.log(arrtexts);

    gettextlight.textContent = '';

    arrtexts.forEach(function(arrtext,idx){
        // console.log(arrtext);
        console.log(idx);

        let newem = document.createElement('em');
        // console.log(newem);

        newem.textContent = arrtext;
        // console.log(newem);
        newem.style.animationDelay = `${idx * .5}s`

        gettextlight.append(newem);
    })
})
