document.getElementById('uName').addEventListener('keypress', function(event){
    if(event.charCode<=57){
        event.preventDefault();
        document.getElementById('warning').innerHTML = 'Only letters are allowed!'
            document.getElementById('warning').style.visibility = 'visible';
            setTimeout(()=>{
                 document.getElementById('warning').style.visibility = 'hidden';
            },1000)
    }
},false)
 document.getElementById('warning').addEventListener('click',function(event){
    event.target.style.visibility = 'hidden';
 },false)
document.getElementById('myform').addEventListener('submit',(event)=>{
   var username = document.getElementById('uName').value;
   var comments = document.getElementById('comments').value;

   if(username==''||comments==''){
     event.preventDefault();
     document.getElementById('warning').innerHTML ='Fill in all fields!'
            document.getElementById('warning').style.visibility = 'visible';
            setTimeout(()=>{
                 document.getElementById('warning').style.visibility = 'hidden';
            },1000)
   }
   
},false)