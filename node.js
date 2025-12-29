const button = document.querySelectorAll(".box");
  const display = document.getElementById("display");

  const  history=[document.getElementById("1"),
  document.getElementById("2"),
    document.getElementById("3")
  ];
  button.forEach(button => {
    button.addEventListener("click",()=> {  //DOMContentLoaded
      const value = button.innerText;
      if(value === "AC"){
        display.value= "";
      }
      else if(value === "del"){
        display.value = display.value.slice(0,-1);
      }
     

      else if (value === "="){
       
        try{

           const exp = display.value

      const result= eval(exp);
       display.value = result;
      

      history[2].innerText=history[1].innerText;
      history[1].innerText=history[0].innerText;
      history[0].innerText=`${exp} = ${result}`;
      
      

    }catch{
      display.value ="error";
    }
      }
      else   if(value === "x") {
        display.value +="*";
      }
        
    else{
    
           display.value += value;
    }


    });
    
  });


 
