const choco = document.querySelector('.choclate');
const mochi = document.querySelector('.mochi');
const plates = document.querySelectorAll('.plate-s');
const smochi = document.querySelector ('.smochi')

let startX = 0;
let startY = 0;

choco.onmousedown = function(event) {
    event.preventDefault();
    holdingChoco = true;
    holdingsmochi=false;
    holdingmochi = false;
    startX = event.clientX;
    startY = event.clientY;
};

smochi.onmousedown = function(event) {
    event.preventDefault();
    holdingsmochi = true;
    holdingmochi=false;
    holdingChoco=false;
    startX = event.clientX;
    startY = event.clientY;
};

mochi.onmousedown = function(event) {
    event.preventDefault();
    holdingMochi = true;
    holdingsmochi=false;
    holdingChoco=false;
    startX = event.clientX;
    startY = event.clientY;
};

window.onmousemove = function(event) {
    if (holdingChoco == true) {
        let x = event.clientX - startX;
        let y = event.clientY - startY;
        choco.style.transform = "translate(" + x + "px, " + y + "px)";
    }

    if (holdingsmochi == true) {
        let x = event.clientX - startX;
        let y = event.clientY - startY;
        smochi.style.transform = "translate(" + x + "px, " + y + "px)";
    }

    if (holdingMochi == true) {
        let x = event.clientX - startX;
        let y = event.clientY - startY;
        mochi.style.transform = "translate(" + x + "px, " + y + "px)";
    }
};

window.onmouseup = function(event) {
    if (holdingChoco == true) {
        holdingChoco = false;
        let mochiarea = mochi.getBoundingClientRect();

        if (
            event.clientX >= mochiarea.left &&
            event.clientX <= mochiarea.right &&
            event.clientY >= mochiarea.top &&
            event.clientY <= mochiarea.bottom
        ) {
            mochi.src = "assets/chochi.png";
            currentflavour = "choco";
        }

        choco.style.transform = "";
    }

    if (holdingsmochi == true) {
        holdingsmochi = false;
        let mochiarea = mochi.getBoundingClientRect();

        if (
            event.clientX >= mochiarea.left &&
            event.clientX <= mochiarea.right &&
            event.clientY >= mochiarea.top &&
            event.clientY <= mochiarea.bottom
        ) {
            mochi.src = "assets/strawchi.png";
            currentflavour = "smochi";
        }

        smochi.style.transform = "";
    }

    if (holdingMochi == true) {
        holdingMochi = false;

        if (currentflavour !== "") {
            plates.forEach(function(plate) {
                let plateimg = plate.querySelector('.plate');
                let platearea = plateimg.getBoundingClientRect();

                if (
                    event.clientX >= platearea.left &&
                    event.clientX <= platearea.right &&
                    event.clientY >= platearea.top &&
                    event.clientY <= platearea.bottom
                ) {
                    if (currentflavour == "choco") {
                        plate.querySelector('.mochiplate').style.display = "block";
                    } else if (currentflavour == "smochi") {
                        plate.querySelector('.strawchiplate').style.display = "block";
                    }

                    mochi.src = "assets/mochi.png";
                    currentflavour = "";
                }
            });
        }

        mochi.style.transform = "";
    }
};


const drink = document.querySelector('.drinkchi');
  let holdingdrink =false;
  let drinkStartX= 0;
  let drinkStartY=0;

  drink.onmousedown=function(event){
    event.preventDefault();
    holdingdrink=true;
    drinkStartX= event.clientX;
    drinkStartY=event.clientY;

  };
  
  window.addEventListener('mousemove', function(event){
    if(holdingdrink){
        let x= event.clientX -drinkStartX;
        let y = event.clientY -drinkStartY;
        drink.style.transform="translate("+ x +"px,"+y+"px)";

    }
  });

  window.addEventListener('mouseup',function(event){
    if (holdingdrink){
        holdingdrink = false;

        plates.forEach(function(plate){
            let plateimg = plate.querySelector('.plate');
            let platearea = plateimg.getBoundingClientRect();

            if(
                event.clientX >= platearea.left&&
                event.clientX <= platearea.right &&
                event.clientY >= platearea.top &&
                event.clientY <= platearea.bottom
            ) {
                plate.querySelector('.drinkplate').style.display = "block";
            
            }
        });
        drink.style.transform="";
    }
  })

const introOverlay = document.querySelector('#intro-overlay');
const x=document.querySelector('#players-name');
const opencafebtn=document.querySelector('#open-cafe-button')
const boardtext=document.querySelector('.cafe-signboard')

function opencafe(){
    let playername =x.value.trim();
    if (playername==""){
        playername="cozy";
    }

    if (boardtext){
      const sign=document.createElement('div');
      sign.className='sign-name';
      sign.textContent= playername + "'s";
      boardtext.prepend(sign);
    }

    introOverlay.style.display ='none'
    startgame();
}

opencafebtn.addEventListener('click',opencafe);


const coinDisplay = document.querySelector ('#coin-count');
  let coins= 0 ;



function startgame(){
const customer = document.querySelector('#customer');
const customersprite = document.querySelector('#customer-s');
const orderbubble = document.querySelector('#f-bubble');

let holdingChoco = false;
let holdingsmochi = false;
let holdingMochi = false;
let currentflavour = "";

let isseated = false;
let wantedflavour = "choco";

customer.style.display="block";
customer.classList.add('walking-in');

setTimeout(function() {
    customer.classList.remove('walking-in');
    customer.classList.add('seated');
    isseated = true;
}, 3500);

function leaveAndGoToTV() {
    setTimeout(function() {
        orderbubble.style.display = "none";
        customer.classList.remove('seated');
        customer.classList.add('walking-out');

        setTimeout(function() {
            customer.classList.remove('walking-out');
            customer.classList.add('pichi-sits');
        }, 3000);
    }, 1500);
}

setInterval(function() {
    if (!isseated) return;

    let customerBox = customer.getBoundingClientRect();
    let custCenterX = customerBox.left + customerBox.width / 2;
    let custCenterY = customerBox.top + customerBox.height / 2;

    plates.forEach(function(plate) {
        let plateBox = plate.getBoundingClientRect();
        let plateCenterX = plateBox.left + plateBox.width / 2;
        let plateCenterY = plateBox.top + plateBox.height / 2;

        let distance = Math.hypot(custCenterX - plateCenterX, custCenterY - plateCenterY);
        let reachedCustomer = distance < 170;

        if (reachedCustomer) {
            let chocoOnplate = plate.querySelector('.mochiplate');
            let smochiOnplate = plate.querySelector('.strawchiplate');

            let chocoVisible = chocoOnplate && window.getComputedStyle(chocoOnplate).display !== "none";
            let smochiVisible = smochiOnplate && window.getComputedStyle(smochiOnplate).display !== "none";

            if (wantedflavour === "choco" && chocoVisible) {
                chocoOnplate.style.display = "none";
                orderbubble.src = "assets/heart-icon.png";
                coins = coins + 1;
                coinDisplay.innerText = coins;
                isseated = false;
                leaveAndGoToTV();
            }
            else if (wantedflavour === "smochi" && smochiVisible) {
                smochiOnplate.style.display = "none";
                orderbubble.src = "assets/heart-icon.png";
                coins = coins +1;
                coinDisplay.innerText = coins;
                isseated = false;
                leaveAndGoToTV();
            }
        }
    });
}, 200);
}
