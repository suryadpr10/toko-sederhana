function p(a,b){if(a>0){return a*b;}else{return 0;}}

function d(x,y){var r=x-(x*y/100);return r}

function f(n){var s=String(n);var o="";var c=0;for(var i=s.length-1;i>=0;i--){o=s[i]+o;c++;if(c%3==0&&i!=0){o="."+o}}return "Rp "+o}

module.exports={p,d,f}
