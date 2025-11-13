function validateForm() {
    var name = document.getElementById("name").value;
    var age = document.getElementById("age").value;
    var email = document.getElementById("email").value;
    var phone = document.getElementById("phone").value;
    var product = document.getElementById("product").value;
    var cibil = document.getElementById("cibil").value;



    


    
    atpos = email.indexOf("@");
    dotpos = email.lastIndexOf(".");
    if (atpos < 1 || ((dotpos - atpos) < 2)){
        alert("Please enter correct mail Id")
    }


    if(age < 21){
        alert("Customers under 21 not eligible");
        document.getElementById("applyForm").reset();
        return false;
    }
    if(cibil < 700){
        alert("Sorry, you are not eligible for our products as you don't have a healthy CIBIL score.");
        document.getElementById("applyForm").reset();
        return false;
    }
    if (phone.length<10 || phone.length>10){
        alert("Enter valid Mobile number")
    }
    
    else{

        if(product == "Loans"){
            window.open("loanform.html");
        }
        else{
            window.open("creditcardform.html");
        }

    }

   
    
    
}

