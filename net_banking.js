function validateNetform(){

    var email = document.getElementById("email").value;
    var mobile = document.getElementById("mobileNo").value;
    var accnum =  document.getElementById("accountNo").value;


    atpos = email.indexOf("@");
    dotpos = email.lastIndexOf(".");
    if (atpos < 1 || ((dotpos - atpos) < 2)){
        alert("Please enter correct mail Id");
    }

    else if (mobile.length<10 || mobile.length>10){
        alert("Enter valid Mobile number");
    }
     else{
        
    
        alert("You have successfully applied for Net Banking services.");
        return false;
     }
     





}
function logout() {
    window.location.href = "home.html"; 
  }

