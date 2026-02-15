var e=document.querySelector("#thumbs"),t=document.querySelector("#largeImg");e.addEventListener("click",function(r){var c=r.target.closest("a");c&&e.contains(c)&&(r.preventDefault(),t.src=c.href,t.alt=c.getAttribute("title"))});
//# sourceMappingURL=index.b662aa3a.js.map
