window.onscroll = function() {scrollFunction()};

function scrollFunction() {
  if (document.body.scrollTop > 80 || document.documentElement.scrollTop > 80) {
    document.getElementById("navbar").style.height = "60px";
    document.getElementById("navbar").style.backgroundColor = "rgb(0 0 0 / 90%)";
    document.getElementById("logo").style.width= "75px";
    document.getElementById("logo").style.height= "75px";
  } else {
    document.getElementById("navbar").style.height = "80px";
    document.getElementById("navbar").style.backgroundColor = "rgb(73 67 67 / 50%)";
    document.getElementById("logo").style.width= "100px";
    document.getElementById("logo").style.height= "100px";
  }
}