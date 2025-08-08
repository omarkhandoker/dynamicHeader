window.onscroll = function(){
ChangScroll();
}

function ChangScroll(){
  let nameOne = document.getElementById("navDiv");
  if(document.body.scrollTop > 30 || document.documentElement.scrollTop > 30){
    nameOne.style.width = "60%";
    nameOne.style.marginTop = "20px";
    nameOne.style.borderRadius = "50px";
  }else{
     nameOne.style.width = "100%";
    //  nameOne.style.position = "fixed";
    nameOne.style.marginTop = "0";
    nameOne.style.borderRadius = "0";
  }
}
 let twoOne = document.getElementById("logo");

 window.addEventListener('scroll', e => {
  twoOne.classList[window.scrollY > 50 ? 'add' : 'remove']('active')
 })