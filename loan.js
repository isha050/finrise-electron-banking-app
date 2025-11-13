function validateLoan(){

    var pan = document.getElementById("pan").value;
    var x = document.getElementById("salary").value;
    var y = document.getElementById("amount").value;
    var employer = document.getElementById("employer").value;
    var tenure = document.getElementById("tenure").value;
    

    if (y>5*x){
        alert("The loan amount exceeds the limit")
    }

    if (tenure>96){
        alert("The tenure duration exceeds the limit")
    }
    


    

    

    
}




