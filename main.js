window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    navbar.classList.toggle(
            "scrolled",
            window.scrollY > 40

            );

});
window.addEventListener("scroll",()=>{

    const navbar=document.querySelector(".navbar");

    if(window.scrollY>50){

        navbar.classList.add("scrolled");

    }else{

        navbar.classList.remove("scrolled");

    }

});

AOS.init({

    duration:900,

    once:true,

    easing:"ease-in-out",

    offset:120

});