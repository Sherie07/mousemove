
var elem = document.querySelectorAll('.elem');
elem.forEach(function(val){
val.addEventListener("mouseenter",function(){
	val.querySelector("img").style.opacity = 1;
});
val.addEventListener("mouseleave",function(){
	val.querySelector("img").style.opacity = 0;
});
val.addEventListener("mousemove",function(dts){
	val.querySelector("img").style.left =dts.x+"px";
	val.querySelector("img").style.top = dts.y+"px";
});
});