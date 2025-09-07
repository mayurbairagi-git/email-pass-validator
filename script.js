let form = document.querySelector("form");
let emailinput = document.querySelector("#email")
let passwordinput = document.querySelector("#password")

form.addEventListener("submit", function(val){
    val.preventDefault() ;

    document.querySelector(".emailerror").style.display = ""
    document.querySelector(".passworderror").style.display = ""

    const emailregex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,10}$/
    const passwordregex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

    let emailans = emailregex.test(emailinput.value);
    let passwordans = passwordregex.test(passwordinput.value);

    let isvalid = true; 

    if (!emailans){
        document.querySelector(".emailerror").style.display = "initial"
        isvalid = false
    }

    if (!passwordans){
        document.querySelector(".passworderror").style.display = "initial"
        isvalid = false
    }

    if (isvalid){
        document.querySelector(".lstmsg").style.display = "initial"
    }
})