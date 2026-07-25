// UI

const getcurmonth = document.getElementById('curmonth');
const getcuryear = document.getElementById('curyear');
const getuimonths = document.getElementById('months');
const getuiyears = document.getElementById('years');
const getcaldays = document.getElementById('caldays');
const getmonthbtn = document.querySelector('.month-btn');
const getyearbtn = document.querySelector('.year-btn');

const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

let startyear = 2020;
let endyear = 2030;


let month,year;

window.addEventListener('load',function(){
        // console.log('hay i am working');

        let getday = new Date();
        month = getday.getMonth();
        year = getday.getFullYear();

        // console.log(getday); // Wed Jul 01 2026 11:29:58 GMT+0630 (Myanmar Time)
        // console.log(month); // 6
        // console.log(year); // 2026

        getcurmonth.textContent = months[month];
        getcuryear.textContent = year;

        initmonths();
        inityears();
        initdays();

});

function initmonths(){
        // console.log('i am month');

        getuimonths.innerHTML = '';

        // <div class="dropdown-item">Jan</div>

        for(let x = 0; x < months.length; x++){
                // console.log(x); // 0 to 11

                const newdiv = document.createElement('div');
                newdiv.textContent = months[x];
                newdiv.classList.add('dropdown-item');

                // newdiv.addEventListener('click',function(){

                        // Method 1
                        // console.log(x); // current month idx
                        // month = x;
                        // getcurmonth.textContent = months[x];
                        // initdays();

                        // method 2
                        // console.log(this);
                        // console.log(this.textContent);
                        // month = months.indexOf(this.textContent);
                        // console.log(month);
                        // getcurmonth.textContent = months[month];
                        // initdays();
                // });

                // method 3
                newdiv.onclick = updatedays(x);

                // console.log(newdiv);
                getuimonths.appendChild(newdiv);
        }

}

function updatedays(idx){
        // console.log(idx); // 0 to 11

        let selectmonth = idx;
        // console.log(selectmonth) // 0 to 11

        return function(){
                month = selectmonth;
                // console.log(month);
                getcurmonth.textContent = months[month];
                initdays();
        }
}

function inityears(){
        // console.log('i am year');

        getuiyears.innerHTML = '';

        // <div class="dropdown-item">2000</div>

        for(let x = startyear; x <= endyear; x++){
                // console.log(x); // 2020 to 2030

                const newdiv = document.createElement('div');
                newdiv.textContent = x;
                newdiv.classList.add('dropdown-item');

                // newdiv.addEventListener('click',function(){
                        // Method 1
                        // console.log(x); // 2022 ... 2030
                        // year = x;
                        // getcuryear.textContent = year;
                        // initdays();

                        // method 2
                        // console.log(this);
                        // console.log(this.textContent);
                        // year = this.textContent;
                        // getcuryear.textContent = year;
                        // initdays();
                // });

                // method 4
                // newdiv.onclick = () =>{
                        // console.log(x);
                //         year = x;
                //         getcuryear.textContent = year;
                //         initdays();
                // }

                // method 5
                // self invoking function
                newdiv.onclick = (function(){
                        // console.log(x);

                        let selectyear = x;
                        // console.log(selectyear);

                        return function(){
                                year = selectyear;
                                // console.log(year);
                                getcuryear.textContent = year;
                                initdays();
                        }
                })();



                // console.log(newdiv);
                getuiyears.appendChild(newdiv);

        }
}

function initdays(){
        // console.log('i am day');

        getcaldays.innerHTML = '';

        let tmpdays = new Date(year,month,0);
        // console.log(tmpdays); // Tue Jun 30 2026 00:00:00 GMT+0630 (Myanmar Time)
        let getalldays = alldays(year,month);
        //     console.log(getalldays); // 31
        let getprevendday = tmpdays.getDay();
        //     console.log(getprevendday); // 2

        // <label class="day dayname">Sun</label>

            for(let x = 0; x <= getprevendday; x++){
                // console.log(x);

                let newlabel = document.createElement('label');
                newlabel.className = 'day blank';
                // console.log(newlabel);

                getcaldays.appendChild(newlabel);
            }

            for(let y = 0; y < getalldays; y++){
                // console.log(y);

                let eachday = y+1;

                // <label class="day dayname">Sun</label>
                let newlabel = document.createElement('label');
                newlabel.textContent = eachday;
                 newlabel.classList.add('day');
                 // console.log(newlabel);

                getcaldays.appendChild(newlabel);
            }


}

function alldays(year,month){
        // console.log(year,month); // 2026 6

        let curalldays = new Date(year,month+1,0);
        // console.log(curalldays); // Fri Jul 31 2026 00:00:00 GMT+0630 (Myanmar Time)
        curalldays = curalldays.getDate();
        // console.log(curalldays); // 31

        return curalldays;

}

// getmonthbtn.addEventListener('click',function(){

//         if(this.lastElementChild.classList.contains('show')){
//                 this.lastElementChild.classList.remove('show');
//         }else{
//                 this.lastElementChild.classList.add('show');
//         }

// });

getyearbtn.addEventListener('click',function(){

        if(this.lastElementChild.classList.contains('show')){
                this.lastElementChild.classList.remove('show');
        }else{
                this.lastElementChild.classList.add('show');
        }

});

// console.log(new Date()); // Tue Jun 30 2026 23:35:48 GMT+0630 (Myanmar Time)
                     // year month day
// console.log(new Date(2023,1,10)); // Fri Feb 10 2023 00:00:00 GMT+0630 (Myanmar Time)
// console.log(new Date(2023,0,0)); // Sat Dec 31 2022 00:00:00 GMT+0630 (Myanmar Time)
// console.log(new Date(2023,5,0)); // Wed May 31 2023 00:00:00 GMT+0630 (Myanmar Time)
// console.log(new Date(2023,1,30)); // Thu Mar 02 2023 00:00:00 GMT+0630 (Myanmar Time)








