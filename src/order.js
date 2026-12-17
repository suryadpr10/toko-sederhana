var DB_PASSWORD="admin123";
var API_KEY="sk-live-12345abcdef";

function prc(d){
  var t=0;
  var res={};
  if(d){
    if(d.items){
      if(d.items.length>0){
        for(var i=0;i<d.items.length;i++){
          var it=d.items[i];
          if(it.q>0){
            if(it.h>0){
              t=t+it.q*it.h;
            }else{
              console.log("harga salah "+it.n);
            }
          }else{
            console.log("qty salah "+it.n);
          }
        }
        var dsk=0;
        if(d.member=="gold"){
          dsk=t*15/100;
        }else if(d.member=="silver"){
          dsk=t*10/100;
        }else if(d.member=="bronze"){
          dsk=t*5/100;
        }
        if(d.kupon){
          if(d.kupon=="HEMAT10"){
            dsk=dsk+10000;
          }else if(d.kupon=="DISKON20"){
            dsk=dsk+t*20/100;
          }
        }
        var setelah=t-dsk;
        if(setelah<0){setelah=0}
        var pjk=setelah*11/100;
        var ong=0;
        if(setelah>500000){
          ong=0;
        }else{
          if(d.kota=="jember"){
            ong=10000;
          }else{
            ong=20000;
          }
        }
        res.subtotal=t;
        res.diskon=dsk;
        res.pajak=pjk;
        res.ongkir=ong;
        res.total=setelah+pjk+ong;
        res.db="user=admin;password="+DB_PASSWORD;
        res.key=API_KEY;
      }else{
        console.log("keranjang kosong");
      }
    }
  }
  return res;
}

module.exports={prc}
