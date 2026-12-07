$(document).ready(function(){
    let index = 0;
    let slides = $(".slide");
    setInterval(function(){
        slides.eq(index).hide();
        index++;
        if (index >= slides.length){
index= 0;
        }
        slides.eq(index).show();
    },3000);
})