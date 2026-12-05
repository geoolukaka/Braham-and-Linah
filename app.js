(function(){
var W=window.WEDDING,$=function(i){return document.getElementById(i)};
var pair=W.groom+" & "+W.bride;
document.title=pair+" | Wedding Invitation";
$("pair").innerHTML=W.groom+" <i>&amp;</i> "+W.bride;
$("full").textContent=W.groomFull+" · "+W.brideFull;
$("date").textContent=W.dateText;$("place").textContent=W.place;
$("mono").textContent=W.groom[0]+" & "+W.bride[0];
$("foot").textContent=pair;$("foot2").textContent=W.dateText.replace(/^\w+, /,"")+" · "+W.place.split(",")[0];

function card(id,o,label){var h="";
 if(o.venue||o.time){h+="<div>"+W.dateText+"</div>"+(o.time?"<div>"+o.time+"</div>":"")+(o.venue?"<div><strong>"+o.venue+"</strong></div>":"")}
 else h+="<div>"+W.dateText+"</div><div>"+W.place.split(",")[0]+"</div><span class='tbc'>"+label+" to be confirmed</span>";
 if(o.map)h+="<a class='btn' target='_blank' rel='noopener' href='"+o.map+"'>View Location</a>";
 $(id).innerHTML=h}
card("c1",W.ceremony,"Church & time");card("c2",W.reception,"Venue & time");

var T=new Date(W.dateISO);function p(n){return String(n).padStart(2,"0")}
function tick(){var s=Math.floor(Math.max(0,T-new Date())/1000);
 $("d").textContent=p(Math.floor(s/86400));$("h").textContent=p(Math.floor(s%86400/3600));
 $("m").textContent=p(Math.floor(s%3600/60));$("s").textContent=p(s%60)}
tick();setInterval(tick,1000);

// Share
$("share").onclick=function(){var d={title:pair+" | Wedding",text:"You are invited to the wedding of "+pair+" on "+W.dateText+".",url:location.href};
 if(navigator.share){navigator.share(d).catch(function(){})}
 else window.open("https://wa.me/?text="+encodeURIComponent(d.text+" "+d.url),"_blank")};

// Add to calendar (.ics, all-day)
$("cal").onclick=function(){var s=W.dateISO.slice(0,10).replace(/-/g,""),e=new Date(T.getTime()+864e5).toISOString().slice(0,10).replace(/-/g,"");
 var ics=["BEGIN:VCALENDAR","VERSION:2.0","BEGIN:VEVENT","SUMMARY:Wedding of "+pair,"DTSTART;VALUE=DATE:"+s,"DTEND;VALUE=DATE:"+e,"LOCATION:"+W.place,"END:VEVENT","END:VCALENDAR"].join("\r\n");
 var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar"}));a.download="wedding.ics";a.click()};

// RSVP via WhatsApp
if(W.whatsapp){var r=$("rsvp");r.hidden=false;
 r.href="https://wa.me/"+W.whatsapp+"?text="+encodeURIComponent("Hello! I will be attending the wedding of "+pair+" on "+W.dateText+". Name: ")}

var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting)x.target.classList.add("in")})},{threshold:.15});
document.querySelectorAll(".fade").forEach(function(el){io.observe(el)});
})();
