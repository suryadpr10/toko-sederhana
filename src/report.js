function r1(o){
  var s="LAPORAN HARIAN\n";
  var tot=0;
  for(var i=0;i<o.length;i++){
    s=s+(i+1)+". "+o[i].nama+" - "+o[i].total+"\n";
    tot=tot+o[i].total;
  }
  s=s+"TOTAL: "+tot+"\n";
  s=s+"JUMLAH: "+o.length+"\n";
  return s;
}

function r2(o){
  var s="LAPORAN MINGGUAN\n";
  var tot=0;
  for(var i=0;i<o.length;i++){
    s=s+(i+1)+". "+o[i].nama+" - "+o[i].total+"\n";
    tot=tot+o[i].total;
  }
  s=s+"TOTAL: "+tot+"\n";
  s=s+"JUMLAH: "+o.length+"\n";
  return s;
}

function r3(o){
  var s="LAPORAN BULANAN\n";
  var tot=0;
  for(var i=0;i<o.length;i++){
    s=s+(i+1)+". "+o[i].nama+" - "+o[i].total+"\n";
    tot=tot+o[i].total;
  }
  s=s+"TOTAL: "+tot+"\n";
  s=s+"JUMLAH: "+o.length+"\n";
  return s;
}

module.exports={r1,r2,r3}
