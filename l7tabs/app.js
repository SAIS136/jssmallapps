// UI

let gettablinks = document.getElementsByClassName('tablinks'),
    gettabpanels = document.getElementsByClassName('tab-panel'),
    getbtnclose = document.querySelectorAll('.btn-close');

    // console.log(gettablinks);
    // console.log(gettablinks[0]);

    // console.log(gettabpanels);

    let tabpannels = Array.from(gettabpanels);
    // console.log(tabpannels);

    function gettab(event,link){
        // console.log(event.target);
        // console.log(event.currentTarget);
        // console.log(link);


        // Remove All active

        for(let x=0 ; x < gettablinks.length ; x++){
            // console.log(x); // 0 to 3

            // gettablinks[x].classList.remove('active');

            gettablinks[x].className = gettablinks[x].className.replace(' active','');

            // hide tabpanel by btn-close

            getbtnclose[x].addEventListener('click',function(){
                this.parentElement.style.display = 'none';
            });

        }



        // Add single active
        // event.target.className = "tablinks active";
        // event.target.className += " active";
        // event.currentTarget.className += " active";
        // event.target.className = event.target.className.replace('tablinks','tablinks active');
        event.target.classList.add('active');


        // Hide All Panel
        tabpannels.forEach(function(tabpannel){
            tabpannel.style.display = 'none';
        });


        // Show single Panel
        document.getElementById(link).style.display = 'block';
    }

    document.getElementById('autoclick').click();