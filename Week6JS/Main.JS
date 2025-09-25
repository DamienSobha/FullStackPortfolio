
function Calculate(){
        let number1 = parseFloat(document.getElementById('txtNo1').value);
        let number2 = parseFloat(document.getElementById('txtNo2').value);
        let operator = document.getElementById('Sym').value;
        var result = document.getElementById('Result').value;
        
        if (operator === 'Addition'){
            document.getElementById('Result').value = number1 + number2
            console.log(result);
            
        }
        else if (operator === 'Substraction'){
            document.getElementById('Result').value = number1 - number2
            console.log(result);
          
        }
        else if (operator === 'Multiplication'){
            document.getElementById('Result').value = number1 * number2
            console.log(result);
        }
        else if (operator === 'Division'){
            document.getElementById('Result').value = number1 / number2
            console.log(result);
        }     
}

function FlipCoin(){
    var image = new Array("Resources/heads.jpg","Resources/tails.jpg");
    var show_random_image =Math.floor(Math.random()*image.length);
    document.getElementById("coin_flip").src=image[show_random_image];
}



function openPopup(){
    let Name = document.getElementById('Name').value;
    let Surname = document.getElementById('Surname').value;
    let Email = document.getElementById('Email').value;
    let Age = parseFloat(document.getElementById('Age').value);
    let Gender = document.getElementById('Gend').value;

    console.log(Name);
    console.log(Surname);
    console.log(Email);
    console.log(Age);
    console.log(Gender);
    
    let popup = document.getElementById("popup");
    popup.classList.add("open_popup");
    
}

function closePopUp(){
    let popup = document.getElementById("popup");
    popup.classList.remove("open_popup");
}
