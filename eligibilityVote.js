const check = (event) => {
    event.preventDefault()//avoid reload
    console.log(age.value);
if(age.value){
 if (age.value >= 18) {

    result.innerHTML='eligibe to vote'
    result.style.color='green'
    }
    else if (age.value < 18) {
          result.innerHTML='not eligibe to vote'
    result.style.color='red'
    }
     else {
        result.innerHTML='invalid input'
           result.style.color='orange'
    }

      }

   
    else{
       result.innerHTML='please enter a data'
           result.style.color='blue'
  
}
}
