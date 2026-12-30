// Century GSAP layer — floodlight sway + tile cascade. No-op without GSAP or with reduced motion. Never hides content.
(function(){
  "use strict";
  if(!window.gsap || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var gsap = window.gsap;
  if(window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
  // Floodlight beams sway like a stadium at night
  gsap.to(".beam-l",{rotation:19,duration:5,yoyo:true,repeat:-1,ease:"sine.inOut"});
  gsap.to(".beam-r",{rotation:-19,duration:6,yoyo:true,repeat:-1,ease:"sine.inOut"});
  // The big 100 lands with a scoreboard thump
  gsap.from(".big100",{scale:.82,duration:1.1,ease:"elastic.out(1,.55)",clearProps:"scale"});
  gsap.from(".scoreboard > div",{y:26,opacity:0,duration:.7,stagger:.09,ease:"back.out(1.7)",clearProps:"all"});
  if(window.ScrollTrigger){
    gsap.from(".roulette-card",{y:40,rotation:-.6,duration:.8,ease:"back.out(1.5)",clearProps:"all",
      scrollTrigger:{trigger:".roulette-card",start:"top 88%",once:true}});
    gsap.from(".era-stage",{y:40,duration:.8,ease:"power3.out",clearProps:"all",
      scrollTrigger:{trigger:".era-stage",start:"top 88%",once:true}});
    // Tiles cascade in diagonal waves as the wall enters — transform only, immediateRender off so nothing is ever hidden
    gsap.from(".tile",{y:34,scale:.94,duration:.55,ease:"back.out(1.6)",clearProps:"all",immediateRender:false,
      stagger:{each:.012,grid:"auto",from:"start"},
      scrollTrigger:{trigger:"#grid",start:"top 90%",once:true}});
  }
})();
