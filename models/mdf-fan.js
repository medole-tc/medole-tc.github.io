/* 米多力 強力遠程渦流扇（MDF 系列）
   外型依官網側視／後視尺寸圖（DC 款 920、AC 款 746；寬 365、高 422），顏色依實拍照片（黑色亮面筒身、香檳銀馬達段、不鏽鋼網罩、白色扇葉）。
   平面座標 mm：x = 軸向（出風口 −x → 吸風口 +x），d = 橫向（電器盒側 = +d），h = 高度。 */
(function(){
const DATA=window.MEDOLE_DATA=window.MEDOLE_DATA||{specs:{}};
const SPEC={cat:'vf',size:'920*300*463',motor:'DC 直流無刷馬達',speeds:'12',cmh:'330～1200',w:'7～120',db:'34／38／34／36',kg:'13.4',gkg:'14.5',
  env:'5 ℃～40 ℃',control:'微電腦控制',mount:'吊頂／壁掛兩用',remote:'✓',rs485:'✓',drycon:'✓',output:'可選擇運轉或故障輸出',station:'1～8',ab:'✓',sensor:'●',thctl:'溫度 ±2 ℃、濕度 +3%～5% 自動控制',clean:'●'};
DATA.specs['MDF-1200DCM1']=Object.assign({},SPEC,{power:'110 V／60 Hz／1φ'});
DATA.specs['MDF-1200DCM2']=Object.assign({},SPEC,{power:'220 V／60 Hz／1φ'});
const AC={size:'745*300*463',motor:'AC 交流馬達',speeds:'3',kg:'12',gkg:'13'};
DATA.specs['MDF-600AC1']=Object.assign({},SPEC,AC,{power:'110 V／60 Hz／1φ',cmh:'400／560／660',w:'39／54／68',db:'42／48／42／43'});
DATA.specs['MDF-600AC2']=Object.assign({},SPEC,AC,{power:'220 V／60 Hz／1φ',cmh:'510／610／740',w:'53／66／83',db:'45／58／45／49'});
DATA.specs['MDF-1200AC2']=Object.assign({},SPEC,AC,{power:'220 V／60 Hz／1φ',cmh:'800／1000／1080',w:'115／120／124',db:'52／65／53／57'});

let TH=null;
/* 幾何依官網側視／後視尺寸圖（mm）：u = 距出風口端的軸向距離。
   出風管 Ø156（0→47）→ 有肋錐筒（47→230，肋外緣 r81→104）→ 前筒 Ø265（230→405）→ 馬達段（405→535）→ 後筒（535→709；920 款再一節 711→883）→ 喇叭口吸風（+37，薄邊緣 Ø268）。
   筒身：上下有縱向肋、左右兩側為平滑帶（中央水平接縫＋上下兩排直立橢圓孔）。
   吊架：L 型安裝板（頂翼 68、立板 72 高 × 294 寬，長孔＋圓孔）→ U 型吊臂 → 軸心距板頂 280，總高 422；電器盒鎖在 +d 吊臂外側（總寬 365）。 */
function build(K,LEN){LEN=LEN||920;
  TH=window.THREE;
  const C=c=>new TH.Color(c).convertSRGBToLinear();
  const blk=new TH.MeshStandardMaterial({color:C(0x15161a),metalness:.15,roughness:.26,envMapIntensity:1.3});      // 亮面黑塑膠筒身
  const blk2=blk.clone();blk2.side=TH.DoubleSide;
  const blkM=new TH.MeshStandardMaterial({color:C(0x1b1c1f),metalness:.3,roughness:.55,side:TH.DoubleSide});        // 霧黑鈑金（吊架、電器盒）
  const dimple=new TH.MeshStandardMaterial({color:C(0x060607),roughness:.9,side:TH.DoubleSide});
  const silver=new TH.MeshStandardMaterial({color:C(0xb9b4a8),metalness:.75,roughness:.33,envMapIntensity:1.2});   // 香檳銀馬達段
  const sus=new TH.MeshStandardMaterial({color:C(0xc8ccd0),metalness:.9,roughness:.25,side:TH.DoubleSide});
  const white=new TH.MeshStandardMaterial({color:C(0xeeeeea),roughness:.45,side:TH.DoubleSide});
  const dark=new TH.MeshStandardMaterial({color:C(0x0b0b0c),roughness:.95,side:TH.DoubleSide});

  const X0=-LEN/2,hc=420,R=132.5,RF=134.5,UP=471,xp=X0+UP;
  const X=u=>X0+u;
  const two=LEN>=900;
  const SEC=[[230,405],[535,709]].concat(two?[[711,883]]:[]),UE=two?883:709;   // 有肋筒節；UE = 喇叭口起點

  const at=(o,x,y,z)=>{o.position.set(K.cx(x),hc+y,K.cz(z));o.castShadow=true;return K.addMesh(o);};
  /* 旋轉面（沿 x）：u0→u1，半徑函數 f(t,k)（k=0 起點／1 終點，t 從頂部 +h 起算） */
  const surf=(u0,u1,f,ns,mat)=>{const P=[],I=[];
    for(let j=0;j<2;j++)for(let i=0;i<=ns;i++){const t=2*Math.PI*i/ns,r=f(t,j);P.push(X(j?u1:u0),r*Math.cos(t),r*Math.sin(t));}
    for(let i=0;i<ns;i++){const a=i,b=i+1,c=ns+1+i,d=ns+2+i;I.push(a,b,c,b,d,c);}
    const g=new TH.BufferGeometry();g.setAttribute('position',new TH.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();
    const o=new TH.Mesh(g,mat);o.position.set(K.cx(0),hc,K.cz(0));o.castShadow=o.receiveShadow=true;return K.addMesh(o);};
  /* 筒節端法蘭（含圓頭螺絲） */
  const flange=(u,w,dir)=>{K.lathe('x',dir,X(u),hc,0,[[R-5,0],[RF,0],[RF,w],[R-5,w]],blk2,96);
    for(let k=0;k<8;k++){const t=2*Math.PI*(k+0.5)/8,s=new TH.Mesh(new TH.CylinderGeometry(3,3,2,12),blkM);s.rotation.x=t;at(s,X(u+dir*w/2),(RF+0.8)*Math.cos(t),(RF+0.8)*Math.sin(t));}};

  let blades=null,flow=null;
  const body=K.group(()=>{
    /* 出風管 Ø156 */
    K.lathe('x',1,X(0),hc,0,[[75,60],[75,0],[78,0],[78,60]],blk2,72);
    K.disc('x',75,X(30),hc,0,dark);
    /* 有肋錐筒：底面 r78→92、窄肋高 3→12（外緣 r81→104），24 條 */
    surf(47,230,(t,k)=>(k?92:78)+(k?12:3)*Math.pow(0.5+0.5*Math.cos(24*t),10),24*12,blk);
    /* 有肋筒節：上下肋區、左右平滑帶（±32°）＋水平接縫＋上下兩排直立橢圓孔 */
    const rib=t=>Math.abs(Math.cos(t))>0.53?R-2.4*Math.pow(0.5+0.5*Math.cos(56*t),6):R;
    SEC.forEach(([u0,u1])=>{surf(u0,u1,rib,56*10,blk);flange(u0,6,1);flange(u1,6,-1);
      [1,-1].forEach(sd=>{K.box(X(u0+6),X(u1-6),hc-1,hc+1,sd*(R+0.2)-0.6,sd*(R+0.2)+0.6,dimple);
        [u0+15,u0+87,u0+159].forEach(u=>[60,-60].forEach(h=>{const dd=Math.sqrt(R*R-h*h),t=Math.atan2(sd*dd,h),o=new TH.Mesh(new TH.SphereGeometry(1,16,10),dimple);
          o.scale.set(3.6,1.4,9);o.rotation.x=t;at(o,X(u),(R+0.2)*Math.cos(t),(R+0.2)*Math.sin(t));}));});});
    /* 前筒前端面（錐筒根部 → 筒身） */
    K.lathe('x',1,X(230),hc,0,[[90,0.4],[R,0.4]],blk2,96);
    /* 馬達段（香檳銀）＋底部接線板與出線固定頭 */
    K.lathe('x',1,X(405),hc,0,[[123,0],[123,130]],silver,96);
    [X(405+12),X(535-12)].forEach(x=>[0.6,2.5,3.7,5.6].forEach(t=>{const s=new TH.Mesh(new TH.CylinderGeometry(2.6,2.6,1.6,10),blkM);s.rotation.x=t;at(s,x,123.6*Math.cos(t),123.6*Math.sin(t));}));
    [1,-1].forEach(sd=>K.box(X(411),X(529),hc-1,hc+1,sd*123.2-0.6,sd*123.2+0.6,dimple));
    K.box(X(412),X(528),hc-127,hc-119,-42,42,blkM,2);
    [[422,-30],[518,-30],[422,30],[518,30]].forEach(([u,d])=>K.lathe('y',-1,X(u),hc-127,d,[[0.01,0],[3,0],[3,1.2],[0.01,1.6]],sus,12));
    K.lathe('y',-1,X(430),hc-127,-21,[[0.01,0],[9,0],[9,5],[7.5,7],[7.5,14],[0.01,14]],sus,24);
    /* 後端法蘭面 → 喉部 → 喇叭口吸風（薄邊緣） */
    K.lathe('x',1,X(UE),hc,0,[[102,0.3],[R,0.3]],blk2,96);
    K.lathe('x',1,X(UE),hc,0,[[101,-6],[104,-6],[104,10],[107,17],[113,23],[121,28],[129,31],[133.5,32],[134,33],[134,LEN-UE],[131.5,LEN-UE],[124,LEN-UE-2],[115,LEN-UE-6],[108,LEN-UE-12],[103.5,LEN-UE-20],[101,LEN-UE-29],[101,-6]],blk2,112);
    K.disc('x',101,X(UE-40),hc,0,dark);
    /* 吸風口網罩：同心圓＋12 支放射肋＋外圈短肋（格狀） */
    const ug=LEN-14;
    for(const r of [14,28,42,56,70,84,98]){const tr=new TH.Mesh(new TH.TorusGeometry(r,1.1,6,96),sus);tr.rotation.y=Math.PI/2;at(tr,X(ug),0,0);}
    for(let k=0;k<12;k++){const t=k*Math.PI/6,s=new TH.Mesh(new TH.BoxGeometry(1.8,86,2.4),sus);s.rotation.x=t;at(s,X(ug),57*Math.cos(t),57*Math.sin(t));}
    for(let k=0;k<24;k++){const t=(k+0.5)*Math.PI/12,s=new TH.Mesh(new TH.BoxGeometry(1.4,44,2),sus);s.rotation.x=t;at(s,X(ug),78*Math.cos(t),78*Math.sin(t));}
    {const hub=new TH.Mesh(new TH.CylinderGeometry(8,8,4,24),sus);hub.rotation.z=Math.PI/2;at(hub,X(ug),0,0);}
    /* 白色扇葉（運轉時旋轉） */
    blades=new TH.Group();blades.position.set(K.cx(X(UE-14)),hc,K.cz(0));
    {const hb=new TH.Mesh(new TH.CylinderGeometry(34,34,26,40),white);hb.rotation.z=Math.PI/2;blades.add(hb);
     for(let k=0;k<11;k++){const t=2*Math.PI*k/11,b=new TH.Mesh(new TH.BoxGeometry(20,60,2.2),white);const piv=new TH.Group();piv.rotation.x=t;b.position.y=34+30;b.rotation.y=0.55;piv.add(b);blades.add(piv);}}
    K.addMesh(blades);
    /* 渦旋氣流粒子（運轉時顯示，從出風口往前螺旋擴散） */
    {const NS=150,TR=7,N=NS*TR,P=new Float32Array(N*3),Cc=new Float32Array(N*4),g=new TH.BufferGeometry();g.setAttribute('position',new TH.BufferAttribute(P,3));g.setAttribute('color',new TH.BufferAttribute(Cc,4));
     const dot=document.createElement('canvas');dot.width=dot.height=64;{const c=dot.getContext('2d'),gr=c.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.45,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gr;c.fillRect(0,0,64,64);}
     flow=new TH.Points(g,new TH.PointsMaterial({size:0.048,map:new TH.CanvasTexture(dot),vertexColors:true,transparent:true,opacity:.9,depthWrite:false,blending:TH.NormalBlending}));flow.position.set(K.cx(X0),hc,K.cz(0));flow.visible=false;flow.frustumCulled=false;
     flow.userData.seed=Array.from({length:NS},(_,i)=>[i/NS,Math.random()*Math.PI*2,0.8+Math.random()*0.4,0.85+Math.random()*0.3]);flow.userData.TR=TR;K.addMesh(flow);}
  });
  /* 樞軸：機身繞橫軸（d）傾斜 */
  const pivot=new TH.Group(),par=body.parent;par.remove(body);pivot.add(body);par.add(pivot);
  pivot.position.set(K.cx(xp),hc,K.cz(0));body.position.set(-K.cx(xp),-hc,-K.cz(0));

  /* ---------- L 型安裝板＋U 型吊臂（不隨機身傾斜） ---------- */
  const AD=147,TOP=hc+280;
  K.box(xp-34,xp+34,TOP-3,TOP,-AD,AD,blkM,1);                       // 頂翼 68
  K.box(xp+31,xp+34,TOP-72,TOP,-AD,AD,blkM,1);                      // 立板 72（朝吸風口側）
  [114,71,30,-30,-71,-117].forEach(d=>[262,227].forEach(h=>K.disc('x',3.2,xp+34.3,hc+h,d,dimple)));
  [126,39,-41,-97].forEach(d=>K.box(xp+34,xp+34.6,hc+240.5,hc+249.5,d-16,d+16,dimple,4.5));
  [95,76,0,-64,-131].forEach(d=>K.disc('x',5,xp+34.3,hc+245,d,dimple));
  K.box(xp-34,xp+34,hc+193,hc+208,-AD,AD,blkM,2);                   // U 型橫樑
  [1,-1].forEach(sd=>{const d0=sd>0?AD-3:-AD,d1=sd>0?AD:-AD+3;
    K.box(xp-34,xp+34,hc,hc+193,d0,d1,blkM,1);                       // 吊臂 68 寬
    K.rod('z',40,xp,hc,sd*(AD-1.5),3,blkM,40);                       // 臂端圓弧
    K.lathe('z',sd,xp,hc,sd*AD,[[0.01,0],[14,0],[14,2.5],[10,2.5],[10,10],[0.01,10]],sus,6);   // 樞軸螺栓（墊圈＋六角頭）
    const sl=new TH.Mesh(new TH.TorusGeometry(24,2.6,6,24,1.25),dimple);sl.scale.z=0.2;sl.rotation.z=-1.45;sl.position.set(K.cx(xp),hc,K.cz(sd*(AD+0.6)));K.addMesh(sl);   // 角度調整弧形槽
    K.lathe('z',sd,xp+17,hc-17,sd*AD,[[0.01,0],[8,0],[8,6],[0.01,6]],sus,6);});              // 鎖定螺栓
  /* 電器盒：鎖在 +d 吊臂外側；側面 MEDOLE＋旋鈕，朝吸風口面翹板開關＋圓鈕，底部兩顆出線固定頭 */
  {const b0=xp-87,b1=xp+85,bh0=hc+44,bh1=hc+193,d0=AD+10,bd=218;
   K.box(b0-2,b1+2,bh0-3,bh1+3,AD,d0,blkM,1);
   K.box(b0,b1,bh0,bh1,d0,bd,blkM,3);
   const t=new TH.CanvasTexture(document.createElement('canvas'));const cv=t.image;cv.width=702;cv.height=142;t.encoding=TH.sRGBEncoding;
   const im=new Image();im.onload=()=>{const g=cv.getContext('2d');g.drawImage(im,0,0,702,142);g.globalCompositeOperation='source-in';g.fillStyle='#ffffff';g.fillRect(0,0,702,142);t.needsUpdate=true;};im.src='icons/medole-logo.png';
   K.decal(xp+6,hc+148,bd+0.3,104,104*142/702,'z+',t);
   K.lathe('z',1,xp-31,hc+70,bd,[[15,0],[15,3],[12,5],[12,12],[0.01,12]],blkM,32);K.lathe('z',1,xp-31,hc+70,bd+12.05,[[0.01,0],[2,0]],sus,16);   // 側面旋鈕
   K.box(b1,b1+2,hc+97,hc+164,176,203,blkM,2);K.box(b1+2,b1+3,hc+101,hc+160,179,200,dimple,1);K.box(b1+2,b1+7,hc+112,hc+150,181,198,blkM,1);   // 翹板開關
   K.lathe('x',1,b1,hc+70,191,[[14,0],[14,3],[11,5],[11,10],[0.01,10]],blkM,32);              // 圓鈕
   K.screw(b1,hc+174,191,1,2.4,blkM);
   [b0+102,b0+147].forEach(x=>K.lathe('y',-1,x,bh0,190,[[0.01,0],[11,0],[11,8],[9,10],[9,27],[0.01,27]],sus,24));   // 出線固定頭
   [[b0+9,bh0+9],[b1-9,bh0+9],[b0+9,bh1-9],[b1-9,bh1-9]].forEach(([x,h])=>K.screw(x,h,bd,1,2.4,blkM));}

  /* 互動：運轉（扇葉旋轉＋渦旋氣流）、出風角度（下吹 0／15／30°） */
  const run={kind:'custom',name:'運轉',noView:true,labels:[['in','停止','—'],['on','運轉','渦旋氣流']],t:0,
    update(dt){const on=this.state==='on';this.t+=((on?1:0)-this.t)*Math.min(1,dt*1.5);blades.rotation.x-=dt*this.t*42;
      flow.visible=this.t>0.03;if(!flow.visible)return 0;
      const P=flow.geometry.attributes.position.array,Cc=flow.geometry.attributes.color.array,S=flow.userData.seed,now=performance.now()/1000;
      const TR=flow.userData.TR;
      S.forEach(([ph,a0,sp,rk],i)=>{const u0=(now*1.1*sp+ph)%1;
        for(let k=0;k<TR;k++){const u=Math.max(0,u0-k*0.01),j=(i*TR+k)*3,q=(i*TR+k)*4,x=-20-u*750,r=(50+145*Math.pow(u,1.2))*rk,a=a0+34*u-12*u*u+now*3.0;
          P[j]=x;P[j+1]=r*Math.cos(a);P[j+2]=r*Math.sin(a);
          Cc[q]=0.05;Cc[q+1]=0.52;Cc[q+2]=0.60;Cc[q+3]=Math.min(1,Math.min(1,u0*7)*Math.pow(1-u0,0.7)*1.6)*this.t*(1-k*0.13)*0.95;}});
      flow.geometry.attributes.position.needsUpdate=true;flow.geometry.attributes.color.needsUpdate=true;return 0;}};
  const PTS=[[-UP,-78],[-UP+47,-81],[-UP+230,-RF],[-41,-141],[LEN-UP,-RF]];
  const tilt={kind:'custom',name:'出風角度（吊架樞軸）',noView:true,resetOnDims:true,labels:[['in','水平','0°'],['15','下吹','15°'],['30','下吹','30°']],a:0,
    update(dt){const goal=(+this.state||0)*Math.PI/180;this.a+=(goal-this.a)*Math.min(1,dt*2.2);pivot.rotation.z=this.a;this.hideStage=(+this.state||0)>0;
      const s=Math.sin(this.a),c=Math.cos(this.a),low=Math.min(...PTS.map(([x,y])=>x*s+y*c));return Math.max(0,-(hc+low)+4);}};
  K.movers.push(run,tilt);K.service({none:true});

  K.tag(X(20),hc+120,0,[-1,0,0],'SA','出風口','Ø156');
  K.tag(X(LEN-10),hc+150,0,[1,0,0],'RA','吸風口','喇叭口');
  K.tag(xp,hc+120,222,[0,0,1],'CB','電器盒');
  K.tag(xp,TOP+20,0,[0,1,0],'HB','安裝架','吊頂／壁掛');
  K.dim([X(0),hc-RF,RF+60],[X(LEN),hc-RF,RF+60],[0,0,60],String(LEN));
  K.dim([xp-90,TOP,-AD],[xp-90,TOP,218],[0,40,0],'365');
  K.dim([xp-120,hc-141,-AD],[xp-120,TOP,-AD],[0,0,-60],'422');
}

[['MDF-600AC1','110 V／60 Hz／1φ',745],['MDF-600AC2','220 V／60 Hz／1φ',745],['MDF-1200AC2','220 V／60 Hz／1φ',745],['MDF-1200DCM1','110 V／60 Hz／1φ',920],['MDF-1200DCM2','220 V／60 Hz／1φ',920]].forEach(([id,pw,len])=>(window.MEDOLE_MODELS=window.MEDOLE_MODELS||[]).push({
  id,slug:id.toLowerCase(),cat:'vf',kind:'強力遠程渦流扇',finish:'black',material:'黑色有肋筒身',
  center:{x:0,d:35},footprint:{L:len,D:365,H:780},
  note:'外型依官網側視／後視尺寸圖（AC 款 746、DC 款 920 × 365 × 422），顏色依實拍照片。',
  variants:{fixed:'電源 '+pw},
  build(K){build(K,len);}
}));
})();
