(function(){
var SRC="bg";
var LANGS=[["bg","Български (Bulgarian)"],["en","English"],["ru","Русский (Russian)"],["ro","Română (Romanian)"],["de","Deutsch (German)"],["fr","Français (French)"],["es","Español (Spanish)"],["it","Italiano (Italian)"],["el","Ελληνικά (Greek)"],["sr","Српски (Serbian)"],["mk","Македонски (Macedonian)"],["tr","Türkçe (Turkish)"],["pl","Polski (Polish)"],["uk","Українська (Ukrainian)"],["pt","Português (Portuguese)"],["nl","Nederlands (Dutch)"],["ar","العربية (Arabic)"],["zh-CN","中文 (Chinese)"],["hi","हिन्दी (Hindi)"]];
function clearCookie(){document.cookie="googtrans=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";var d=location.hostname;if(d&&d.indexOf(".")>0)document.cookie="googtrans=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=."+d;}
function setCookie(v){document.cookie="googtrans="+v+";path=/";var d=location.hostname;if(d&&d.indexOf(".")>0)document.cookie="googtrans="+v+";path=/;domain=."+d;}
function choose(code){
  if(code===SRC){clearCookie();location.reload();return;}
  var sel=document.querySelector(".goog-te-combo");
  if(sel){sel.value=code;sel.dispatchEvent(new Event("change"));}
  else{setCookie("/"+SRC+"/"+code);location.reload();}
}
document.addEventListener("DOMContentLoaded",function(){
  var box=document.querySelector(".lang");if(!box)return;
  var menu=box.querySelector(".lang-menu");
  LANGS.forEach(function(l){var b=document.createElement("button");b.type="button";b.textContent=l[1];b.setAttribute("translate","no");b.className="notranslate";b.onclick=function(){box.classList.remove("open");choose(l[0]);};menu.appendChild(b);});
  var n=document.createElement("div");n.className="lang-note";n.textContent="Автоматичен превод с Google Translate.";menu.appendChild(n);
  box.querySelector("button").onclick=function(e){e.stopPropagation();box.classList.toggle("open");};
  document.addEventListener("click",function(){box.classList.remove("open");});
});
window.googleTranslateElementInit=function(){new google.translate.TranslateElement({pageLanguage:"bg",autoDisplay:false},"google_translate_element");};
var s=document.createElement("script");s.src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";s.async=true;document.head.appendChild(s);
})();
