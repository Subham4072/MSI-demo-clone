function locoscroll(){
  gsap.registerPlugin(ScrollTrigger);

// Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

const locoScroll = new LocomotiveScroll({
  el: document.querySelector(".main"),
  smooth: true,
  lerp:0.0219,
  multiplier:0.9,
  getDirection: true,
  getSpeed: true,
  resetNativeScroll: true,
  smartphone: {
    smooth: true
  },
  tablet: {
    smooth: true
  }
});
// each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
locoScroll.on("scroll", ScrollTrigger.update);

// tell ScrollTrigger to use these proxy methods for the ".main" element since Locomotive Scroll is hijacking things
ScrollTrigger.scrollerProxy(".main", {
  scrollTop(value) {
    return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
  }, // we don't have to define a scrollLeft because we're only scrolling vertically.
  getBoundingClientRect() {
    return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
  },
  // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
  pinType: document.querySelector(".main").style.transform ? "transform" : "fixed"
});
// each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll. 
ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

// after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
ScrollTrigger.refresh();
}
locoscroll();
function cursor_effect(){
    let page1_content=document.querySelector(".page1-content");
let cursor=document.querySelector(".cursor");

page1_content.addEventListener("mousemove",function(val){
    gsap.to(".cursor",{
        x:val.x,
        y:val.y
    })
})
page1_content.addEventListener("mouseenter",function(val){
    gsap.to(".cursor",{
        scale:1,
        opacity:1

    })
})
page1_content.addEventListener("mouseleave",function(val){
    gsap.to(".cursor",{
        scale:0,
        opacity:0

    })
})

}

cursor_effect();
function page2_animation(){
  gsap.from(".page2 .part2 h1",{
    y:120,
    stagger:0.2,
    duration:1,
    opacity:-1,
    scrollTrigger:{
        trigger:".page2",
        scroller:".main",
        start:"top 70%",
        end:"top 75%",
        // markers:true,
        scrub:2
    }
    
})
}
let tl=gsap.timeline();
page2_animation();

tl.from(".loader h3",{
  x:80,
  stagger:0.5,
  duration:2,
  opacity:0

});
tl.to(".loader h3",{
  x:-80,
  stagger:0.5,
  duration:1,
  opacity:-1
  
});
tl.to(".loader",{
  y:1000,
  duration:1.4,
   onComplete: () => {
    document.querySelector(".loader").style.display = "none";
  }

})
tl.from(".ele span",{
    y:200,
    stagger:0.1,
    opacity:0,
    duration:1
})
  // var swiper = new Swiper(".mySwiper", {
  //     slidesPerView: 3,
  //     spaceBetween: 30,
  //     freeMode: true,
  //     pagination: {
  //       el: ".swiper-pagination",
  //       clickable: true,
  //     },
  //      slidesPerView: 1,
  //     spaceBetween: 30,
  //     loop: true,
  //     pagination: {
  //       el: ".swiper-pagination",
  //       clickable: true,
  //     },
  //     navigation: {
  //       nextEl: ".swiper-button-next",
  //       prevEl: ".swiper-button-prev",
  //     },
  //     spaceBetween: 30,
  //     centeredSlides: true,
  //     autoplay: {
  //       delay: 2500,
  //       disableOnInteraction: false,
  //     },
  //     pagination: {
  //       el: ".swiper-pagination",
  //       clickable: true,
  //     },
  //     navigation: {
  //       nextEl: ".swiper-button-next",
  //       prevEl: ".swiper-button-prev",
  //     },
    
  //   });
 
  function slider(){
    const swiper = new Swiper('.swiper', {
  slidesPerView: 4,
  spaceBetween: 20,
  grabCursor:false,
  loop: true,

  speed: 3000,   // higher = smoother & slower
  freeMode:false,
  freeModeMomentum:false,

  autoplay: {
    delay: 0,          // 🚨 key for continuous motion
    disableOnInteraction: false,
  },

  
});
  }
  slider();
     