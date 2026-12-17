/* Área restrita · documentos: proposta (PDF, com símbolo e nome Shylton Mavie), contrato revisado (.docx) e revisão jurídica */
(function(){
"use strict";
var S=window.SIS,esc=S.esc,num=S.num;

/* ================= PROPOSTA ================= */
/* Identidade do site (pedido da Isys, 2026-11-09): a bola e o nome MATO saíram; entram o símbolo e o nome SHYLTON MAVIE.
   Mesmos desenhos de #g-simb (cheio) e #g-simb-v (vazado, para tamanhos pequenos ao lado do nome) do index.html.
   SVG em linha e nome em HTML (não <text>) para o html2canvas desenhar igual no PDF. */
var SIMB='<svg class="simb" viewBox="0 0 96 148" aria-hidden="true"><circle cx="48" cy="36" r="36"/><rect x="0" y="82" width="96" height="4"/><rect x="22" y="84" width="4" height="64"/><rect x="70" y="84" width="4" height="64"/></svg>';
var SIMB_V='<svg class="simb" viewBox="0 0 96 148" aria-hidden="true"><path fill-rule="evenodd" d="M48 0a36 36 0 1 1 0 72a36 36 0 1 1 0-72zM48 8a28 28 0 1 0 0 56a28 28 0 1 0 0-56z"/><rect x="0" y="80" width="96" height="8"/><rect x="20" y="84" width="8" height="64"/><rect x="68" y="84" width="8" height="64"/></svg>';
var NOME="Shylton Mavie";
/* assinatura horizontal igual à do site: símbolo e nome, sem risco entre eles (pedido da Isys, 2026-11-10);
   proporção do cabeçalho do site: símbolo com 0,9 da altura da letra e espaço de meia letra */
/* cheio: símbolo de bolinha preenchida (página "obrigado!", pedido da Isys, 2026-11-23) */
function assinatura(cl,cheio){return '<div class="assina '+(cl||"")+'">'+(cheio?SIMB:SIMB_V)+'<span>'+NOME+'</span></div>';}
var OBJETIVO={mostra:"qualificar a exposição do projeto e a funcionalidade dos ambientes",foto:"preparar os ambientes para o registro fotográfico do projeto, com composição e acabamento pensados para a câmera",marcas:"apresentar os produtos da marca ou da loja em ambientes que valorizem a exposição e a venda",cliente:"deixar os ambientes prontos para o dia a dia, com identidade, conforto e funcionalidade"};
function dataProposta(iso){var p=String(iso||"").split("-").map(Number);if(p.length<3||!p[0])return "";return S.pad(p[2])+" / "+S.MESES[p[1]-1].toUpperCase()+" / "+p[0];}
function telModelo(t){var d=S.soDig(t);if(d.length===13)return "+ "+d.slice(0,2)+" "+d.slice(2,4)+" "+d.slice(4,5)+" "+d.slice(5,9)+"-"+d.slice(9);return t||"";}
function telCurto(t){var d=S.soDig(t);if(d.length>=11){d=d.slice(-11);return "("+d.slice(0,2)+") "+d.slice(2,3)+" "+d.slice(3,7)+"-"+d.slice(7);}return t||"";}
function nomesAmbientes(p){return (p.ambientes||[]).map(function(a){return String(a.nome||"").trim();}).filter(Boolean);}

/* Portfólio (pedido da Isys, 2026-11-10): produções do site com fotos, antes do investimento.
   Escolhidas na proposta (p.portfolio = slugs, até 6); sem escolha, entram 4 da categoria ligada à finalidade.
   Fotos em background-image (o html2canvas não respeita object-fit). */
var CAT_FINALIDADE={mostra:"Mostra",foto:"Residencial",marcas:"Comercial",cliente:"Residencial"};
var MAX_PORT=6;
function projetosSite(){return window.SM_PROJETOS||[];}
function portfolioSel(p){
  if(p.semPortfolio)return [];
  var todos=projetosSite(),por={};todos.forEach(function(x){por[x.slug]=x;});
  var esc_=(p.portfolio||[]).map(function(s){return por[s];}).filter(Boolean);
  if(esc_.length)return esc_.slice(0,MAX_PORT);
  var cat=CAT_FINALIDADE[p.finalidade]||"Residencial";
  return todos.filter(function(x){return x.cat===cat;}).concat(todos.filter(function(x){return x.cat!==cat;})).slice(0,4);
}
function fotoPort(u,foco){return '<div class="port__f" style="background-image:url(\''+esc(u)+'\')'+(foco?';background-position:'+esc(foco):'')+'"></div>';}
function slidesPortfolio(p,n){
  var sel=portfolioSel(p);if(!sel.length)return "";
  return '<section class="sl sl--abre"><p class="sl__h"><b>'+n+'</b>PORTFÓLIO</p><p class="sl__sub">/ Produções de Shylton Mavie</p></section>'+
    sel.map(function(x){
      /* port = 3 fotos escolhidas para a proposta (2026-11-23: na Forma & Matéria a 2ª da galeria, cortada em coluna, ficava igual à 3ª) */
      var fs=(x.port&&x.port.length?x.port:[x.capa].concat((x.galeria||[]).filter(function(g){return g!==x.capa;}))).slice(0,3);
      var info=[x.evento||x.local,x.projeto?"Projeto "+x.projeto:"",x.fotos?"Fotos "+x.fotos:""].filter(Boolean).join("  ·  ");
      return '<section class="sl sl--port" role="img" aria-label="'+esc(x.nome)+'"><p class="port__rot">'+SIMB_V+'PORTFÓLIO</p>'+
        '<div class="port__fotos port__fotos--'+fs.length+'">'+fs.map(function(f,i){return fotoPort(f,i?"":x.foco);}).join("")+'</div>'+
        '<div class="port__leg"><p class="port__nome">'+esc(String(x.nome||"").toUpperCase())+'</p><p class="port__info">'+esc(info)+'</p></div></section>';
    }).join("");
}

function slidesHTML(p){
  var c=S.cfg().contratado,cli=p.cliente||{},ambs=nomesAmbientes(p);
  var nomeCli=(cli.nome||"Cliente").toUpperCase();
  var titulo="CLIENTE "+nomeCli+(cli.empresa?" - "+cli.empresa.toUpperCase():"");
  var dias=Math.max(1,Math.round(num(p.dias)||1)),aj=Math.max(1,Math.round(num(p.ajudantes)||1));
  var obs=String(p.observacoes||"").split(/\n+/).map(function(s){return s.trim();}).filter(Boolean);
  var tituloInv=p.tituloInvest||((ambs.join(", ")||"Ambientes")+(cli.empresa?" "+cli.empresa:"")+(cli.nome?" - "+cli.nome:""));
  var intro="Apresentamos as condições para a produção de ambiente dos ambientes mencionados na proposta"+(p.contexto?" "+p.contexto.replace(/\.$/,""):"")+".<br>O objetivo é "+(OBJETIVO[p.finalidade]||OBJETIVO.foto)+".";
  var port=slidesPortfolio(p,"01"),nInv=port?"02":"01",nPas=port?"03":"02";
  /* Próximos passos (2026-11-23, pedido da Isys com print de referência; mesmo visual da proposta: abertura como
     INVESTIMENTO e lista como o Escopo). Validade em dias (padrão 10); início = Data sugerida, se houver. */
  var val=Math.max(1,Math.round(num(p.validade)||10));
  var passos='<section class="sl sl--abre"><p class="sl__h"><b>'+nPas+'</b>PRÓXIMOS PASSOS</p><p class="sl__sub">/ Para te ajudar nos próximos passos</p></section>'+
    '<section class="sl sl--escopo sl--passos"><div class="sl__txt"><span class="sl__simb">'+SIMB+'</span><ul>'+
      '<li><b>Validade da proposta:</b> '+val+' dia'+(val>1?'s':'')+'</li><li>Dados para cadastro</li><li>Desenvolvimento do contrato</li><li>Assinatura do contrato</li><li>Pagamento</li></ul>'+
      (function(d){d=d.map(S.dataBR);return d.length>1?'<p><b>Datas sugeridas para a produção:</b> '+esc(d.slice(0,-1).join(", ")+" e "+d[d.length-1])+'</p>':d.length?'<p><b>Início da produção:</b> '+esc(d[0])+'</p>':'';})(S.datasProposta(p))+'</div></section>';
  return ''+
  '<section class="sl sl--capa"><div class="lock">'+SIMB+'<span>produção</span></div></section>'+
  '<section class="sl sl--marca">'+assinatura()+'<p class="sl__rod">'+SIMB+'/ '+esc(cli.nome||"Cliente")+'<small>Arquiteto, Urbanista e Produtor Shylton Mavie, '+esc(String(p.data||S.hoje()).slice(0,4))+'</small></p></section>'+
  '<section class="sl sl--dados"><span class="sl__simb">'+SIMB+'</span><div class="sl__col">'+
    '<p class="t">'+esc(titulo)+(cli.codigo?'<br>'+esc(cli.codigo.toUpperCase()):'')+'</p>'+
    '<p class="t">'+esc(S.FINALIDADE_CAPS[p.finalidade]||"PRODUÇÃO")+'<small>Produção de Ambiente</small></p>'+
    '<p class="t">ETAPAS<small>'+esc(p.etapas||"")+'</small></p>'+
    '<p class="t">AMBIENTES CONSIDERADOS NA PROPOSTA:<small>'+esc(ambs.join(", ")||"—")+'</small></p>'+
    '<p class="t">'+esc(dataProposta(p.data))+'</p>'+
    '<p class="t t--min">'+esc(telModelo(c.telefone))+'<br>'+esc(c.instagram||"")+'<br>'+esc(c.email||"")+'</p>'+
  '</div></section>'+
  '<section class="sl sl--escopo"><span class="sl__simb">'+SIMB+'</span><div class="sl__txt"><p>'+intro.split("<br>").map(esc).join("<br>")+'</p>'+
    '<p><b>Escopo e Metodologia:</b></p><ul><li>Produção completa de todos os ambientes da proposta.</li><li>Organização estética dos elementos.</li>'+
    (localProposta(p)?'<li>Local da produção: '+esc(localProposta(p))+'.</li>':'')+
    '<li>Prazo de Execução: Média de <b>'+S.pad(dias)+' dia'+(dias>1?'s':'')+'</b>.</li>'+
    '<li>Logística: O serviço será realizado com o suporte operacional de '+aj+' ajudante'+(aj>1?'s':'')+' (dependendo da demanda).</li></ul>'+
    '<p><b>Exclusões</b>: '+esc(String(p.exclusoes||"").replace(/^Exclusões:\s*/i,""))+'</p></div></section>'+
  port+
  '<section class="sl sl--abre"><p class="sl__h"><b>'+nInv+'</b>INVESTIMENTO</p><p class="sl__sub">/ '+esc(tituloInv)+'</p></section>'+
  '<section class="sl sl--valor">'+assinatura()+'<div class="sl__cen"><p class="k1">PRODUÇÃO</p><span class="pino">'+SIMB_V+'</span><p class="k2">INVESTIMENTO</p><p class="rs">R$'+esc(S.fmtValor(p.valor))+'</p><p class="k3">FORMA DE PAGAMENTO:</p><p class="k4">'+esc(p.pagamento||"")+'</p></div>'+
    '<div class="obs"><h3>OBSERVAÇÕES:</h3>'+obs.map(function(o){return '<p>- '+esc(o)+'</p>';}).join("")+(p.creditos?'<p class="cred">- '+esc(p.creditos)+'</p>':'')+'</div></section>'+
  passos+
  '<section class="sl sl--fim"><p class="sl__h">obrigado!</p><div class="sl__ct"><span>Email: '+esc(c.email||"")+'</span><span>'+esc(c.instagram||"")+'</span><span>'+esc(c.cidade||"")+'</span><span>'+esc(telCurto(c.telefone))+'</span></div>'+assinatura("assina--pe",1)+'</section>';
}
function nomeArq(s){return S.normal(s).replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,60)||"documento";}
function carregar(src){
  return new Promise(function(ok,erro){
    var ja=document.querySelector('script[data-src="'+src+'"]');
    if(ja){if(ja.getAttribute("data-ok"))ok();else{ja.addEventListener("load",function(){ok();});ja.addEventListener("error",erro);}return;}
    var s=document.createElement("script");s.src=src;s.setAttribute("data-src",src);
    if(SRI[src]){s.integrity=SRI[src];s.crossOrigin="anonymous";} /* só roda se o arquivo do CDN for exatamente este */
    s.onload=function(){s.setAttribute("data-ok","1");ok();};s.onerror=function(){erro(new Error("script"));};document.head.appendChild(s);
  });
}
/* PDF da proposta em vetor (pedido da Isys, 2026-11-10: em imagem saía tudo borrado).
   Os slides são montados na tela (1280 × 720 px) e cada peça é lida de lá e redesenhada no PDF, então sai igual à prévia:
   • texto como texto, palavra por palavra na posição exata, com Lexend e Lexend Exa embutidas
     (fontes/*.ttf: só as usadas são baixadas, e o jsPDF embute só as letras usadas);
   • nome SHYLTON MAVIE e "produção" em Josefin Sans 335: peso de fonte variável, que o PDF não aceita, então vão como
     contorno das letras (fontes/josefin-335.json, tirado da Josefin Sans variável do Google no peso 335);
   • símbolos como círculos e retângulos; fotos recortadas da imagem original, na resolução dela (até 3×).
   Se algo falhar, sai em imagem de alta resolução (×3) e, em último caso, abre a impressão. */
var JSPDF="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",H2C="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
/* Segurança (2026-11-15): impressão digital de cada biblioteca externa. Trocou a versão? Recalcule. */
var SRI={};
SRI[JSPDF]="sha384-JcnsjUPPylna1s1fvi1u12X5qjY5OL56iySh75FdtrwhO/SWXgMjoVqcKyIIWOLk";
SRI[H2C]="sha384-ZZ1pncU3bQe8y31yfZdMFdSpttDoPmOZg2wguVK9almUodir1PghgT0eY7Mrty8H";
var PESOS_PDF={"lexend":[200,300,400,500,600],"lexend exa":[300,600]}; /* os pesos que a página carrega (sis-base.js) */
var FONTES_B64={},JOSEFIN=null,ctxMede=null;
var SLIDE={w:1280,h:720,o:"landscape"},A4={w:794,h:1123,o:"portrait"}; /* A4 a 96 px por polegada */
function novoPDF(f){f=f||SLIDE;return new window.jspdf.jsPDF({orientation:f.o,unit:"px",format:[f.w,f.h],hotfixes:["px_scaling"],compress:true});}
function pesoCSS(lista,w){ /* a regra do CSS para escolher o peso quando o pedido não está carregado (ex.: Lexend Exa 400 cai no 300) */
  if(lista.indexOf(w)>=0)return w;
  var menos=lista.filter(function(x){return x<w;}).sort(function(a,b){return b-a;}),mais=lista.filter(function(x){return x>w;}).sort(function(a,b){return a-b;});
  if(w>=400&&w<=500){var ate=mais.filter(function(x){return x<=500;});return ate.length?ate[0]:(menos.length?menos[0]:mais[0]);}
  return w<400?(menos.length?menos[0]:mais[0]):(mais.length?mais[0]:menos[0]);
}
function corRGB(c){var m=String(c).match(/[\d.]+/g)||[];return [+(m[0]||0),+(m[1]||0),+(m[2]||0),m.length>3?+m[3]:1];}
function emBase64(buf){var u=new Uint8Array(buf),s="",i;for(i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s);}
var ASC={};
function ascente(fonte,fs){ /* do topo da caixa do texto até a linha de base, medido no próprio navegador (marcador de altura zero na linha de base) */
  ctxMede=ctxMede||document.createElement("canvas").getContext("2d");
  if(ASC[fonte]!=null)return ASC[fonte];
  var s=document.createElement("span"),i=document.createElement("i"),t=document.createTextNode("Hg");
  s.style.cssText="position:absolute;left:0;top:0;white-space:nowrap;line-height:normal;font:"+fonte;
  i.style.cssText="display:inline-block;width:0;height:0;vertical-align:baseline";
  s.appendChild(i);s.appendChild(t);document.body.appendChild(s);
  var rg=document.createRange();rg.selectNodeContents(t);var r=rg.getClientRects()[0];
  var v=r?i.getBoundingClientRect().top-r.top:fs*.8;s.remove();return ASC[fonte]=v;
}
function lerSlide(sl){
  var o=sl.getBoundingClientRect(),d={fundos:[],fotos:[],simbolos:[],textos:[]};
  function caixa(b){return {x:b.left-o.left,y:b.top-o.top,w:b.width,h:b.height};}
  function estilo(cs){
    var fam=cs.fontFamily.split(",")[0].replace(/["']/g,"").trim().toLowerCase(),w=parseInt(cs.fontWeight,10)||400,fs=parseFloat(cs.fontSize);
    return {face:fam==="josefin sans"?"":PESOS_PDF[fam]?fam.replace(/ /g,"-")+"-"+pesoCSS(PESOS_PDF[fam],w):"lexend-"+pesoCSS(PESOS_PDF.lexend,w),
      fs:fs,asc:ascente(cs.fontStyle+" "+w+" "+fs+"px "+cs.fontFamily,fs),ls:parseFloat(cs.letterSpacing)||0,cor:corRGB(cs.color),
      fonte:cs.fontStyle+" "+w+" "+fs+"px "+cs.fontFamily};
  }
  function texto(st,t,b){ /* palavra (ou letra, no nome em contorno) com a linha de base */
    d.textos.push({t:t,x:b.left-o.left,y:b.top-o.top+st.asc,face:st.face,fs:st.fs,ls:st.ls,cor:st.cor});
  }
  S.$$("*",sl).forEach(function(el){
    if(el.closest("svg"))return;
    var cs=getComputedStyle(el);if(cs.visibility==="hidden")return;
    var b=el.getBoundingClientRect();if(!b.width||!b.height)return;
    var c=corRGB(cs.backgroundColor);
    if(c[3]>0)(cs.display==="inline"?[].slice.call(el.getClientRects()):[b]).forEach(function(r){d.fundos.push(Object.assign(caixa(r),{c:c}));}); /* destaque que quebra de linha: um fundo por linha */
    var u=/url\(["']?([^"')]+)["']?\)/.exec(cs.backgroundImage);
    if(u)d.fotos.push(Object.assign(caixa(b),{src:u[1],px:cs.backgroundPositionX,py:cs.backgroundPositionY}));
    ["Top","Right","Bottom","Left"].forEach(function(l){
      var w=parseFloat(cs["border"+l+"Width"]);if(!(w>0)||cs["border"+l+"Style"]==="none")return;
      var r=caixa(b);if(l==="Top")r.h=w;else if(l==="Bottom"){r.y+=r.h-w;r.h=w;}else if(l==="Left")r.w=w;else{r.x+=r.w-w;r.w=w;}
      r.c=corRGB(cs["border"+l+"Color"]);d.fundos.push(r);
    });
    if(cs.display==="list-item"&&cs.listStyleType==="disc"&&cs.listStylePosition==="outside"){
      /* marcador "• " como o Chrome desenha: na fonte do item, terminando onde começa o conteúdo, na linha de base da 1ª linha */
      var n=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:function(x){return /\S/.test(x.data)?1:3;}}).nextNode();
      if(n){var st=estilo(cs),rg=document.createRange(),i=n.data.search(/\S/);rg.setStart(n,i);rg.setEnd(n,i+1);var r1=rg.getClientRects()[0];
        if(r1){ctxMede.font=st.fonte;var esq=b.left+parseFloat(cs.borderLeftWidth)+parseFloat(cs.paddingLeft);
          texto(st,"•",{left:esq-ctxMede.measureText("• ").width,top:r1.top});}}
    }
  });
  S.$$("svg",sl).forEach(function(svg){
    var b=svg.getBoundingClientRect();if(!b.width||!b.height)return;
    var vb=(svg.getAttribute("viewBox")||"0 0 "+b.width+" "+b.height).split(/[\s,]+/).map(Number),kx=b.width/vb[2],ky=b.height/vb[3],fs=[];
    S.$$("circle,rect,path",svg).forEach(function(e){
      function a(n){return parseFloat(e.getAttribute(n))||0;}
      var tag=e.tagName.toLowerCase();
      if(tag==="circle")fs.push({t:"c",cx:a("cx"),cy:a("cy"),r:a("r")});
      else if(tag==="rect")fs.push({t:"r",x:a("x"),y:a("y"),w:a("width"),h:a("height")});
      else{ /* o anel do símbolo vazado: cada subcaminho "M x y a r …" é um círculo de raio r começando no topo */
        var cc=[],re=/M\s*([\d.-]+)[\s,]+([\d.-]+)\s*a\s*([\d.]+)/gi,m;
        while((m=re.exec(e.getAttribute("d")||"")))cc.push({cx:+m[1],cy:+m[2]+(+m[3]),r:+m[3]});
        if(cc.length===2)fs.push({t:"anel",cx:cc[0].cx,cy:cc[0].cy,r1:Math.max(cc[0].r,cc[1].r),r2:Math.min(cc[0].r,cc[1].r)});
        else if(cc.length)cc.forEach(function(c){fs.push({t:"c",cx:c.cx,cy:c.cy,r:c.r});});
        else throw new Error("forma do símbolo não reconhecida");
      }
    });
    d.simbolos.push({x:b.left-o.left-vb[0]*kx,y:b.top-o.top-vb[1]*ky,kx:kx,ky:ky,c:corRGB(getComputedStyle(svg).fill),formas:fs});
  });
  var tw=document.createTreeWalker(sl,NodeFilter.SHOW_TEXT,null),n;
  while((n=tw.nextNode())){
    if(!/\S/.test(n.data))continue;
    var el=n.parentElement;if(!el||el.closest("svg"))continue;
    var cs=getComputedStyle(el);if(cs.visibility==="hidden")continue;
    var st=estilo(cs),cx=cs.textTransform==="uppercase",re=/\S+/g,m;
    while((m=re.exec(n.data))){
      var rg=document.createRange();rg.setStart(n,m.index);rg.setEnd(n,m.index+m[0].length);
      var rs=rg.getClientRects();if(!rs.length)continue;
      if(rs.length===1&&st.face){texto(st,cx?m[0].toLocaleUpperCase("pt-BR"):m[0],rs[0]);continue;}
      for(var i=0;i<m[0].length;i++){ /* letra a letra: nome em contorno, ou palavra quebrada em duas linhas */
        var rl=document.createRange();rl.setStart(n,m.index+i);rl.setEnd(n,m.index+i+1);var r=rl.getClientRects()[0];
        if(r)texto(st,cx?m[0][i].toLocaleUpperCase("pt-BR"):m[0][i],r);
      }
    }
  }
  return d;
}
/* Fotos (2026-11-10, "imagens ainda em baixa qualidade"): a foto entra INTEIRA e sem mexer nos pixels — o arquivo .jpg vai
   direto para o PDF (sem reamostrar nem recomprimir) e o recorte do quadro (background-size:cover) é feito pelo próprio PDF.
   Para um .webp, usa o .jpg de mesmo nome quando existe (mais fiel que o .webp); senão converte o .webp em JPEG 0.95, no tamanho dele.
   A nitidez máxima é a do arquivo da foto no site. */
function dimsJPEG(u8){ /* largura e altura gravadas no JPEG (marcador SOF) */
  for(var i=2;i+9<u8.length;){
    if(u8[i]!==0xFF){i++;continue;}
    var m=u8[i+1];if(m===0xFF){i++;continue;}
    if(m>=0xC0&&m<=0xCF&&m!==0xC4&&m!==0xC8&&m!==0xCC)return {h:(u8[i+5]<<8)|u8[i+6],w:(u8[i+7]<<8)|u8[i+8]};
    i+=2+((u8[i+2]<<8)|u8[i+3]);
  }
  return null;
}
function abrirImagem(u){
  return new Promise(function(ok,erro){
    var im=new Image();im.onload=function(){ok(im);};im.onerror=function(){erro(new Error("foto "+u));};
    if(!/^(data:|blob:)/.test(u)&&new URL(u,location.href).origin!==location.origin)im.crossOrigin="anonymous";
    im.src=u;
  });
}
/* Fotos em alta (2026-11-10, originais da Isys): img/<nome>-g.jpg (lado maior 2400), quando existe, entra no lugar da de 1600. */
function versaoHD(u){return /\/img\/[^\/?#]+\.(jpe?g|webp)(\?|#|$)/i.test(u)?u.replace(/\/img\/([^\/?#]+)\.(jpe?g|webp)/i,"/img/$1-g.jpg"):"";}
function fotoPDF(f){
  var abs=new URL(f.src,location.href).href,jpg=abs.replace(/\.webp(\?|#|$)/i,".jpg$1"),hd=versaoHD(abs);
  function baixar(u){return fetch(u).then(function(r){if(!r.ok)throw new Error("sem "+u);return r.arrayBuffer();});}
  var direto=!/\.jpe?g(\?|#|$)/i.test(jpg)?Promise.reject():
    (hd?baixar(hd).catch(function(){return baixar(jpg);}):baixar(jpg)).then(function(b){
      var u8=new Uint8Array(b),d=dimsJPEG(u8),url=URL.createObjectURL(new Blob([u8],{type:"image/jpeg"}));
      if(!d)throw new Error("jpeg sem SOF");
      return abrirImagem(url).then(function(im){
        URL.revokeObjectURL(url);
        if(im.naturalWidth!==d.w||im.naturalHeight!==d.h)throw new Error("jpeg girado pelo EXIF"); /* o PDF não gira: vai pelo canvas */
        return {dados:u8,w:d.w,h:d.h};
      });
    });
  return direto.catch(function(){
    return abrirImagem(abs).then(function(im){
      var c=document.createElement("canvas");c.width=im.naturalWidth;c.height=im.naturalHeight;
      var x=c.getContext("2d");x.fillStyle="#FFFFFF";x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0);
      return {dados:c.toDataURL("image/jpeg",0.95),w:c.width,h:c.height};
    });
  }).then(function(r){f.img=r.dados;f.iw=r.w;f.ih=r.h;});
}
function posFundo(v,livre){v=String(v||"50%");return /%$/.test(v)?livre*parseFloat(v)/100:parseFloat(v)||0;}
function glifo(pdf,cmd,x,y,s){ /* contorno de uma letra (unidades da fonte, y para cima) */
  var re=/([MLQCZ])([^MLQCZ]*)/g,m,cx=0,cy=0,sx=0,sy=0;
  function X(v){return x+v*s;}function Y(v){return y-v*s;}
  while((m=re.exec(cmd))){
    var a=m[2].trim()?m[2].trim().split(/\s+/).map(Number):[];
    if(m[1]==="M"){cx=sx=a[0];cy=sy=a[1];pdf.moveTo(X(cx),Y(cy));}
    else if(m[1]==="L"){cx=a[0];cy=a[1];pdf.lineTo(X(cx),Y(cy));}
    else if(m[1]==="Q"){pdf.curveTo(X(cx+2/3*(a[0]-cx)),Y(cy+2/3*(a[1]-cy)),X(a[2]+2/3*(a[0]-a[2])),Y(a[3]+2/3*(a[1]-a[3])),X(a[2]),Y(a[3]));cx=a[2];cy=a[3];}
    else if(m[1]==="C"){pdf.curveTo(X(a[0]),Y(a[1]),X(a[2]),Y(a[3]),X(a[4]),Y(a[5]));cx=a[4];cy=a[5];}
    else{pdf.close();cx=sx;cy=sy;}
  }
}
function desenharSlide(pdf,d,k){
  d.fundos.forEach(function(f){pdf.setFillColor(f.c[0],f.c[1],f.c[2]);pdf.rect(f.x,f.y,f.w,f.h,"F");});
  d.fotos.forEach(function(f){ /* foto inteira posicionada como o cover da tela, cortada pelo quadro */
    var esc=Math.max(f.w/f.iw,f.h/f.ih),dw=f.iw*esc,dh=f.ih*esc;
    pdf.saveGraphicsState();pdf.rect(f.x,f.y,f.w,f.h,null);pdf.clip();pdf.discardPath();
    pdf.addImage(f.img,"JPEG",f.x+posFundo(f.px,f.w-dw),f.y+posFundo(f.py,f.h-dh),dw,dh,f.src);
    pdf.restoreGraphicsState();
  });
  d.simbolos.forEach(function(s){
    pdf.setFillColor(s.c[0],s.c[1],s.c[2]);pdf.setDrawColor(s.c[0],s.c[1],s.c[2]);
    s.formas.forEach(function(f){
      if(f.t==="c")pdf.ellipse(s.x+f.cx*s.kx,s.y+f.cy*s.ky,f.r*s.kx,f.r*s.ky,"F");
      else if(f.t==="r")pdf.rect(s.x+f.x*s.kx,s.y+f.y*s.ky,f.w*s.kx,f.h*s.ky,"F");
      else{pdf.setLineWidth((f.r1-f.r2)*s.kx);pdf.circle(s.x+f.cx*s.kx,s.y+f.cy*s.ky,(f.r1+f.r2)/2*s.kx,"S");}
    });
  });
  var atual="";
  d.textos.forEach(function(t){
    if(!t.face){ /* Josefin Sans 335 em contorno */
      var g=JOSEFIN.g[t.t];if(g==null){if(window.console)console.warn("sem contorno para",t.t);return;}
      if(!g)return;pdf.setFillColor(t.cor[0],t.cor[1],t.cor[2]);glifo(pdf,g,t.x,t.y,t.fs/JOSEFIN.upm);pdf.fill();return;
    }
    if(t.face!==atual){pdf.setFont(t.face,"normal");atual=t.face;}
    pdf.setFontSize(t.fs*k);pdf.setTextColor(t.cor[0],t.cor[1],t.cor[2]);
    pdf.text(t.t,t.x,t.y,{charSpace:t.ls});
  });
}
function pdfVetor(sls,titulo,fmt){
  fmt=fmt||SLIDE;
  var dados=sls.map(lerSlide),faces={},contorno=false,fotos=[];
  dados.forEach(function(d){d.textos.forEach(function(t){if(t.face)faces[t.face]=1;else contorno=true;});fotos=fotos.concat(d.fotos);});
  return Promise.all([
    Promise.all(Object.keys(faces).map(function(n){
      return FONTES_B64[n]?null:fetch("fontes/"+n+".ttf").then(function(r){if(!r.ok)throw new Error("fonte "+n);return r.arrayBuffer();}).then(function(b){FONTES_B64[n]=emBase64(b);});
    })),
    contorno&&!JOSEFIN?fetch("fontes/josefin-335.json").then(function(r){if(!r.ok)throw new Error("josefin-335");return r.json();}).then(function(j){JOSEFIN=j;}):null,
    Promise.all(fotos.map(fotoPDF))
  ]).then(function(){
    var pdf=novoPDF(fmt),k=pdf.internal.scaleFactor;
    pdf.setProperties({title:titulo,author:"Shylton Mavie",creator:"shyltonmavie.com"});
    Object.keys(faces).forEach(function(n){pdf.addFileToVFS(n+".ttf",FONTES_B64[n]);pdf.addFont(n+".ttf",n,"normal");});
    dados.forEach(function(d,i){if(i)pdf.addPage([fmt.w,fmt.h],fmt.o);desenharSlide(pdf,d,k);});
    return pdf.output("blob");
  });
}
function pdfImagem(sls,fmt){ /* plano B: cada página como imagem, em alta (×3) */
  fmt=fmt||SLIDE;
  return carregar(H2C).then(function(){
    var pdf=novoPDF(fmt),i=0;
    function prox(){
      if(i>=sls.length)return Promise.resolve();
      return window.html2canvas(sls[i],{scale:3,backgroundColor:"#ffffff",logging:false,useCORS:true}).then(function(cv){
        if(i)pdf.addPage([fmt.w,fmt.h],fmt.o);
        pdf.addImage(cv.toDataURL("image/jpeg",0.95),"JPEG",0,0,fmt.w,fmt.h);i++;return prox();
      });
    }
    return prox().then(function(){return pdf.output("blob");});
  });
}
function propostaPDF(p){
  var aviso=document.createElement("div");aviso.className="gerando";aviso.textContent="Gerando o PDF da proposta…";
  var box=document.createElement("div");box.className="sl-render";box.innerHTML=slidesHTML(p);
  document.body.appendChild(box);document.body.appendChild(aviso);
  function fim(){box.remove();aviso.remove();}
  var cli=p.cliente||{},nome=(cli.nome||"cliente").toUpperCase()+" - PROPOSTA PRODUÇÃO - SHYLTON MAVIE - "+String(p.data||S.hoje()).split("-").reverse().join("");
  var sls=S.$$(".sl",box);
  return carregar(JSPDF)
    .then(function(){return document.fonts?document.fonts.ready:null;})
    .then(function(){return pdfVetor(sls,nome);})
    .catch(function(e){if(window.console)console.warn("PDF em vetor falhou; indo em imagem.",e);return pdfImagem(sls);})
    .then(function(blob){fim();return S.salvarArquivo(nome+".pdf",blob);})
    .catch(function(e){fim();if(window.console)console.error(e);S.toast("Não foi possível gerar o PDF aqui. Na janela de impressão, escolha Salvar como PDF.");imprimirProposta(p);}); /* sem botão Imprimir: a impressão só entra como plano B */
}
function imprimirProposta(p){
  var box=document.createElement("div");box.className="sl-print";box.innerHTML=slidesHTML(p);document.body.appendChild(box);
  document.body.classList.add("imprimindo");
  function fim(){document.body.classList.remove("imprimindo");box.remove();window.removeEventListener("afterprint",fim);}
  window.addEventListener("afterprint",fim);
  setTimeout(function(){try{window.print();}catch(e){S.toast("A impressão não está disponível aqui. Use Baixar PDF.");}setTimeout(fim,1500);},120);
}

/* ================= CONTRATO ================= */
var FIN_CONTRATO={foto:"preparar os ambientes para registro fotográfico",mostra:"expor os ambientes em mostra, evento ou exposição",marcas:"ambientar espaços de marcas e lojas para a exposição e a venda de produtos",cliente:"uso dos ambientes pelo próprio CONTRATANTE, em área privativa ou em áreas comuns"};
var A="⟦",F="⟧";
function falta(r){return A+r+F;}
function v(x,r){x=x==null?"":String(x).trim();return x?x:falta(r);}
function enderecoCli(c){
  if(!c)return "";
  var linha=[c.endereco,c.numero].filter(Boolean).join(", ");
  if(c.complemento)linha+=(linha?", ":"")+c.complemento;
  var rest=[c.bairro,c.cidade&&c.uf?c.cidade+"/"+c.uf:(c.cidade||c.uf)].filter(Boolean).join(", ");
  var s=[linha,rest].filter(Boolean).join(", ");
  if(c.cep)s+=(s?", ":"")+"CEP "+c.cep;
  return s;
}
/* Local da produção preenchido na proposta (2026-12-10, pedido da Isys): nome do local (opcional) + endereço completo em p.localProd
   (as mesmas chaves do endereço do cliente). Sai na proposta (Escopo), no contrato (endereço da produção) e na produção criada pelo contrato. */
function localProposta(p){return p?[String(p.localNome||"").trim(),enderecoCli(p.localProd)].filter(Boolean).join(", "):"";}
/* Endereço da produção no contrato: o digitado no contrato; sem ele, o local da proposta; sem ele, o endereço do cliente */
function localContrato(ct){
  var c=(ct&&ct.campos)||{},prop=ct&&ct.propostaId?S.Store.get("propostas",ct.propostaId):null,cli=ct&&ct.clienteId?S.Store.get("clientes",ct.clienteId):null;
  return String(c.enderecoServico||"").trim()||localProposta(prop)||enderecoCli(cli);
}
/* O que falta do cliente para a qualificação do contrato sair completa. MESMAS regras de qualifContratante:
   a lista de Clientes ("completos/incompletos") e o cadastro usam esta função, para nunca dizer completo quando o contrato sai com lacunas. */
function faltaCliente(c){
  if(!c)return ["cliente"];
  var req=S.ehPJ(c.tipo)?[["nome","razão social"],["doc","CNPJ"],["end","endereço"],["representante","representante legal"],["repCpf","CPF do representante"],["email","e-mail"],["telefone","telefone"]]
    :[["nome","nome"],["nacionalidade","nacionalidade"],["estadoCivil","estado civil"],["profissao","profissão"],["doc","CPF"],["end","endereço"],["email","e-mail"],["telefone","telefone"]];
  return req.filter(function(r){var x=r[0]==="end"?enderecoCli(c):c[r[0]];return !String(x==null?"":x).trim();}).map(function(r){return r[1];});
}
function qualifContratante(c){
  if(!c)return falta("dados do contratante: escolha um cliente");
  if(S.ehPJ(c.tipo)){ /* pessoa jurídica (inclui loja/escritório antigos) */
    return v(c.nome,"razão social")+", pessoa jurídica de direito privado, inscrita no CNPJ sob o nº "+v(c.doc,"CNPJ")+", com sede em "+v(enderecoCli(c),"endereço")+
      ", neste ato representada por "+v(c.representante,"representante legal")+", inscrito(a) no CPF sob o nº "+v(c.repCpf,"CPF do representante")+", e-mail "+v(c.email,"e-mail")+", telefone "+v(c.telefone,"telefone")+".";
  }
  return v(c.nome,"nome")+", "+v(c.nacionalidade,"nacionalidade")+", "+v(c.estadoCivil,"estado civil")+", "+v(c.profissao,"profissão")+", inscrito(a) no CPF sob o nº "+v(c.doc,"CPF")+
    (c.rg?", portador(a) do RG nº "+c.rg:"")+", residente e domiciliado(a) em "+v(enderecoCli(c),"endereço completo")+", e-mail "+v(c.email,"e-mail")+", telefone "+v(c.telefone,"telefone")+".";
}
/* Contratado em nome de (pedido da Isys, 2026-11-24): pessoa física (CPF, só recibo) ou empresa (CNPJ, recibo ou nota fiscal) */
function kPJ(c){return (c&&c.contratadoComo)==="pj";}
function qualifContratado(k,pj){
  if(pj)return v(k.razao,"razão social da empresa")+", pessoa jurídica inscrita no CNPJ sob o nº "+v(k.cnpj,"CNPJ da empresa")+", com sede em "+v(k.endereco,"endereço da empresa")+", e-mail "+v(k.email,"e-mail")+", telefone "+v(k.telefone,"telefone")+", que atua sob a marca "+v(k.marca,"marca")+
    ", neste ato representada por "+v(k.nome,"nome do contratado")+", "+v(k.nacionalidade,"nacionalidade")+", "+v(k.profissao,"profissão")+", inscrito no CAU sob o nº "+v(k.cau,"registro CAU")+" e no CPF sob o nº "+v(k.cpf,"CPF do contratado")+".";
  return v(k.nome,"nome do contratado")+", "+v(k.nacionalidade,"nacionalidade")+", "+v(k.profissao,"profissão")+", inscrito no CAU sob o nº "+v(k.cau,"registro CAU")+", inscrito no CPF sob o nº "+v(k.cpf,"CPF do contratado")+
    ", com endereço profissional em "+v(k.endereco,"endereço profissional")+", e-mail "+v(k.email,"e-mail")+", telefone "+v(k.telefone,"telefone")+", que atua sob a marca "+v(k.marca,"marca")+".";
}
function formaPagamento(c){
  var total=num(c.valor);
  if(c.pagamentoTipo==="vista")return "à vista, na assinatura deste contrato";
  if(c.pagamentoTipo==="outro")return v(c.pagamentoOutro,"forma de pagamento");
  if(c.pagamentoTipo==="parcelado"){var x=S.parcelasValor(total,Math.max(2,Math.round(num(c.nParcelas)||3)));
    return "em "+x.n+" ("+S.extenso(x.n).replace(/ reais?$/,"")+") parcelas mensais "+(x.r?"("+x.r+" de "+S.brl(x.maior)+" e "+(x.n-x.r)+" de "+S.brl(x.base)+")":"de "+S.brl(x.base))+
      ", vencendo a primeira na assinatura deste contrato e as demais no mesmo dia dos meses seguintes";}
  var s=num(c.sinal)||50,a=total*s/100;
  return S.fmtNum(s)+"% ("+S.brl(a)+") na assinatura deste contrato, para reserva da data, e "+S.fmtNum(100-s)+"% ("+S.brl(total-a)+") até o primeiro dia da produção";
}
function contexto(ct){
  var c=ct.campos||{},cli=ct.clienteId?S.Store.get("clientes",ct.clienteId):null,k=S.cfg().contratado;
  var prop=ct.propostaId?S.Store.get("propostas",ct.propostaId):null;
  var dias=Math.max(1,Math.round(num(c.dias)||1)),pj=kPJ(c);
  return {
    marca:NOME.toUpperCase(), /* cabeçalho = assinatura do site; a marca de Ajustes vai na qualificação do contratado */
    numero:v(ct.num,"número"),
    contratante:qualifContratante(cli),
    contratado:qualifContratado(k,pj),
    proposta:prop?prop.num:falta("nº da proposta"),
    finalidade:FIN_CONTRATO[c.finalidade]?FIN_CONTRATO[c.finalidade]:falta("finalidade"),
    ambientes:v(c.ambientes,"ambientes"),
    endereco:v(localContrato(ct),"endereço da produção"),
    inicio:c.dataInicio?S.dataExtenso(c.dataInicio):falta("data de início"),
    dias:S.pad(dias)+" ("+S.extenso(dias).replace(/ reais?$/,"")+") dia"+(dias>1?"s":""),
    ajudantes:String(Math.max(0,Math.round(num(c.ajudantes)))),
    desmontagem:c.dataDesmontagem?S.dataExtenso(c.dataDesmontagem):falta("data de desmontagem"),
    valor:num(c.valor)?S.brl(c.valor):falta("valor"),
    valorExtenso:num(c.valor)?S.extenso(c.valor):falta("valor por extenso"),
    pagamento:formaPagamento(c),
    pix:v(c.pix||k.pix,"chave PIX"),comprovante:pj?"recibo ou nota fiscal":"recibo",
    limite:S.brl(c.limiteDespesa),diaria:S.brl(c.diaria),
    prazoConceito:String(num(c.prazoConceito)),prazoAprovacao:String(num(c.prazoAprovacao)),revisoes:String(num(c.revisoes)),
    diasCancel:String(num(c.diasCancel)),retencao:S.fmtNum(c.retencao),retencaoMax:S.fmtNum(c.retencaoMax),
    prazoFotos:String(num(c.prazoFotos)),multaFotos:S.fmtNum(c.multaFotos),
    foro:v(c.foro,"foro"),cidade:v(c.cidade,"cidade"),data:c.dataAssinatura?S.dataExtenso(c.dataAssinatura):falta("data da assinatura"),
    instagram:k.instagram||"@shyltu",
    nomeCli:cli?v(cli.nome,"nome do contratante"):falta("nome do contratante"),
    docCli:cli?(S.ehPJ(cli.tipo)?"CNPJ ":"CPF ")+v(cli.doc,S.ehPJ(cli.tipo)?"CNPJ":"CPF"):"",
    nomeK:pj?v(k.razao,"razão social da empresa"):v(k.nome,"nome do contratado"),cpfK:pj?"CNPJ "+v(k.cnpj,"CNPJ da empresa"):"CPF "+v(k.cpf,"CPF do contratado")
  };
}
/* Modelo revisado. **negrito**; {chave} vem do contexto. */
var MODELO=[
 ["marca","{marca}"],
 ["titulo","CONTRATO DE PRESTAÇÃO DE SERVIÇOS DE PRODUÇÃO DE AMBIENTES"],
 ["centro","Contrato nº {numero}"],
 ["p","**CONTRATANTE:** {contratante}"],
 ["p","**CONTRATADO:** {contratado}"],
 ["p","As partes acima identificadas celebram este contrato, que se rege pelas cláusulas a seguir e pela Proposta Comercial nº {proposta} (Anexo I), que faz parte dele."],
 ["h","CLÁUSULA 1 — OBJETO"],
 ["p","1.1. O CONTRATADO prestará ao CONTRATANTE o serviço de produção de ambientes, nas etapas de conceito, pré-produção e produção, com a finalidade de {finalidade}, nos seguintes ambientes: {ambientes}."],
 ["p","1.2. A produção compreende a curadoria, a reserva, o transporte combinado e a disposição de mobiliário, objetos decorativos, iluminação de apoio, tecidos e demais itens de ambientação, dentro do conceito aprovado pelo CONTRATANTE na forma da Cláusula 3."],
 ["p","1.3. Não estão incluídos: projetos estruturais, de arquitetura ou de engenharia; detalhamento de marcenaria executiva; obras e instalações; compra de mobiliário, flores ou folhagens; serviços de fotografia; e qualquer serviço não descrito nesta cláusula ou na proposta. Serviços adicionais dependem de orçamento e de aceite por escrito."],
 ["h","CLÁUSULA 2 — LOCAL, PRAZO E CRONOGRAMA"],
 ["p","2.1. A produção será executada em {endereco}, com início em {inicio} e duração estimada de {dias} de trabalho, com apoio de {ajudantes} ajudante(s), conforme a demanda."],
 ["p","2.2. A desmontagem e a devolução das peças emprestadas ocorrerão em {desmontagem}."],
 ["p","2.3. Os prazos dependem do envio, pelo CONTRATANTE, das informações e aprovações previstas neste contrato. Atrasos causados pelo CONTRATANTE ou por terceiros contratados por ele (obra inacabada, falta de acesso, falta de liberação do condomínio ou da organização da mostra) prorrogam os prazos pelo mesmo período, e os dias adicionais de trabalho serão cobrados conforme a Cláusula 4.5."],
 ["h","CLÁUSULA 3 — ETAPAS E APROVAÇÕES"],
 ["p","3.1. Conceito: o CONTRATADO apresentará a proposta de ambientação, com referências e lista preliminar de peças, em até {prazoConceito} dias após a assinatura. O CONTRATANTE terá {prazoAprovacao} dias para aprovar ou pedir ajustes. Estão incluídas {revisoes} rodada(s) de ajustes."],
 ["p","3.2. Pré-produção: após a aprovação do conceito, o CONTRATADO fará a seleção, a reserva e a logística das peças junto a lojas, marcas e parceiros."],
 ["p","3.3. Produção: montagem e organização estética no local, nas datas da Cláusula 2."],
 ["p","3.4. Aprovações e pedidos de ajuste podem ser feitos por e-mail ou WhatsApp e valem como manifestação por escrito."],
 ["h","CLÁUSULA 4 — VALOR E FORMA DE PAGAMENTO"],
 ["p","4.1. Pelos serviços, o CONTRATANTE pagará ao CONTRATADO {valor} ({valorExtenso}), da seguinte forma: {pagamento}."],
 ["p","4.2. Os pagamentos serão feitos por PIX (chave {pix}) ou transferência para conta de titularidade do CONTRATADO, que emitirá {comprovante} de cada pagamento."],
 ["p","4.3. O atraso no pagamento sujeita a parcela em atraso a multa de 2% (dois por cento), juros de 1% (um por cento) ao mês e correção monetária pelo IPCA, calculados dia a dia."],
 ["p","4.4. Despesas extras de produção não reembolsáveis (folhagens, fretes, embalagens, materiais de consumo, estacionamento) dependem de aprovação prévia do CONTRATANTE e serão reembolsadas em até 5 (cinco) dias úteis após a apresentação dos comprovantes. Despesas acima de {limite} por item exigem aprovação por escrito."],
 ["p","4.5. Cada dia adicional de trabalho além do previsto na Cláusula 2.1, por motivo não atribuível ao CONTRATADO, será cobrado à razão de {diaria} por dia."],
 ["h","CLÁUSULA 5 — OBRIGAÇÕES DO CONTRATANTE"],
 ["p","5.1. Fornecer plantas, projeto ou arquivo SketchUp, fotos e demais informações necessárias à produção."],
 ["p","5.2. Garantir acesso ao local, energia elétrica, limpeza e condições de trabalho nas datas combinadas, bem como as liberações do condomínio ou da organização da mostra (elevador, vaga para carga e descarga e horários)."],
 ["p","5.3. Zelar pelas peças emprestadas enquanto estiverem sob sua guarda, na forma da Cláusula 7."],
 ["p","5.4. Pagar as parcelas e os reembolsos nos prazos combinados."],
 ["h","CLÁUSULA 6 — OBRIGAÇÕES DO CONTRATADO"],
 ["p","6.1. Executar os serviços com técnica e cuidado, dentro do conceito aprovado."],
 ["p","6.2. Responder pelos atos de seus ajudantes e da equipe que contratar, sem qualquer vínculo empregatício destes com o CONTRATANTE."],
 ["p","6.3. Entregar ao CONTRATANTE, na montagem, o inventário das peças emprestadas (Anexo II), com a origem e o valor de reposição de cada uma, assinado pelas partes."],
 ["p","6.4. Manter sigilo sobre as informações pessoais do CONTRATANTE e sobre o imóvel."],
 ["h","CLÁUSULA 7 — PEÇAS EMPRESTADAS, COMPRAS E AVARIAS"],
 ["p","7.1. As peças cedidas por lojas, marcas e parceiros para a produção são emprestadas e serão devolvidas na data de desmontagem. A compra de qualquer peça pelo CONTRATANTE é feita diretamente com o fornecedor, que emite a nota fiscal e responde pela entrega e pela garantia do produto."],
 ["p","7.2. O CONTRATANTE responde pelo valor de reposição, conforme o inventário, das peças perdidas ou danificadas por ele, por seus familiares, funcionários, convidados, visitantes ou terceiros sob sua responsabilidade, ou enquanto as peças estiverem sob sua guarda."],
 ["p","7.3. O CONTRATADO responde pelos danos causados por ele ou por sua equipe durante o transporte, a montagem e a desmontagem."],
 ["p","7.4. Nenhuma das partes responde por caso fortuito ou força maior, nos termos do art. 393 do Código Civil. Para mostras e eventos, recomenda-se seguro das peças."],
 ["p","7.5. A conferência de entrada e de saída das peças será registrada com fotos e assinada no inventário."],
 ["h","CLÁUSULA 8 — CANCELAMENTO, REAGENDAMENTO E RESCISÃO"],
 ["p","8.1. Se o CONTRATANTE cancelar com mais de {diasCancel} dias de antecedência do início da produção, o CONTRATADO devolverá os valores pagos, descontados {retencao}% do valor total, referentes à reserva da agenda e ao conceito, e as despesas já feitas e comprovadas. Com menos de {diasCancel} dias, será devido o valor das etapas já executadas, limitado a {retencaoMax}% do valor total, mais as despesas comprovadas."],
 ["p","8.2. O reagendamento pedido pelo CONTRATANTE com mais de {diasCancel} dias de antecedência não gera multa e depende da agenda do CONTRATADO."],
 ["p","8.3. Se o CONTRATADO cancelar sem justa causa, devolverá integralmente os valores pagos em até 10 (dez) dias."],
 ["p","8.4. O descumprimento de qualquer cláusula, não corrigido em até 5 (cinco) dias após notificação por escrito, permite à parte prejudicada rescindir o contrato, pagando-se o que for devido até a data."],
 ["h","CLÁUSULA 9 — IMAGENS, CRÉDITOS E FOTOGRAFIAS"],
 ["p","9.1. O CONTRATANTE autoriza o CONTRATADO a usar imagens do ambiente produzido em portfólio, site e redes sociais, sem divulgar endereço, dados pessoais ou elementos que identifiquem o CONTRATANTE ou sua família, salvo autorização expressa."],
 ["p","9.2. Toda publicação de fotos ou materiais visuais do ambiente pelo CONTRATANTE deverá creditar a produção (Produção: Shylton Mavie, {instagram}) e o(a) fotógrafo(a)."],
 ["p","9.3. Quando houver sessão de fotos contratada pelo CONTRATANTE, ele enviará ao CONTRATADO as fotos em alta resolução em até {prazoFotos} dias após recebê-las e obterá do(a) fotógrafo(a) a autorização para uso em portfólio, com o devido crédito, nos termos da Lei nº 9.610/1998."],
 ["p","9.4. Se as fotos não forem enviadas no prazo, o CONTRATADO poderá, à sua escolha: (a) fotografar o ambiente em data combinada, com acesso garantido pelo CONTRATANTE; ou (b) cobrar multa de {multaFotos}% do valor deste contrato."],
 ["h","CLÁUSULA 10 — DADOS PESSOAIS"],
 ["p","10.1. Os dados pessoais das partes serão usados apenas para a execução deste contrato e para o cumprimento de obrigações legais, nos termos da Lei nº 13.709/2018 (LGPD), e guardados pelo prazo legal."],
 ["h","CLÁUSULA 11 — DISPOSIÇÕES GERAIS"],
 ["p","11.1. Este contrato vigora até a conclusão dos serviços e o cumprimento de todas as obrigações, inclusive as das Cláusulas 7 e 9."],
 ["p","11.2. Alterações só valem por escrito, em aditivo assinado pelas partes."],
 ["p","11.3. A tolerância de uma parte com o descumprimento da outra não significa renúncia nem novação."],
 ["p","11.4. As comunicações serão feitas aos e-mails indicados na qualificação das partes."],
 ["p","11.5. Este contrato será assinado eletronicamente, nos termos da Medida Provisória nº 2.200-2/2001, por plataforma que garanta a autoria e a integridade das assinaturas, o que dispensa testemunhas (art. 784, § 4º, do Código de Processo Civil)."],
 ["p","11.6. Fica eleito o foro da comarca de {foro}. Se o CONTRATANTE for consumidor pessoa física, poderá propor ação no foro do seu domicílio (art. 101, I, do Código de Defesa do Consumidor)."],
 ["p","E, por estarem de acordo, as partes assinam este contrato eletronicamente."],
 ["centro","{cidade}, {data}."],
 ["assin",""],
 ["h","ANEXO I — Proposta Comercial nº {proposta}"],
 ["anexo1",""],
 ["h","ANEXO II — Inventário de peças"],
 ["p","Preenchido e assinado na montagem: peça, fornecedor, quantidade, estado na entrada, valor de reposição e estado na saída."]
];
/* Anexo I: a proposta escolhida no contrato entra inteira, com os mesmos dados do PDF da proposta (pedido da Isys, 2026-11-09).
   Blocos: ["p",texto] parágrafo · ["sub",texto] subtítulo · ["li",texto] item de lista. O texto do usuário não passa por preencher(). */
function anexoI(ct){
  var p=ct.propostaId?S.Store.get("propostas",ct.propostaId):null;
  if(!p)return [["p",falta("proposta aprovada pelo CONTRATANTE: escolha a proposta no contrato")]];
  var cli=p.cliente||{},ambs=nomesAmbientes(p),dias=Math.max(1,Math.round(num(p.dias)||1)),aj=Math.max(1,Math.round(num(p.ajudantes)||1));
  var cap=function(s){s=String(s||"").trim().replace(/^[-–•]\s*/,"");return s.charAt(0).toUpperCase()+s.slice(1);};
  var obs=String(p.observacoes||"").split(/\n+/).map(cap).filter(Boolean),exc=cap(String(p.exclusoes||"").replace(/^Exclusões:\s*/i,""));
  var dt=String(p.data||p.criadaEm||"").slice(0,10);
  var l=[["p","**Cliente:** "+([cli.nome,cli.empresa].filter(Boolean).join(" · ")||"—")+(cli.codigo?" ("+cli.codigo+")":"")]];
  if(dt)l.push(["p","**Data da proposta:** "+S.dataBR(dt)]);
  l.push(["p","**Finalidade:** "+(S.FINALIDADES[p.finalidade]||"Produção de ambiente")+" · Produção de Ambiente"]);
  if(p.etapas)l.push(["p","**Etapas:** "+p.etapas]);
  l.push(["p","**Ambientes considerados na proposta:** "+(ambs.join(", ")||"—")]);
  l.push(["p","Apresentamos as condições para a produção de ambiente dos ambientes mencionados na proposta"+(p.contexto?" "+String(p.contexto).replace(/\.$/,""):"")+". O objetivo é "+(OBJETIVO[p.finalidade]||OBJETIVO.foto)+"."]);
  l.push(["sub","Escopo e metodologia"],["li","Produção completa de todos os ambientes da proposta."],["li","Organização estética dos elementos."],
    ["li","Prazo de execução: média de "+S.pad(dias)+" dia"+(dias>1?"s":"")+"."],["li","Logística: suporte operacional de "+aj+" ajudante"+(aj>1?"s":"")+" (dependendo da demanda)."]);
  if(exc)l.push(["p","**Exclusões:** "+exc]);
  l.push(["p","**Investimento:** "+S.brl(p.valor)+(p.tituloInvest?" · "+p.tituloInvest:"")]);
  if(p.pagamento)l.push(["p","**Forma de pagamento:** "+p.pagamento]);
  if(obs.length||p.creditos){l.push(["sub","Observações"]);obs.forEach(function(o){l.push(["li",o]);});if(p.creditos)l.push(["li",cap(p.creditos)]);}
  return l;
}
function preencher(t,ctx){return t.replace(/\{(\w+)\}/g,function(_,k){return ctx[k]!=null?ctx[k]:falta(k);});}
function htmlTexto(t){
  return esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(new RegExp(A+"(.+?)"+F,"g"),'<mark>[$1]</mark>');
}
/* Texto do contrato editado no próprio site (pedido da Isys, 2026-11-25). Fica em campos.texto (a área do cliente já recebe campos):
   lista de blocos {t:tipo, tpl:texto do modelo com {chaves}} — não mexido, segue os campos do formulário — ou {t, txt:texto escrito}
   (parágrafo editado ou novo; não se atualiza mais sozinho). Sem campos.texto vale o MODELO. Marca, assinaturas e Anexo I não se editam. */
var TXT_EDITAVEL={titulo:1,centro:1,h:1,p:1};
function textoContrato(ct){var l=ct&&ct.campos&&ct.campos.texto;return Array.isArray(l)&&l.length?l:null;}
function blocosContrato(ct,ctx){
  var l=textoContrato(ct)||MODELO.map(function(b){return {t:b[0],tpl:b[1]};});
  return l.map(function(b){var ed=b.txt!=null,s=ed?String(b.txt):preencher(String(b.tpl||""),ctx);
    if(b.t==="titulo"||b.t==="h")s=s.replace(/\*\*/g,""); /* título já sai em negrito */
    return {t:b.t,s:s,ed:ed,modelo:b.tpl!=null};});
}
/* lê o parágrafo editado na tela: negrito vira **…**, campo em falta volta a ⟦…⟧, o resto é texto simples */
function textoDoBloco(el){
  var s="";
  (function anda(n,neg){
    Array.prototype.forEach.call(n.childNodes,function(c){
      if(c.nodeType===3){s+=c.nodeValue;return;}
      if(c.nodeType!==1)return;
      if(c.tagName==="BR"){s+=" ";return;}
      if(c.tagName==="MARK"){s+=A+c.textContent.replace(/^\[|\]$/g,"")+F;return;}
      var b=!neg&&(c.tagName==="B"||c.tagName==="STRONG"||/^(bold|[6-9]00)$/.test(c.style&&c.style.fontWeight||""));
      if(b)s+="**";anda(c,neg||b);if(b)s+="**";
    });
  })(el,false);
  return s.replace(/ /g," ").replace(/\*\*(\s*)\*\*/g,"$1").replace(/\s+/g," ").trim();
}
function contratoHTML(ct,editar){
  var ctx=contexto(ct);
  return '<article class="folha'+(editar?' folha--editar':'')+'">'+blocosContrato(ct,ctx).map(function(b,i){
    var t=b.s,at=editar&&TXT_EDITAVEL[b.t]?' contenteditable="true" spellcheck="true" data-bl="'+i+'"'+(b.ed?' data-editado=""':''):'';
    if(b.t==="marca")return '<div class="marca">'+SIMB_V+'<span>'+esc(NOME)+'</span></div>';
    if(b.t==="titulo")return '<h1'+at+'>'+htmlTexto(t)+'</h1>';
    if(b.t==="centro")return '<p class="centro"'+at+'>'+htmlTexto(t)+'</p>';
    if(b.t==="h")return '<h2'+(/^ANEXO I —/.test(t)?' class="anexo"':'')+at+'>'+htmlTexto(t)+'</h2>';
    if(b.t==="assin")return '<div class="assin"><div><b>CONTRATANTE</b><span>'+htmlTexto(ctx.nomeCli)+'<br>'+htmlTexto(ctx.docCli)+'</span></div><div><b>CONTRATADO</b><span>'+htmlTexto(ctx.nomeK)+'<br>'+htmlTexto(ctx.cpfK)+'</span></div></div>';
    if(b.t==="anexo1")return anexoI(ct).map(function(a){
      if(a[0]==="sub")return '<p class="sub"><b>'+htmlTexto(a[1])+'</b></p>';
      if(a[0]==="li")return '<p class="li">'+htmlTexto(a[1])+'</p>';
      return '<p>'+htmlTexto(a[1])+'</p>';
    }).join("");
    return '<p'+at+'>'+htmlTexto(t)+'</p>';
  }).join("")+'</article>';
}
function faltando(ct){
  var ctx=contexto(ct),txt=blocosContrato(ct,ctx).map(function(b){return b.s;}).join(" ")+ctx.nomeCli+ctx.docCli+ctx.cpfK;
  var r=[],re=new RegExp(A+"(.+?)"+F,"g"),m;
  while((m=re.exec(txt))){if(r.indexOf(m[1])<0)r.push(m[1]);}
  return r;
}

/* ---------- .docx (Office Open XML, montado no navegador) ----------
   Tudo explícito no arquivo (pedido da Isys, 2026-11-16: fontes e espaçamento chegavam desconfigurados):
   • Arial em todo o texto, no estilo Normal, na tabela de fontes e em cada trecho: Word, Google Docs, Pages e celular abrem igual;
   • espaçamento (antes, depois e entrelinha 1,4, perto da tela) em cada parágrafo; configurações do Word atual
     (sem "modo de compatibilidade") e hifenização em português, como na tela, para o justificado não abrir buracos;
   • marca = imagem do símbolo e do nome em Josefin Sans 335, como na tela (a fonte não vem instalada e o Word trocava por uma serifada);
   • assinaturas lado a lado, como na tela. */
var W_NS='xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"',A_NS="http://schemas.openxmlformats.org/drawingml/2006/main",XML_CAB='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
var DFONTE='<w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:eastAsia="Arial" w:cs="Arial"/>',DLINHA=336;
function xesc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
/* ordem exigida pelo Word no rPr: rFonts, b, bCs, spacing, sz, szCs, highlight */
function rpr(o){var sz=o.sz||21;return DFONTE+(o.b?"<w:b/><w:bCs/>":"")+(o.ls?'<w:spacing w:val="'+o.ls+'"/>':"")+'<w:sz w:val="'+sz+'"/><w:szCs w:val="'+sz+'"/>'+(o.falta?'<w:highlight w:val="yellow"/>':"");}
function runs(t,o){
  o=o||{};var out="";
  t.split(/(\*\*.+?\*\*|⟦.+?⟧)/g).forEach(function(p){
    if(!p)return;
    var txt=p,r={b:o.b,sz:o.sz,ls:o.ls};
    if(/^\*\*.+\*\*$/.test(p)){txt=p.slice(2,-2);r.b=true;}
    else if(p.charAt(0)===A){txt="["+p.slice(1,-1)+"]";r.falta=true;}
    out+="<w:r><w:rPr>"+rpr(r)+'</w:rPr><w:t xml:space="preserve">'+xesc(txt)+"</w:t></w:r>";
  });
  return out;
}
function par(t,o){
  o=o||{};
  /* ordem exigida pelo Word no pPr: keepNext, pageBreakBefore, widowControl, pBdr, spacing, ind, jc */
  var ppr=(o.junto?"<w:keepNext/>":"")+(o.quebra?"<w:pageBreakBefore/>":"")+"<w:widowControl/>"+
    (o.borda?'<w:pBdr><w:top w:val="single" w:sz="6" w:space="6" w:color="1D1B19"/></w:pBdr>':"")+
    '<w:spacing w:before="'+(o.antes||0)+'" w:after="'+(o.depois!=null?o.depois:120)+'" w:line="'+(o.linha||DLINHA)+'" w:lineRule="auto"/>'+
    (o.ind?'<w:ind w:left="'+o.ind+'" w:hanging="'+o.ind+'"/>':"")+'<w:jc w:val="'+(o.jc||"left")+'"/>';
  return "<w:p><w:pPr>"+ppr+"</w:pPr>"+(o.pre||"")+(o.img||runs(t,o))+"</w:p>";
}
/* marca da tela (símbolo vazado + SHYLTON MAVIE em Josefin Sans 335, espaçamento .04em) desenhada em PNG, 4x para imprimir nítido */
function marcaPNG(){
  var k=4,fs=24*k,txt=NOME.toUpperCase(),fonte='335 '+fs+'px "Josefin Sans", Arial, sans-serif';
  var pronta=document.fonts&&document.fonts.load?document.fonts.load('335 '+fs+'px "Josefin Sans"',txt).catch(function(){}):Promise.resolve();
  return pronta.then(function(){
    var c=document.createElement("canvas"),g=c.getContext("2d");
    function letra(){g.font=fonte;if(!/josefin/i.test(g.font))g.font=fonte.replace("335","300");}
    letra();
    var ls=.04*fs,larg=[],tw=0;
    txt.split("").forEach(function(l){var w=g.measureText(l).width;larg.push(w);tw+=w+ls;});tw-=ls;
    var cap=g.measureText("H").actualBoundingBoxAscent||.75*fs,sh=.9*fs,sw=sh*96/148,gap=.5*fs;
    c.width=Math.ceil(sw+gap+tw)+2;c.height=Math.ceil(sh)+2;
    g=c.getContext("2d");g.fillStyle="#111111";
    g.save();g.translate(1,1);g.scale(sh/148,sh/148);
    g.fill(new Path2D("M48 0a36 36 0 1 1 0 72a36 36 0 1 1 0-72zM48 8a28 28 0 1 0 0 56a28 28 0 1 0 0-56z"),"evenodd");
    g.fillRect(0,80,96,8);g.fillRect(20,84,8,64);g.fillRect(68,84,8,64);g.restore();
    letra();g.textBaseline="alphabetic";
    var x=1+sw+gap,y=1+sh/2+cap/2;
    txt.split("").forEach(function(l,i){g.fillText(l,x,y);x+=larg[i]+ls;});
    var bin=atob(c.toDataURL("image/png").split(",")[1]),u=new Uint8Array(bin.length);
    for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
    return {png:u,w:c.width/k,h:c.height/k};
  }).catch(function(){return null;});
}
function imgMarca(m){
  var cx=Math.round(m.w*9525),cy=Math.round(m.h*9525),ext='cx="'+cx+'" cy="'+cy+'"';
  return '<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent '+ext+'/><wp:effectExtent l="0" t="0" r="0" b="0"/><wp:docPr id="1" name="Marca" descr="'+xesc(NOME)+'"/>'+
    '<wp:cNvGraphicFramePr><a:graphicFrameLocks xmlns:a="'+A_NS+'" noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic xmlns:a="'+A_NS+'"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">'+
    '<pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="1" name="marca.png" descr="'+xesc(NOME)+'"/><pic:cNvPicPr><a:picLocks noChangeAspect="1"/></pic:cNvPicPr></pic:nvPicPr>'+
    '<pic:blipFill><a:blip r:embed="rIdMarca"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext '+ext+'/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic>'+
    '</a:graphicData></a:graphic></wp:inline></w:drawing></w:r>';
}
function celAssin(rot,nome,doc){
  return '<w:tc><w:tcPr><w:tcW w:w="4535" w:type="dxa"/></w:tcPr>'+par("**"+rot+"**",{jc:"center",depois:0,junto:true})+
    par(nome,{jc:"center",antes:900,depois:0,borda:true,junto:true})+par(doc,{jc:"center",depois:0})+"</w:tc>";
}
var MARCADOR='<w:r><w:rPr>'+rpr({})+'</w:rPr><w:t>•</w:t><w:tab/></w:r>';
function documentoXML(ct,marca){
  var ctx=contexto(ct),corpo="",bl=blocosContrato(ct,ctx).map(function(x){return [x.t,x.s];}); /* texto editado no site vale aqui também */
  bl.forEach(function(b,i){
    var t=b[1];
    /* o fecho ("E, por estarem de acordo…") e a data vão para a página das assinaturas, nunca separados delas */
    if((bl[i+1]||[])[0]==="assin"||(bl[i+2]||[])[0]==="assin")corpo+=par(t,{jc:b[0]==="centro"?"center":"both",antes:b[0]==="centro"?120:0,depois:b[0]==="centro"?360:120,junto:true});
    else if(b[0]==="marca")corpo+=marca?par("",{img:imgMarca(marca),jc:"center",linha:240,depois:330}):par(NOME.toUpperCase(),{jc:"center",sz:36,ls:16,linha:240,depois:330}); /* centrada, como na tela */
    else if(b[0]==="titulo")corpo+=par("**"+t+"**",{jc:"center",sz:22,ls:6,depois:60});
    else if(b[0]==="centro")corpo+=par(t,{jc:"center",antes:120,depois:280});
    else if(b[0]==="h")corpo+=par("**"+t+"**",{ls:6,antes:/^ANEXO/.test(t)?360:280,depois:100,junto:true,quebra:/^ANEXO I —/.test(t)});
    else if(b[0]==="anexo1"){var an=anexoI(ct);an.forEach(function(a,i){
      if(a[0]==="sub")corpo+=par("**"+a[1]+"**",{antes:210,depois:60,junto:true});
      else if(a[0]==="li")corpo+=par(a[1],{ind:300,pre:MARCADOR,depois:an[i+1]&&an[i+1][0]==="li"?60:180});
      else corpo+=par(a[1],{jc:"both"});
    });}
    else if(b[0]==="assin")corpo+='<w:tbl><w:tblPr><w:tblW w:w="9070" w:type="dxa"/><w:jc w:val="center"/><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="280" w:type="dxa"/><w:right w:w="280" w:type="dxa"/></w:tblCellMar></w:tblPr>'+
      '<w:tblGrid><w:gridCol w:w="4535"/><w:gridCol w:w="4535"/></w:tblGrid><w:tr><w:trPr><w:cantSplit/></w:trPr>'+
      celAssin("CONTRATANTE",ctx.nomeCli,ctx.docCli)+celAssin("CONTRATADO",ctx.nomeK,ctx.cpfK)+"</w:tr></w:tbl>"+par("",{depois:0});
    else corpo+=par(t,{jc:"both"});
  });
  return XML_CAB+'<w:document '+W_NS+' xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"><w:body>'+corpo+
    '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1418" w:right="1418" w:bottom="1418" w:left="1418" w:header="709" w:footer="709" w:gutter="0"/></w:sectPr></w:body></w:document>';
}
var PP_PADRAO='<w:widowControl/><w:spacing w:before="0" w:after="120" w:line="'+DLINHA+'" w:lineRule="auto"/>',RP_PADRAO=DFONTE+'<w:sz w:val="21"/><w:szCs w:val="21"/><w:lang w:val="pt-BR" w:eastAsia="pt-BR" w:bidi="ar-SA"/>';
var ESTILOS=XML_CAB+'<w:styles '+W_NS+'><w:docDefaults><w:rPrDefault><w:rPr>'+RP_PADRAO+'</w:rPr></w:rPrDefault><w:pPrDefault><w:pPr>'+PP_PADRAO+'</w:pPr></w:pPrDefault></w:docDefaults>'+
  '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/><w:pPr>'+PP_PADRAO+'</w:pPr><w:rPr>'+RP_PADRAO+'</w:rPr></w:style>'+
  '<w:style w:type="character" w:default="1" w:styleId="DefaultParagraphFont"><w:name w:val="Default Paragraph Font"/><w:uiPriority w:val="1"/><w:semiHidden/><w:unhideWhenUsed/></w:style>'+
  '<w:style w:type="table" w:default="1" w:styleId="TableNormal"><w:name w:val="Normal Table"/><w:uiPriority w:val="99"/><w:semiHidden/><w:unhideWhenUsed/><w:tblPr><w:tblInd w:w="0" w:type="dxa"/><w:tblCellMar><w:top w:w="0" w:type="dxa"/><w:left w:w="108" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/><w:right w:w="108" w:type="dxa"/></w:tblCellMar></w:tblPr></w:style></w:styles>';
/* Word atual (modo 15) + hifenização automática (a língua pt-BR está no estilo) */
var CONFIG=XML_CAB+'<w:settings '+W_NS+'><w:zoom w:percent="100"/><w:defaultTabStop w:val="709"/><w:autoHyphenation/><w:consecutiveHyphenLimit w:val="2"/><w:hyphenationZone w:val="357"/><w:doNotHyphenateCaps/><w:characterSpacingControl w:val="doNotCompress"/>'+
  '<w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/><w:compatSetting w:name="overrideTableStyleFontSizeAndJustification" w:uri="http://schemas.microsoft.com/office/word" w:val="1"/><w:compatSetting w:name="enableOpenTypeFeatures" w:uri="http://schemas.microsoft.com/office/word" w:val="1"/><w:compatSetting w:name="doNotFlipMirrorIndents" w:uri="http://schemas.microsoft.com/office/word" w:val="1"/></w:compat>'+
  '<w:themeFontLang w:val="pt-BR"/><w:decimalSymbol w:val=","/><w:listSeparator w:val=";"/></w:settings>';
var FONTES_DOC=XML_CAB+'<w:fonts '+W_NS+'><w:font w:name="Arial"><w:panose1 w:val="020B0604020202020204"/><w:charset w:val="00"/><w:family w:val="swiss"/><w:pitch w:val="variable"/></w:font></w:fonts>';
var CT_W="application/vnd.openxmlformats-officedocument.wordprocessingml.";
var TIPOS=XML_CAB+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/>'+
  '<Override PartName="/word/document.xml" ContentType="'+CT_W+'document.main+xml"/><Override PartName="/word/styles.xml" ContentType="'+CT_W+'styles+xml"/><Override PartName="/word/settings.xml" ContentType="'+CT_W+'settings+xml"/><Override PartName="/word/fontTable.xml" ContentType="'+CT_W+'fontTable+xml"/></Types>';
var RELS=XML_CAB+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>';
function docRels(img){
  var R="http://schemas.openxmlformats.org/officeDocument/2006/relationships/";
  return XML_CAB+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="'+R+'styles" Target="styles.xml"/><Relationship Id="rId2" Type="'+R+'settings" Target="settings.xml"/><Relationship Id="rId3" Type="'+R+'fontTable" Target="fontTable.xml"/>'+
    (img?'<Relationship Id="rIdMarca" Type="'+R+'image" Target="media/marca.png"/>':"")+"</Relationships>";
}
var CRC=(function(){var t=new Uint32Array(256);for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0;}return t;})();
function crc32(u){var c=0xFFFFFFFF;for(var i=0;i<u.length;i++)c=CRC[(c^u[i])&0xFF]^(c>>>8);return (c^0xFFFFFFFF)>>>0;}
function zip(arqs){
  var enc=new TextEncoder(),partes=[],central=[],off=0,d=new Date();
  var tm=(d.getHours()<<11)|(d.getMinutes()<<5)|Math.floor(d.getSeconds()/2),dt=((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate();
  arqs.forEach(function(a){
    var nome=enc.encode(a[0]),dados=typeof a[1]==="string"?enc.encode(a[1]):a[1],crc=crc32(dados);
    var l=new DataView(new ArrayBuffer(30));
    l.setUint32(0,0x04034b50,true);l.setUint16(4,20,true);l.setUint16(6,0x0800,true);l.setUint16(8,0,true);l.setUint16(10,tm,true);l.setUint16(12,dt,true);
    l.setUint32(14,crc,true);l.setUint32(18,dados.length,true);l.setUint32(22,dados.length,true);l.setUint16(26,nome.length,true);l.setUint16(28,0,true);
    partes.push(new Uint8Array(l.buffer),nome,dados);
    var c=new DataView(new ArrayBuffer(46));
    c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(10,0,true);c.setUint16(12,tm,true);c.setUint16(14,dt,true);
    c.setUint32(16,crc,true);c.setUint32(20,dados.length,true);c.setUint32(24,dados.length,true);c.setUint16(28,nome.length,true);
    c.setUint16(30,0,true);c.setUint16(32,0,true);c.setUint16(34,0,true);c.setUint16(36,0,true);c.setUint32(38,0,true);c.setUint32(42,off,true);
    central.push(new Uint8Array(c.buffer),nome);
    off+=30+nome.length+dados.length;
  });
  var tam=central.reduce(function(s,u){return s+u.length;},0),e=new DataView(new ArrayBuffer(22));
  e.setUint32(0,0x06054b50,true);e.setUint16(4,0,true);e.setUint16(6,0,true);e.setUint16(8,arqs.length,true);e.setUint16(10,arqs.length,true);e.setUint32(12,tam,true);e.setUint32(16,off,true);e.setUint16(20,0,true);
  return new Blob(partes.concat(central,[new Uint8Array(e.buffer)]),{type:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"});
}
function partesDocx(ct,m){
  var a=[["[Content_Types].xml",TIPOS],["_rels/.rels",RELS],["word/document.xml",documentoXML(ct,m)],["word/_rels/document.xml.rels",docRels(!!m)],["word/styles.xml",ESTILOS],["word/settings.xml",CONFIG],["word/fontTable.xml",FONTES_DOC]];
  if(m)a.push(["word/media/marca.png",m.png]);
  return a;
}
function nomeContrato(ct,nomeCli){
  var cli=ct.clienteId?S.Store.get("clientes",ct.clienteId):null;
  return "Contrato "+(ct.num||"")+" - "+((cli&&cli.nome)||nomeCli||"cliente");
}
function contratoDocx(ct){
  return marcaPNG().then(function(m){return S.salvarArquivo(nomeContrato(ct)+".docx",zip(partesDocx(ct,m)));});
}
/* ---------- PDF do contrato (pedido da Isys, 2026-11-16) ----------
   A4 em vetor, igual à tela: o mesmo caminho do PDF da proposta (lerSlide/desenharSlide), com Lexend embutida,
   texto palavra por palavra e a marca em contorno. As páginas são montadas aqui, bloco a bloco, sem cortar parágrafo:
   título de cláusula nunca fica sozinho no pé da página; fecho, data e assinaturas sempre juntos; ANEXO I começa em página nova;
   número da página no rodapé. Falhou em vetor? Vai em imagem (×3). Falhou de novo? Quem chamou abre a impressão. */
function paginasContrato(ct,box){
  var fonte=document.createElement("div");fonte.innerHTML=contratoHTML(ct);
  var blocos=S.$$(".folha > *",fonte),pags=[],pg;
  function nova(){pg=document.createElement("article");pg.className="folha folha--pdf";box.appendChild(pg);pags.push(pg);}
  function cabe(el){return el.getBoundingClientRect().bottom<=pg.getBoundingClientRect().bottom-parseFloat(getComputedStyle(pg).paddingBottom)+.5;}
  nova();
  blocos.forEach(function(b){
    if(b.classList.contains("li")){var m=document.createElement("span");m.className="li__m";m.textContent="•";b.insertBefore(m,b.firstChild);} /* o "•" da tela é ::before, que não é lido */
    if(b.classList.contains("anexo")&&pg.children.length)nova();
    pg.appendChild(b);
    if(cabe(b)||pg.children.length===1)return;
    var levar=[b],ant,assin=b.classList.contains("assin");
    while((ant=levar[0].previousElementSibling)&&pg.children.length>levar.length+1&&(ant.tagName==="H2"||ant.classList.contains("sub")||(assin&&levar.length<3)))levar.unshift(ant);
    nova();levar.forEach(function(x){pg.appendChild(x);});
  });
  pags.forEach(function(p,i){var r=document.createElement("span");r.className="folha__pag";r.textContent=(i+1)+" / "+pags.length;p.appendChild(r);});
  return pags;
}
function contratoPDF(ct,nomeCli){
  var aviso=document.createElement("div");aviso.className="gerando";aviso.textContent="Gerando o PDF do contrato…";
  var box=document.createElement("div");box.className="ct-render";
  document.body.appendChild(box);document.body.appendChild(aviso);
  function fim(){box.remove();aviso.remove();}
  var nome=nomeContrato(ct,nomeCli),fs=document.fonts;
  return carregar(JSPDF)
    .then(function(){return fs?Promise.all(['300 13px "Lexend"','600 13px "Lexend"','335 24px "Josefin Sans"'].map(function(f){return fs.load(f).catch(function(){});})).then(function(){return fs.ready;}):null;})
    .then(function(){
      var pags=paginasContrato(ct,box);
      return pdfVetor(pags,nome,A4).catch(function(e){if(window.console)console.warn("PDF do contrato em vetor falhou; indo em imagem.",e);return pdfImagem(pags,A4);});
    })
    .then(function(blob){fim();return S.salvarArquivo(nome+".pdf",blob);},function(e){fim();throw e;});
}

/* ================= ORÇAMENTOS DAS LOJAS: leitura e resumo para o cliente (pedido da Isys, 2026-11-23) =================
   Ler: o PDF do orçamento é aberto pelo pdf.js aqui mesmo no navegador (o arquivo não vai para nenhum outro lugar).
   Cada linha com valor em reais vira um item: descrição + o último valor da linha (costuma ser o total do item).
   Linhas de total, desconto e frete ficam à parte; desconto e frete entram como itens quando fecham com o total.
   Categoria pelas palavras do item (lençol → Roupa de cama…); sem pista, pela categoria do parceiro; senão "Outros".
   É ponto de partida: o adm confere na produção. Foto ou PDF escaneado não tem texto: os itens são digitados.
   O leitor (pdf.worker) é carregado como script conferido (SRI) e roda na própria página: sem worker de fora, sem eval.
   Resumo: PDF A4 pelo mesmo caminho do contrato (vetor; imagem como plano B): total, por categoria, por loja e itens. Sem RT. */
var PDFJS="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",PDFJS_W="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
SRI[PDFJS]="sha384-/1qUCSGwTur9vjf/z9lmu/eCUYbpOTgSjmpbMQZ1/CtX2v/WcAIKqRv+U1DUCG6e";
SRI[PDFJS_W]="sha384-SnzOobpRMLXZ52iJvZm/C0fYw0OQemTXzTjIsdsfMcrCtCEe9qgzxTd3RSklO5x2";
var CATS_ORC=["Roupa de cama","Banho","Mesa posta","Almofadas e mantas","Tapetes","Cortinas","Quadros e obras de arte","Objetos","Livros","Folhagens e flores","Móveis","Iluminação","Outros","Frete e entrega","Desconto"];
var CAT_DO_PARC={folhagem:"Folhagens e flores",moveis:"Móveis",decoracao:"Objetos",arte:"Quadros e obras de arte",especiais:"Objetos"};
var REGRAS_CAT=[ /* a ordem importa: "toalha de mesa" é Mesa posta antes de "toalha" ser Banho; "vaso com planta" é Folhagem antes de "vaso" ser Objeto */
  ["Mesa posta",/toalha de mesa|jogo americano|\bamericanos?\b|guardanapo|sousplat|souplat|trilho de mesa|\bpratos?\b|\btacas?\b|\bcopos?\b|talher|\bgarfos?\b|\bfacas?\b|colher|travessa|xicara|caneca|\blouca|porcelana|\bjarras?\b|petisqueira|saleiro|tigela|sobremesa|\bbowls?\b/],
  ["Banho",/toalha|roupao|tapete de banho|piso de banho|saboneteira|porta ?escova|dispenser/],
  ["Roupa de cama",/lencol|lencois|fronha|edredo|duvet|colcha|cobre ?leito|porta ?travesseiro|saia de cama|jogo de cama|travesseiro|protetor de colchao|peseira|cobertor|\bpillow/],
  ["Almofadas e mantas",/almofada|\bmantas?\b|\bxales?\b|pelego|\bthrow/],
  ["Tapetes",/tapete|passadeira/],
  ["Cortinas",/cortina|persiana|\bvarao|\bvoil|blackout/],
  ["Quadros e obras de arte",/quadro|gravura|pintura|\btelas?\b|fotografia|moldura|\bobras?\b|litografia|serigrafia|aquarela|poster|\bprint\b/],
  ["Folhagens e flores",/planta|folhage|\bfolhas?\b|arranjo|\bflor\b|\bflores\b|orquidea|costela|palmeira|\bgalhos?\b|\bramos?\b|buque|suculenta|cacto|ficus|jiboia|samambaia|bromelia|zamioculca|\bmusgo|substrato/],
  ["Livros",/\blivros?\b|revista/],
  ["Iluminação",/luminaria|abajur|pendente|lustre|lampada|arandela|\bspots?\b|plafon|fita de led/],
  ["Móveis",/poltrona|cadeira|\bsofas?\b|aparador|comoda|criado|cabeceira|\bracks?\b|estante|\bpuffs?\b|\bpufes?\b|buffet|\bbufe|chaise|\bbancos?\b|banqueta|\bmesas?\b|escrivaninha|\bcamas?\b|armario|prateleira|\bnichos?\b|console|carrinho/],
  ["Objetos",/\bvasos?\b|cachepo|bandeja|escultura|objeto|\bcest[oa]s?\b|caixa|castica|\bvelas?\b|difusor|espelho|relogio|porta ?retrato|decorativ|enfeite|ceramica|\bvidros?\b|incensario|\bbolas?\b/]
];
function catItem(t,padrao){
  var s=" "+S.normal(t).replace(/[^a-z0-9]+/g," ")+" ";
  for(var i=0;i<REGRAS_CAT.length;i++)if(REGRAS_CAT[i][1].test(s))return REGRAS_CAT[i][0];
  return padrao||"Outros";
}
function leitorPDF(){
  return carregar(PDFJS).then(function(){return carregar(PDFJS_W);}).then(function(){
    var L=window.pdfjsLib;if(!L)throw new Error("leitor de PDF");
    L.GlobalWorkerOptions.workerSrc=PDFJS_W; /* exigido pela biblioteca; com o pdfjsWorker já na página ela não cria worker */
    return L;
  });
}
/* Texto da página em linhas: junta os pedaços com a mesma altura (y), da esquerda para a direita */
function linhasPagina(items){
  var its=items.filter(function(i){return i.str&&/\S/.test(i.str);}).map(function(i){var t=i.transform;return {s:i.str,x:t[4],y:t[5],w:i.width||0,h:Math.abs(t[3])||i.height||8};});
  its.sort(function(a,b){return b.y-a.y||a.x-b.x;});
  var ls=[];
  its.forEach(function(i){var l=ls[ls.length-1];if(l&&Math.abs(l.y-i.y)<=Math.max(2,Math.min(l.h,i.h)*.5))l.its.push(i);else ls.push({y:i.y,h:i.h,its:[i]});});
  return ls.map(function(l){
    l.its.sort(function(a,b){return a.x-b.x;});
    var t="",fim=null;
    l.its.forEach(function(i){if(fim!==null&&i.x-fim>i.h*.12)t+=" ";t+=i.s;fim=i.x+i.w;});
    return t.replace(/\s+/g," ").trim();
  });
}
function linhasPDF(buf){
  return leitorPDF().then(function(L){return L.getDocument({data:new Uint8Array(buf),isEvalSupported:false,disableFontFace:true,verbosity:0}).promise;}).then(function(doc){
    var out=[],p=Promise.resolve();
    for(var n=1;n<=Math.min(doc.numPages,30);n++)(function(n){
      p=p.then(function(){return doc.getPage(n);}).then(function(pg){return pg.getTextContent();}).then(function(tc){out.push.apply(out,linhasPagina(tc.items));});
    })(n);
    return p.then(function(){doc.destroy();return out;});
  });
}
var RX_VAL=/-?(?:R\$\s?)?\d{1,3}(?:\.\d{3})+,\d{2}(?![\d%])|-?(?:R\$\s?)?\d+,\d{2}(?![\d%])/g;
var RX_TOT=/\b(sub ?total|total|valor a pagar|a pagar|valor do pedido|valor do orcamento)\b/;
var RX_DESCONTO=/\b(descontos?|abatimento|desc)\b/;
var RX_FRETE=/\b(frete|entrega|transporte)\b/;
var RX_FORA=/\b(parcelas?|sinal|troco|pagamento|pago|vencimento|juros|icms|ipi|iss|impostos?|tributos?|saldo|credito|cartao|pix|boleto|cnpj|cpf|cep|telefone|fone|validade|emissao|aliquota|cashback|comissao|rt|reserva tecnica|vezes|sem juros)\b|\d ?x de\b/;
function valorBR(s){var v=parseFloat(String(s).replace(/[^\d,]/g,"").replace(",","."))||0;return /^\s*-/.test(s)?-v:v;}
function letras(s){return (String(s).match(/[A-Za-zÀ-ÿ]/g)||[]).length;}
function r2(v){return Math.round(v*100)/100;}
function limparDesc(l,vals){
  for(var i=vals.length-1;i>=0;i--)l=l.slice(0,vals[i].index)+" "+l.slice(vals[i].index+vals[i][0].length);
  var tk=l.replace(/R\$/g," ").split(/\s+/).filter(Boolean);
  /* tira código e número do item no começo e quantidade/unidade no fim; número no meio do nome fica ("percal 400 fios") */
  function sobra(t){return /^\d+([.,]\d+)?%?$/.test(t)||/^\d{1,2}\/\d{1,2}(\/\d{2,4})?$/.test(t)||/^(un|und|unid|pc|pç|pcs|cx|kg|mt|mts|m|m2|m²|x|×|qtd|qtde|=|\*|-|–|\|)\.?$/i.test(t);}
  while(tk.length&&(sobra(tk[0])||/\d/.test(tk[0])&&/^#?[A-Z0-9][A-Z0-9.\-\/]*$/i.test(tk[0])&&!/[a-zà-ÿ]{3}/.test(tk[0])))tk.shift();
  while(tk.length&&sobra(tk[tk.length-1]))tk.pop();
  return tk.join(" ").replace(/^[\s\-–—|:;,.]+|[\s\-–—|:;,]+$/g,"");
}
/* Quantidade da linha (2026-12-04, pedido da Isys: itens iguais com quantidade). Com 2 valores (unitário e total), vale o
   número da linha que fecha a conta (7 × 10,00 = 70,00); com 1 valor, o número junto de "x", "un", "pç" ou "qtd" (o valor
   é o total). Sem isso, 1 unidade. */
function qtdLinha(l,vals,v){
  var resto=l,i;for(i=vals.length-1;i>=0;i--)resto=resto.slice(0,vals[i].index)+" "+resto.slice(vals[i].index+vals[i][0].length);
  if(vals.length>=2){
    var u=Math.abs(valorBR(vals[vals.length-2][0])),t=Math.abs(v),k=u>0?Math.round(t/u):0;
    if(k>=1&&k<=999&&Math.abs(k*u-t)<.05){
      if(k===1)return {qtd:1,unit:v<0?-u:u};
      var ints=(resto.match(/(^|[^\d.,\/])(\d{1,3})(?![\d.,\/%])/g)||[]).map(function(s){return +s.replace(/\D/g,"");});
      if(ints.indexOf(k)>=0||(vals.length>=3&&Math.abs(Math.abs(valorBR(vals[vals.length-3][0]))-k)<.001))return {qtd:k,unit:v<0?-u:u}; /* "7,00 UN" também */
    }
  }
  var m=resto.match(/(?:^|\s)(\d{1,3})\s*(?:x|×|un|und|unid|unidades?|p[cç]s?|pe[cç]as?)\.?(?=\s|$)/i)||resto.match(/\b(?:qtd|qtde|quant|quantidade)\.?:?\s*(\d{1,3})\b/i)||resto.match(/(?:^|\s)[x×]\s*(\d{1,3})(?=\s|$)/i);
  if(m){var q=+m[1];if(q>1&&q<=999)return {qtd:q,unit:r2(v/q)};}
  return {qtd:1,unit:v};
}
function lerTextoOrc(linhas,padrao){
  var itens=[],totais=[],desconto=0,frete=0,ant="";
  linhas.forEach(function(l){
    var vals=[],m;RX_VAL.lastIndex=0;
    while((m=RX_VAL.exec(l))){var c=l.charAt(m.index-1);if(c&&/[\d.,]/.test(c))continue;vals.push(m);}
    if(!vals.length){ant=l;return;}
    var n=" "+S.normal(l).replace(/[^a-z0-9]+/g," ")+" ",v=valorBR(vals[vals.length-1][0]),d=limparDesc(l,vals);
    if(RX_TOT.test(n)){totais.push({v:Math.abs(v),sub:/sub ?total/.test(n),fino:/total (geral|do pedido|do orcamento|liquido|final|a pagar)|valor total/.test(n)});ant="";return;}
    if(RX_DESCONTO.test(n)){desconto+=Math.abs(v);ant="";return;}
    if(RX_FRETE.test(n)&&d.split(" ").length<=4){frete+=Math.abs(v);ant="";return;}
    if(RX_FORA.test(n)||(/\bentrada\b/.test(n)&&!/\b(mesa|aparador|tapete|capacho|hall|banco)\b/.test(n))){ant="";return;}
    if(letras(d)<3&&letras(ant)>=3&&!RX_FORA.test(" "+S.normal(ant)+" "))d=limparDesc(ant,[]); /* nome do item na linha de cima */
    ant="";
    if(letras(d)<3||!v)return;
    var q=qtdLinha(l,vals,v);
    if(q.qtd>1)d=d.replace(new RegExp("(^|\\s)"+q.qtd+"\\s*(x|×|un|und|unid|unidades?|p[cç]s?|pe[cç]as?)\\.?(?=\\s|$)","i")," ").replace(/\s[·|\-–]\s/g," ").replace(/\s{2,}/g," ").replace(/[\s·|\-–]+$/,"").trim(); /* "6 ×" sai do nome */
    itens.push({desc:d.slice(0,120),cat:catItem(d,padrao),qtd:q.qtd,unit:r2(q.unit),valor:r2(v)});
  });
  /* itens iguais (mesmo nome e mesmo valor unitário) viram uma linha com a quantidade somada */
  var juntos=[],porNome={};
  itens.forEach(function(it){var k=S.normal(it.desc)+"|"+it.unit;if(porNome[k]){porNome[k].qtd+=it.qtd;porNome[k].valor=r2(porNome[k].valor+it.valor);}else{porNome[k]=it;juntos.push(it);}});
  itens=juntos;
  var fin=totais.filter(function(t){return t.fino&&!t.sub;}),cheio=totais.filter(function(t){return !t.sub;});
  var total=(fin.length?fin:cheio.length?cheio:totais).reduce(function(s,t){return Math.max(s,t.v);},0);
  var soma=itens.reduce(function(s,i){return s+i.valor;},0),aj=[frete,desconto];
  if(total&&(frete||desconto))aj=[[frete,desconto],[0,desconto],[frete,0]].filter(function(c){return (c[0]||c[1])&&Math.abs(soma+c[0]-c[1]-total)<.05;})[0]||[0,0];
  if(aj[0])itens.push({desc:"Frete",cat:"Frete e entrega",qtd:1,unit:r2(aj[0]),valor:r2(aj[0])});
  if(aj[1])itens.push({desc:"Desconto",cat:"Desconto",qtd:1,unit:-r2(aj[1]),valor:-r2(aj[1])});
  return {itens:itens,total:r2(total),linhas:linhas.length};
}
function lerOrcamento(buf,padrao){return linhasPDF(buf).then(function(l){return lerTextoOrc(l,padrao);});}

function brlRes(v){v=r2(v);return (v<0?"− ":"")+"R$ "+S.fmtValor(Math.abs(v));}
function dataExt(iso){var p=String(iso||"").split("-").map(Number);return p.length<3||!p[0]?"":p[2]+" de "+S.MESES[p[1]-1]+" de "+p[0];}
function posCat(c){var i=CATS_ORC.indexOf(c);return i<0?CATS_ORC.indexOf("Outros")-.5:i;}
/* r: {titulo, cliente, data, escolhidas, lojas:[{nome, itens:[{desc, cat, qtd, unit, valor}]}]} — a mesma loja em duas linhas vira uma.
   escolhidas (2026-12-04): "Orçamento das peças escolhidas" pelo cliente, em vez do resumo de tudo o que as lojas orçaram. */
function resumoHTML(r){
  var por={},lojas=[];
  (r.lojas||[]).forEach(function(l){
    var k=S.normal(l.nome)||"loja",its=(l.itens||[]).filter(function(i){return num(i.valor);}).map(function(i){var q=Math.max(1,Math.round(num(i.qtd)||1));return {desc:String(i.desc||"").trim()||"Item",cat:String(i.cat||"").trim()||"Outros",qtd:q,unit:num(i.unit)||num(i.valor)/q,valor:num(i.valor)};});
    if(!its.length)return;
    if(!por[k]){por[k]={nome:l.nome||"Loja",itens:[]};lojas.push(por[k]);}
    por[k].itens=por[k].itens.concat(its);
  });
  var cats={},nIt=0,total=0;
  lojas.forEach(function(l){l.total=0;l.cats=[];l.itens.forEach(function(i){
    var ajuste=i.cat==="Frete e entrega"||i.cat==="Desconto"; /* não são itens: não contam nem entram na lista do que a loja forneceu */
    l.total+=i.valor;cats[i.cat]=(cats[i.cat]||0)+i.valor;if(!ajuste){nIt+=i.qtd;if(l.cats.indexOf(i.cat)<0)l.cats.push(i.cat);}
  });total+=l.total;l.cats.sort(function(a,b){return posCat(a)-posCat(b);});});
  var ordem=Object.keys(cats).sort(function(a,b){return posCat(a)-posCat(b)||a.localeCompare(b,"pt-BR");});
  function lin(a,b,cl){return '<div class="rs-lin'+(cl?" "+cl:"")+'">'+a+'<span class="rs-v">'+b+'</span></div>';}
  var pc=r.escolhidas?[" peça"," peças"]:[" item"," itens"];
  return '<div class="marca">'+SIMB_V+'<span>'+esc(NOME)+'</span></div>'+
    '<h1>'+(r.escolhidas?"ORÇAMENTO DAS PEÇAS ESCOLHIDAS":"RESUMO DOS ORÇAMENTOS")+'</h1>'+
    '<p class="centro">'+[r.titulo,r.cliente?"Cliente: "+r.cliente:"",dataExt(r.data)].filter(Boolean).map(esc).join("<br>")+'</p>'+
    '<div class="rs-total"><span class="rs-rot">TOTAL</span><b>'+brlRes(total)+'</b><small>'+lojas.length+(lojas.length>1?" lojas":" loja")+' · '+nIt+(nIt>1?pc[1]:pc[0])+'</small></div>'+
    '<h2>POR CATEGORIA</h2>'+ordem.map(function(c){return lin('<span>'+esc(c)+'</span>',brlRes(cats[c]));}).join("")+
    '<h2>POR LOJA</h2>'+lojas.map(function(l){return lin('<span>'+esc(l.nome)+'<small>'+esc(l.cats.join(", "))+'</small></span>',brlRes(l.total));}).join("")+
    lin('<span>Total</span>',brlRes(total),"rs-lin--tot")+
    '<h2>ITENS DE CADA LOJA</h2>'+
    lojas.map(function(l){
      return '<h3 class="rs-loja"><span>'+esc(l.nome)+'</span><span>'+brlRes(l.total)+'</span></h3>'+
        l.itens.map(function(i){return lin('<span>'+esc(i.desc)+'</span><span class="rs-cat">'+(i.qtd>1?esc(i.qtd+" × "+brlRes(i.unit))+" · ":"")+esc(i.cat)+'</span>',brlRes(i.valor),"rs-lin--it");}).join("");
    }).join("")+
    '<p class="rs-nota">'+(r.escolhidas?"Peças escolhidas pelo cliente, com os valores dos orçamentos de cada loja.":"Valores conforme os orçamentos de cada loja.")+'</p>';
}
/* Páginas A4 bloco a bloco, como o contrato: título nunca fica sozinho no pé; a loja que continua na página seguinte repete o nome */
function paginasResumo(html,box){
  var fonte=document.createElement("div");fonte.innerHTML='<article class="folha">'+html+'</article>';
  var blocos=S.$$(".folha > *",fonte),pags=[],pg,loja=null;
  function nova(){pg=document.createElement("article");pg.className="folha folha--pdf";box.appendChild(pg);pags.push(pg);}
  function cabe(el){return el.getBoundingClientRect().bottom<=pg.getBoundingClientRect().bottom-parseFloat(getComputedStyle(pg).paddingBottom)+.5;}
  nova();
  blocos.forEach(function(b){
    if(b.classList.contains("rs-loja"))loja=b;else if(b.tagName==="H2")loja=null;
    pg.appendChild(b);
    if(cabe(b)||pg.children.length===1)return;
    var levar=[b],ant;
    while((ant=levar[0].previousElementSibling)&&(ant.tagName==="H2"||ant.tagName==="H3")&&pg.children.length>levar.length+1)levar.unshift(ant);
    nova();
    if(loja&&levar[0].classList.contains("rs-lin--it")){var c=loja.cloneNode(true);c.firstChild.textContent+=" (continuação)";pg.appendChild(c);}
    levar.forEach(function(x){pg.appendChild(x);});
  });
  pags.forEach(function(p,i){var r=document.createElement("span");r.className="folha__pag";r.textContent=(i+1)+" / "+pags.length;p.appendChild(r);});
  return pags;
}
function resumoOrcPDF(r){
  var nome=String(r.cliente||r.titulo||"Produção").toUpperCase()+(r.escolhidas?" - ORÇAMENTO DAS PEÇAS ESCOLHIDAS":" - RESUMO DOS ORÇAMENTOS")+" - SHYLTON MAVIE - "+String(r.data||S.hoje()).split("-").reverse().join("");
  return folhasPDF(resumoHTML(r),nome,r.escolhidas?"Gerando o orçamento das peças escolhidas…":"Gerando o resumo dos orçamentos…");
}
/* Folhas A4 (resumo dos orçamentos, programação): html em blocos → páginas → PDF em vetor (ou imagem) → baixar */
function folhasPDF(html,nome,txt){
  var aviso=document.createElement("div");aviso.className="gerando";aviso.textContent=txt;
  var box=document.createElement("div");box.className="ct-render";
  document.body.appendChild(box);document.body.appendChild(aviso);
  function fim(){box.remove();aviso.remove();}
  var fs=document.fonts;
  return carregar(JSPDF)
    .then(function(){return fs?Promise.all(['300 13px "Lexend"','400 13px "Lexend"','600 13px "Lexend"','300 11px "Lexend Exa"','335 24px "Josefin Sans"'].map(function(f){return fs.load(f).catch(function(){});})).then(function(){return fs.ready;}):null;})
    .then(function(){
      var pags=paginasResumo(html,box);
      return pdfVetor(pags,nome,A4).catch(function(e){if(window.console)console.warn("PDF em vetor falhou; indo em imagem.",e);return pdfImagem(pags,A4);});
    })
    .then(function(blob){fim();return S.salvarArquivo(nome+".pdf",blob);},function(e){fim();throw e;});
}
/* Programação da produção (2026-12-04, pedido da Isys): dias da produção e entrega/retirada das peças de cada loja, por data.
   p: {titulo, local, dataInicio, dataFim, hora, parceiros:[{nome, papel, entrega:{data,hora,resp,quem}, retirada:{…}}]} — o formato da área do cliente.
   Volta {dias:[{data, evs}], semData:[evs]}; ev = {tipo: entrega|producao|retirada, titulo, sub, hora, quem}. No mesmo dia: entrega, produção, retirada. */
var DIAS_EXT=["domingo","segunda-feira","terça-feira","quarta-feira","quinta-feira","sexta-feira","sábado"];
function isoDia(d){return d.getFullYear()+"-"+S.pad(d.getMonth()+1)+"-"+S.pad(d.getDate());}
function dataDe(iso){var p=String(iso||"").split("-").map(Number);return p.length<3||!p[0]?null:new Date(p[0],p[1]-1,p[2]);}
function respLogi(o){var q=o&&o.quem?": "+o.quem:"";return o&&o.resp==="loja"?"Pessoa da loja"+q:o&&o.resp==="equipe"?"Equipe Shylton Mavie"+q:"Responsável a combinar";}
function progEventos(p){
  var evs=[],ORD={entrega:0,producao:1,retirada:2};
  (p.parceiros||[]).forEach(function(x){
    [["entrega","Entrega"],["retirada","Retirada"]].forEach(function(g){var o=x[g[0]]||{};
      evs.push({tipo:g[0],data:o.data||"",hora:o.hora||"",titulo:g[1]+" · "+(x.nome||"Loja"),sub:x.papel||"",quem:respLogi(o)});});
  });
  var ini=dataDe(p.dataInicio),fim=dataDe(p.dataFim);
  if(ini){
    if(!fim||fim<ini)fim=ini;
    var n=Math.min(60,Math.round((fim-ini)/864e5)+1);
    for(var k=0;k<n;k++){var d=new Date(ini.getFullYear(),ini.getMonth(),ini.getDate()+k);
      evs.push({tipo:"producao",data:isoDia(d),hora:p.hora||"",titulo:"Produção"+(n>1?" · dia "+(k+1)+" de "+n:""),sub:p.local||"",quem:p.hora?"Chegada da equipe às "+p.hora:"Horário de chegada a combinar"});}
  }else evs.push({tipo:"producao",data:"",hora:"",titulo:"Produção",sub:p.local||"",quem:"Data a combinar"});
  evs.sort(function(a,b){return a.data.localeCompare(b.data)||ORD[a.tipo]-ORD[b.tipo]||(a.hora||"99").localeCompare(b.hora||"99")||a.titulo.localeCompare(b.titulo,"pt-BR");});
  var dias=[],por={};
  evs.forEach(function(e){if(!e.data)return;if(!por[e.data]){por[e.data]={data:e.data,evs:[]};dias.push(por[e.data]);}por[e.data].evs.push(e);});
  return {dias:dias,semData:evs.filter(function(e){return !e.data;})};
}
function diaExt(iso){var d=dataDe(iso);return d?DIAS_EXT[d.getDay()]+", "+d.getDate()+" de "+S.MESES[d.getMonth()]:"";}
/* r: {titulo, cliente, data, prog: p da programação} */
function programacaoHTML(r){
  var pr=r.prog||{},g=progEventos(pr);
  function ev(e){return '<div class="rs-lin rs-lin--it pg-ev pg-ev--'+e.tipo+'"><span>'+esc(e.titulo)+'</span><span class="rs-cat">'+esc([e.sub,e.tipo==="producao"?"":e.quem].filter(Boolean).join(" · "))+'</span><span class="rs-v">'+esc(e.hora||(e.tipo==="producao"?"":"a combinar"))+'</span></div>';}
  var ini=pr.dataInicio?S.dataBR(pr.dataInicio):"",fim=pr.dataFim&&pr.dataFim!==pr.dataInicio?S.dataBR(pr.dataFim):"";
  return '<div class="marca">'+SIMB_V+'<span>'+esc(NOME)+'</span></div>'+
    '<h1>PROGRAMAÇÃO DA PRODUÇÃO</h1>'+
    '<p class="centro">'+[pr.titulo||r.titulo,r.cliente?"Cliente: "+r.cliente:"",pr.local?"Local: "+pr.local:""].filter(Boolean).map(esc).join("<br>")+'</p>'+
    '<div class="rs-total"><span class="rs-rot">PRODUÇÃO</span><b>'+esc(ini?(fim?ini.slice(0,5)+" a "+fim:ini):"Data a combinar")+'</b><small>'+esc(pr.hora?"Chegada da equipe às "+pr.hora:"Horário de chegada a combinar")+'</small></div>'+
    g.dias.map(function(d){return '<h2>'+esc(diaExt(d.data).toUpperCase())+'</h2>'+d.evs.map(ev).join("");}).join("")+
    (g.semData.length?'<h2>A COMBINAR</h2>'+g.semData.map(ev).join(""):'')+
    '<p class="rs-nota">Programação de '+esc(dataExt(r.data||S.hoje()))+'. Se algo mudar, a programação atualizada fica na área do cliente.</p>';
}
function programacaoPDF(r){
  var nome=String(r.cliente||r.titulo||"Produção").toUpperCase()+" - PROGRAMAÇÃO DA PRODUÇÃO - SHYLTON MAVIE - "+String(r.data||S.hoje()).split("-").reverse().join("");
  return folhasPDF(programacaoHTML(r),nome,"Gerando a programação…");
}
/* Recibo de pagamento em PDF (2026-12-17, pedido da Isys): o mesmo texto do recibo por e-mail, para baixar e enviar.
   r = {num, valor, de, docDe, referente ("ao sinal do contrato nº…"), forma, data (iso do pagamento), cidade, pj, emitente, docEmitente} */
function reciboHTML(r){
  var d=r.data||S.hoje();
  return '<div class="marca">'+SIMB_V+'<span>'+esc(NOME)+'</span></div>'+
    '<h1>RECIBO DE PAGAMENTO</h1>'+
    '<p class="centro">Recibo nº '+esc(r.num)+'</p>'+
    '<div class="rs-total"><span class="rs-rot">VALOR RECEBIDO</span><b>'+brlRes(r.valor)+'</b><small>'+esc("Pagamento por "+(r.forma||"PIX"))+'</small></div>'+
    '<p>'+(r.pj?"Recebemos":"Recebi")+' de <b>'+esc(r.de||"—")+'</b>'+(r.docDe?", "+esc(r.docDe):"")+', a importância de <b>'+esc(S.brl(r.valor))+'</b> ('+esc(S.extenso(r.valor))+'), referente '+esc(r.referente)+', paga por '+esc(r.forma||"PIX")+' em '+esc(S.dataBR(d))+'.</p>'+
    '<p>'+esc((r.cidade?r.cidade+", ":"")+S.dataExtenso(d))+'.</p>'+
    '<div class="assin assin--um"><div><span>'+esc(r.emitente||NOME)+(r.docEmitente?'<br>'+esc(r.docEmitente):'')+'</span></div></div>'+
    '<p class="rs-nota">Recibo emitido eletronicamente; vale como comprovante de pagamento.</p>';
}
function reciboPDF(r){
  var nome=String(r.de||"Cliente").toUpperCase()+" - RECIBO "+r.num+" - SHYLTON MAVIE - "+String(r.data||S.hoje()).split("-").reverse().join("");
  return folhasPDF(reciboHTML(r),nome,"Gerando o recibo…");
}

/* ================= REVISÃO JURÍDICA DO CONTRATO BASE ================= */
var REVISAO=[
 {t:"Partes e marca",n:"Ajuste",antes:"Cabeçalho “ESTÚDIO MATO”, mas quem assina é a pessoa física, sem endereço, sem registro no CAU e sem contato.",prob:"A marca não é parte do contrato. Sem endereço e sem CAU, a qualificação fica incompleta para cobrança e notificações.",agora:"Qualificação completa das duas partes (CPF ou CNPJ, endereço, e-mail, telefone e CAU do contratado) e a frase “que atua sob a marca Shylton Mavie”. Há versão para cliente empresa, com representante legal."},
 {t:"Objeto vago e contraditório",n:"Importante",antes:"1.1 diz “conforme projeto aprovado pelo Contratante”; 1.2 diz “itens escolhidos pelo Contratado”.",prob:"Não fica claro quem decide o quê, nem quais ambientes e qual finalidade (fotografia, mostras, marcas e lojas, área privativa ou áreas comuns) estão incluídos.",agora:"Objeto com finalidade e ambientes, proposta como Anexo I, lista do que está incluído e do que não está (as mesmas exclusões da proposta)."},
 {t:"Etapas e aprovações",n:"Importante",antes:"Não existiam.",prob:"Sem prazo de aprovação e sem limite de ajustes, o trabalho pode se arrastar sem cobrança extra.",agora:"Cláusula 3: conceito com prazo, prazo para o cliente aprovar, número de rodadas de ajuste e aprovação válida por e-mail ou WhatsApp."},
 {t:"Pagamento no passado",n:"Importante",antes:"3.1 “o Contratante pagou… no dia 27 de junho”.",prob:"Serve só para um caso já pago; não prevê sinal, saldo, atraso nem recibo.",agora:"Valor por extenso, sinal para reservar a data e saldo até o primeiro dia (ou à vista), PIX, recibo ou nota, multa de 2%, juros de 1% ao mês e correção pelo IPCA."},
 {t:"Despesas extras sem aprovação",n:"Importante",antes:"3.2 o cliente reembolsa “quaisquer gastos extras”.",prob:"O Código de Defesa do Consumidor (arts. 39 e 40) exige orçamento e autorização prévios; cobrar depois gera conflito.",agora:"Despesas aprovadas antes, limite por item que exige aprovação por escrito, reembolso em 5 dias úteis com comprovantes e valor de diária extra."},
 {t:"Quebra e avarias amplas demais",n:"Crítico",antes:"4.1 o cliente paga qualquer peça quebrada “durante a execução dos serviços”.",prob:"Inclui até danos causados pela própria equipe. Com cliente pessoa física, a cláusula pode ser anulada como abusiva (CDC, art. 51).",agora:"Cliente responde pelo que acontecer por ele, convidados ou enquanto as peças estão sob sua guarda; o contratado responde por sua equipe no transporte, montagem e desmontagem. Inventário com fotos na entrada e na saída e recomendação de seguro em mostras."},
 {t:"Valores “não serão restituídos”",n:"Crítico",antes:"4.2 nada é devolvido em nenhuma hipótese.",prob:"A perda total do valor pago tende a ser considerada abusiva (CDC, art. 51) e não diferencia cancelamento com antecedência de desistência na véspera.",agora:"Cláusula 8 de cancelamento: retenção proporcional (reserva de agenda e conceito), limite máximo, reagendamento sem multa com antecedência e devolução integral se o contratado desistir."},
 {t:"Peças compradas pelo cliente",n:"Ajuste",antes:"Não existia.",prob:"Quando o cliente compra peças usadas na produção, não ficava claro quem vende, quem emite nota e quem dá garantia.",agora:"A compra é direta com o fornecedor, que emite a nota fiscal e responde pela entrega e garantia (cláusula 7.1)."},
 {t:"Fotos do fotógrafo",n:"Importante",antes:"6.1 a 6.3: o cliente entrega as fotos “da fotógrafa contratada” em 6 meses; multa de 100%.",prob:"As fotos pertencem a quem fotografou (Lei 9.610/98); o cliente não pode ceder o que não é dele. Multa de 100% é desproporcional e o juiz pode reduzir (Código Civil, art. 413).",agora:"Cliente envia as fotos e consegue a autorização do(a) fotógrafo(a) com crédito; se não enviar, o contratado escolhe fotografar o ambiente ou cobrar multa menor (padrão 20%). Prazo ajustável."},
 {t:"Créditos",n:"Ajuste",antes:"Só aparecia na proposta.",prob:"Uma regra da proposta precisa estar no contrato para ser exigida.",agora:"Toda publicação do cliente credita “Produção: Shylton Mavie” e o fotógrafo (cláusula 9.2)."},
 {t:"Rescisão e força maior",n:"Importante",antes:"Não existiam.",prob:"Sem regra de rescisão, qualquer descumprimento vira discussão; chuva, doença ou interdição da mostra não tinham tratamento.",agora:"Notificação com 5 dias para corrigir, rescisão pela parte prejudicada e caso fortuito ou força maior (Código Civil, art. 393)."},
 {t:"Dados pessoais",n:"Ajuste",antes:"Não existia.",prob:"O contrato guarda CPF, endereço e contatos; a LGPD pede finalidade clara.",agora:"Cláusula 10: dados usados só para o contrato e obrigações legais."},
 {t:"Assinatura e testemunhas",n:"Ajuste",antes:"7.1 “assinaturas válidas”, sem dizer como.",prob:"Sem plataforma que comprove autoria e integridade, o contrato perde força para cobrança direta.",agora:"Assinatura por plataforma que garanta autoria e integridade (gov.br ou serviço de assinatura), o que dispensa testemunhas (CPC, art. 784, § 4º)."},
 {t:"Foro",n:"Ajuste",antes:"Florianópolis, com renúncia a qualquer outro.",prob:"Com cliente consumidor, ele pode processar no próprio domicílio (CDC, art. 101, I); a cláusula fixa pode ser ignorada. Shylton também atende em São Paulo.",agora:"Foro editável por contrato e ressalva para o consumidor."},
 {t:"Fora do contrato: % de RT por parceiro",n:"Atenção",antes:"O sistema registra a porcentagem de RT (reserva técnica) de cada parceiro nas peças compradas pelo cliente.",prob:"Como a RT é comissão paga por lojas, o Código de Ética do CAU (Resolução CAU/BR nº 52/2013, regra 3.2.16) proíbe o arquiteto de receber vantagens de fornecedores dos seus contratantes.",agora:"O dado fica visível só para o administrador. Vale confirmar com um advogado ou com o CAU como enquadrar essa receita antes de usá-la."}
];
var NIVEL={"Crítico":"#9A3B2E","Importante":"#B08A3E","Ajuste":"#5F6F7A","Atenção":"#3B3733"};
function revisaoHTML(){
  return '<div class="rev">'+REVISAO.map(function(r){
    return '<div class="rev__item"><div><h3>'+esc(r.t)+'</h3><span class="tag rev__nivel" style="--c:'+NIVEL[r.n]+'">'+esc(r.n)+'</span></div><dl>'+
      '<dt>Antes</dt><dd>'+esc(r.antes)+'</dd><dt>Problema</dt><dd>'+esc(r.prob)+'</dd><dt>Como ficou</dt><dd>'+esc(r.agora)+'</dd></dl></div>';
  }).join("")+'</div>';
}

/* ================= MOODBOARD (2026-12-04) =================
   Uma página 16:9 por ambiente (S.mod.moodboard monta os dados): assinatura e MOODBOARD no topo, coluna com ambiente,
   produção, texto e paleta; mosaico com destaque (1ª imagem) e legendas peça / fornecedor. Fotos em background-image e
   paleta em blocos de cor: o PDF em vetor (pdfVetor) lê tudo como na proposta. */
/* Composição (pedido dela, 2026-12-04: "colagem automática"): 1ª página com as referências escolhidas sobrepostas, estilo
   revista, numeradas, com a lista peça / fornecedor ao lado. Moldes em px de uma caixa 708 × 430 ([x,y,largura,altura]);
   a ordem é a de cima: o que vem depois fica por cima. Até 9 imagens (os destaques de cada ambiente primeiro). */
var COMP=[null,
  [[64,0,580,430]],
  [[0,30,430,330],[370,100,338,330]],
  [[0,50,420,320],[370,0,190,250],[470,190,238,240]],
  [[0,50,400,330],[350,60,170,230],[470,0,238,200],[430,240,278,190]],
  [[0,0,400,320],[350,60,170,230],[470,0,238,200],[430,240,278,190],[90,280,250,150]],
  [[0,0,330,250],[290,40,170,220],[430,0,278,190],[40,220,240,210],[250,250,260,180],[480,170,228,260]],
  [[0,0,320,240],[280,30,160,210],[410,0,298,170],[0,210,200,220],[170,250,230,180],[370,200,170,230],[510,150,198,230]],
  [[0,0,300,230],[260,30,150,200],[380,0,180,160],[530,20,178,220],[0,200,190,230],[160,240,230,190],[360,190,170,240],[500,220,208,210]],
  [[0,0,280,220],[240,30,150,190],[360,0,170,150],[500,10,208,200],[0,190,170,240],[140,230,210,200],[320,180,160,250],[450,210,140,220],[560,180,148,250]]
];
function composicaoHTML(d,num,tot){
  var fs=d.comp.fotos,mol=COMP[fs.length],pc=function(v,t){return (Math.round(v/t*10000)/100)+"%";};
  return '<section class="sl sl--mood sl--comp"><div class="mb__papel"></div>'+
    '<header class="mb__topo">'+assinatura("assina--mood")+'<p class="mb__tipo">Moodboard</p></header>'+
    '<div class="mb__lado"><p class="mb__rot">Composição</p><h2 class="mb__amb">'+esc(d.titulo)+'</h2>'+
      '<ol class="mb__leg">'+fs.map(function(f,i){
        var sub=[f.fonte,f.legenda?f.ambiente:""].filter(Boolean).join(" · ");
        return '<li><span class="mb__ln">'+S.pad(i+1)+'</span><span><span>'+esc(f.legenda||f.ambiente)+'</span>'+(sub?'<span class="mb__fonte">'+esc(sub)+'</span>':'')+'</span></li>';
      }).join("")+'</ol>'+
      '<div class="mb__pe">'+(d.comp.paleta&&d.comp.paleta.length?'<p class="mb__rot">Paleta</p><div class="mb__cores">'+d.comp.paleta.map(function(c){return '<span class="mb__cor"><i style="background:'+esc(c)+'"></i><small>'+esc(c)+'</small></span>';}).join("")+'</div>':'')+
      '<p class="mb__pag">'+S.pad(num)+' / '+S.pad(tot)+'</p></div></div>'+
    '<div class="mb__comp">'+fs.map(function(f,i){var m=mol[i];
      return '<figure class="mb__c" style="left:'+pc(m[0],708)+';top:'+pc(m[1],430)+';width:'+pc(m[2],708)+';height:'+pc(m[3],430)+'"><div class="mb__foto" style="background-image:url(\''+esc(f.url)+'\')"></div><span class="mb__n">'+S.pad(i+1)+'</span></figure>';
    }).join("")+'</div></section>';
}
function temComp(d){return !!(d.comp&&d.comp.fotos.length>=2);}
function moodboardHTML(d){
  var c=temComp(d)?1:0,tot=d.paginas.length+c;
  return (c?composicaoHTML(d,1,tot):'')+d.paginas.map(function(pg,i){i+=c;
    var comLeg=pg.fotos.some(function(f){return f.legenda||f.fonte;}); /* se alguma tem legenda, todas guardam o espaço: as fotos terminam alinhadas */
    return '<section class="sl sl--mood"><div class="mb__papel"></div>'+
      '<header class="mb__topo">'+assinatura("assina--mood")+'<p class="mb__tipo">Moodboard</p></header>'+
      '<div class="mb__lado"><p class="mb__rot">Ambiente</p><h2 class="mb__amb">'+esc(pg.ambiente)+'</h2>'+
        '<div class="mb__prod"><p class="mb__rot">Produção</p><p>'+esc(d.titulo)+'</p>'+(d.cliente?'<p>'+esc(d.cliente)+'</p>':'')+(d.datas?'<p>'+esc(d.datas)+'</p>':'')+'</div>'+
        (d.texto?'<p class="mb__txt">'+esc(d.texto)+'</p>':'')+
        '<div class="mb__pe">'+(pg.paleta&&pg.paleta.length?'<p class="mb__rot">Paleta</p><div class="mb__cores">'+pg.paleta.map(function(c){return '<span class="mb__cor"><i style="background:'+esc(c)+'"></i><small>'+esc(c)+'</small></span>';}).join("")+'</div>':'')+
        '<p class="mb__pag">'+S.pad(i+1)+' / '+S.pad(tot)+'</p></div></div>'+
      '<div class="mb__grade mb__grade--'+pg.fotos.length+'">'+pg.fotos.map(function(f){
        return '<figure class="mb__f"><div class="mb__foto" style="background-image:url(\''+esc(f.url)+'\')"></div>'+
          (f.legenda||f.fonte?'<figcaption>'+(f.legenda?'<span>'+esc(f.legenda)+'</span>':'')+(f.fonte?'<span class="mb__fonte">'+esc(f.fonte)+'</span>':'')+'</figcaption>':comLeg?'<figcaption class="mb__sem"></figcaption>':'')+'</figure>';
      }).join("")+'</div></section>';
  }).join("");
}
function moodboardPDF(d){
  var aviso=document.createElement("div");aviso.className="gerando";aviso.textContent="Gerando o PDF do moodboard…";
  var box=document.createElement("div");box.className="sl-render";box.innerHTML=moodboardHTML(d);
  document.body.appendChild(box);document.body.appendChild(aviso);
  function fim(){box.remove();aviso.remove();}
  var nome="MOODBOARD - "+String(d.titulo||"PRODUÇÃO").toUpperCase()+" - SHYLTON MAVIE",sls=S.$$(".sl",box);
  return carregar(JSPDF)
    .then(function(){return document.fonts?document.fonts.ready:null;})
    .then(function(){return pdfVetor(sls,nome);})
    .catch(function(e){if(window.console)console.warn("PDF em vetor falhou; indo em imagem.",e);return pdfImagem(sls);})
    .then(function(blob){fim();return S.salvarArquivo(nome+".pdf",blob);})
    .catch(function(e){fim();if(window.console)console.error(e);S.toast("Não foi possível gerar o PDF do moodboard. Tente de novo.");});
}
/* A composição como imagem JPG (2560 × 1440), para mandar por WhatsApp ou Instagram. Sai do PDF em vetor desenhado pelo
   pdf.js (assinatura e letras iguais às do PDF; o html2canvas tirava o símbolo do lugar); se falhar, html2canvas. */
function composicaoJPG(d){
  if(!temComp(d))return Promise.resolve(false);
  var aviso=document.createElement("div");aviso.className="gerando";aviso.textContent="Gerando a imagem da composição…";
  var box=document.createElement("div");box.className="sl-render";box.innerHTML=composicaoHTML(d,1,d.paginas.length+1);
  document.body.appendChild(box);document.body.appendChild(aviso);
  function fim(){box.remove();aviso.remove();}
  var nome="MOODBOARD COMPOSIÇÃO - "+String(d.titulo||"PRODUÇÃO").toUpperCase()+" - SHYLTON MAVIE",sl=box.querySelector(".sl");
  function pelaTela(){return carregar(H2C).then(function(){return window.html2canvas(sl,{scale:2,backgroundColor:"#ffffff",logging:false,useCORS:true});});}
  return carregar(JSPDF)
    .then(function(){return document.fonts?document.fonts.ready:null;})
    .then(function(){return pdfVetor([sl],nome);})
    .then(function(pdf){return Promise.all([pdf.arrayBuffer(),leitorPDF()]);})
    .then(function(r){return r[1].getDocument({data:new Uint8Array(r[0]),isEvalSupported:false,disableFontFace:true,verbosity:0}).promise;})
    .then(function(doc){return doc.getPage(1).then(function(pg){
      var v=pg.getViewport({scale:1}),vp=pg.getViewport({scale:2560/v.width}),cv=document.createElement("canvas");
      cv.width=Math.round(vp.width);cv.height=Math.round(vp.height);
      var x=cv.getContext("2d");x.fillStyle="#ffffff";x.fillRect(0,0,cv.width,cv.height);
      return pg.render({canvasContext:x,viewport:vp}).promise.then(function(){doc.destroy();return cv;});
    });})
    .catch(function(e){if(window.console)console.warn("JPG pelo PDF falhou; indo pela tela.",e);return pelaTela();})
    .then(function(cv){return new Promise(function(ok,erro){cv.toBlob(function(b){b?ok(b):erro(new Error("toBlob"));},"image/jpeg",0.92);});})
    .then(function(blob){fim();return S.salvarArquivo(nome+".jpg",blob);})
    .catch(function(e){fim();if(window.console)console.error(e);S.toast("Não foi possível gerar a imagem. Tente de novo.");});
}
/* Paleta: as cores mais presentes nas imagens do ambiente (k-médias sobre as imagens reduzidas a 64 px), sem cores quase
   iguais, da mais clara para a mais escura. Imagem que não abre fica de fora; sem nenhuma, não há paleta. */
function paletaDe(urls,n){
  n=n||5;
  return Promise.all(urls.slice(0,12).map(function(u){
    return fetch(u).then(function(r){if(!r.ok)throw new Error("imagem "+r.status);return r.blob();}).then(function(b){return createImageBitmap(b);}).catch(function(){return null;});
  })).then(function(ims){
    var c=document.createElement("canvas");c.width=c.height=64;
    var x=c.getContext("2d",{willReadFrequently:true}),px=[];
    ims.forEach(function(im){
      if(!im)return;x.clearRect(0,0,64,64);x.drawImage(im,0,0,64,64);
      var d=x.getImageData(0,0,64,64).data;for(var i=0;i<d.length;i+=8)px.push([d[i],d[i+1],d[i+2]]);
      if(im.close)im.close();
    });
    return px.length?kMedias(px,n):[];
  }).catch(function(){return [];});
}
function dCor(a,b){var r=a[0]-b[0],g=a[1]-b[1],z=a[2]-b[2];return 2*r*r+4*g*g+3*z*z;} /* distância com o peso do olho (verde pesa mais) */
function kMedias(px,n){
  var k=Math.min(px.length,n+3),cs=[],i,j,it,m=[0,0,0];
  px.forEach(function(p){m[0]+=p[0];m[1]+=p[1];m[2]+=p[2];});cs.push(m.map(function(v){return v/px.length;}));
  var dm=px.map(function(p){return dCor(p,cs[0]);});
  while(cs.length<k){var b=0;for(i=1;i<px.length;i++)if(dm[i]>dm[b])b=i;cs.push(px[b].slice());for(i=0;i<px.length;i++)dm[i]=Math.min(dm[i],dCor(px[i],px[b]));}
  for(it=0;it<12;it++){
    var s=cs.map(function(){return [0,0,0,0];});
    for(i=0;i<px.length;i++){var bj=0,bd=Infinity;for(j=0;j<cs.length;j++){var dd=dCor(px[i],cs[j]);if(dd<bd){bd=dd;bj=j;}}var t=s[bj];t[0]+=px[i][0];t[1]+=px[i][1];t[2]+=px[i][2];t[3]++;}
    cs=cs.map(function(cc,jj){var t=s[jj];return t[3]?[t[0]/t[3],t[1]/t[3],t[2]/t[3],t[3]]:[cc[0],cc[1],cc[2],0];});
  }
  var out=[];
  cs.filter(function(cc){return cc[3]>0;}).sort(function(a,b){return b[3]-a[3];}).forEach(function(cc){if(out.length<n&&out.every(function(o){return dCor(o,cc)>=2400;}))out.push(cc);});
  function lum(cc){return .2126*cc[0]+.7152*cc[1]+.0722*cc[2];}
  return out.sort(function(a,b){return lum(b)-lum(a);}).map(function(cc){return "#"+cc.slice(0,3).map(function(v){var h=Math.round(Math.max(0,Math.min(255,v))).toString(16);return h.length<2?"0"+h:h;}).join("").toUpperCase();});
}

Object.assign(S,{slidesHTML:slidesHTML,propostaPDF:propostaPDF,imprimirProposta:imprimirProposta,
  moodboardHTML:moodboardHTML,moodboardPDF:moodboardPDF,composicaoJPG:composicaoJPG,paletaDe:paletaDe,
  contratoHTML:contratoHTML,contratoDocx:contratoDocx,contratoPDF:contratoPDF,textoDoBloco:textoDoBloco,textoContrato:textoContrato,
  modeloContrato:function(){return MODELO.map(function(b){return {t:b[0],tpl:b[1]};});},
  lerOrcamento:lerOrcamento,catItem:catItem,CATS_ORC:CATS_ORC,CAT_DO_PARC:CAT_DO_PARC,resumoOrcPDF:resumoOrcPDF,resumoHTML:resumoHTML,progEventos:progEventos,programacaoHTML:programacaoHTML,programacaoPDF:programacaoPDF,reciboHTML:reciboHTML,reciboPDF:reciboPDF,kPJ:kPJ,_orc:{lerTexto:lerTextoOrc},faltando:faltando,enderecoCli:enderecoCli,localProposta:localProposta,localContrato:localContrato,faltaCliente:faltaCliente,revisaoHTML:revisaoHTML,REVISAO:REVISAO,nomeArq:nomeArq,
  _docx:{partes:partesDocx,marcaPNG:marcaPNG,zip:zip}});
})();
