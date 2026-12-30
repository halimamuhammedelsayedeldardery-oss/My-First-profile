
let form = document.getElementById("myform");
form.addEventListener("submit" , function (event){

  event.preventDefault();

  let nameInput = document.getElementById("text");
  let name = nameInput.value;
  let ageInput = document.getElementById("age");
  let age = ageInput.value;

  if ( name =="" || age == ""){
    
    let username = prompt("Enter your name , Sir ");
    let userage = prompt("Enter your age , Sir ");

    ageInput.value = userage;
    nameInput.value = username;
    alert(" Hello " + username +" your age is " +  userage );
  }
  else {
    alert(" Hello " + name +" your age is " +  age );
  }
});
function togglelight(){
  document.body.style.backgroundImage  = "" ;
  document.body.classList.toggle("light");
}

//لو عايزها تشتغل بجد اعمل متغير برا 
const images = [ "img/äöp (3).webp" , "img/äöp (5).webp"  ]
  
let i = 0;

function NextBg () {
  
  document.body.classList.remove("light");

  
  
  // العداد هنا صفر يعني بيظهر صوره ولحده بس i = (i + 1) % images.length; 
  //السطر ده مهم عشان تعرف تتنقل بين 
  //الصور و ده اللي نسيته 


  i = (i + 1 ) % images.length;
  //ده اللي بيشتغل و يبدل بيت صور كتير 
  
  document.body.style.backgroundImage = `url("${images[i]}")`
}