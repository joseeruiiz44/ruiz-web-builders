import * as T from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
export function mountMascot(bot){
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(220,220,false);
 renderer.setClearColor(0,0);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.35;
 const scene=new T.Scene(), camera=new T.PerspectiveCamera(34,1,.1,100);camera.position.set(0,.25,7);camera.lookAt(0,0,0);
 const env=new T.Scene();env.background=new T.Color(0x777777);
 for(const [x,y,z,color] of [[3,4,2,0xffffff],[-3,1,2,0xffdfaa],[0,2,-3,0xb994ff]]){const p=new T.Mesh(new T.PlaneGeometry(4,4),new T.MeshBasicMaterial({color}));p.position.set(x,y,z);p.lookAt(0,0,0);env.add(p)}
 const pm=new T.PMREMGenerator(renderer);const target=pm.fromScene(env,.05);scene.environment=target.texture;
 scene.add(new T.HemisphereLight(0xffffff,0x6a456e,2.2));
 for(const [x,y,z,col,power] of [[3,5,4,0xffedcf,4],[-4,2,3,0xb3a2ff,3],[1,3,-4,0xe8b85a,5]]){const l=new T.DirectionalLight(col,power);l.position.set(x,y,z);scene.add(l)}
 const white=new T.MeshPhysicalMaterial({color:0xf7f4ff,metalness:.23,roughness:.19,clearcoat:1});
 const gold=new T.MeshPhysicalMaterial({color:0xe8ad36,metalness:.88,roughness:.2,clearcoat:1});
 const black=new T.MeshPhysicalMaterial({color:0x090713,metalness:.38,roughness:.12,clearcoat:1});
 const purple=new T.MeshBasicMaterial({color:0xe391ff});
 const root=new T.Group();scene.add(root);
 function ball(parent,mat,x,y,z,a,b,c){const m=new T.Mesh(new T.SphereGeometry(1,40,28),mat);m.position.set(x,y,z);m.scale.set(a,b,c);parent.add(m);return m}
 function line(parent,points,mat,r=.035){const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));const m=new T.Mesh(new T.TubeGeometry(curve,32,r,10,false),mat);parent.add(m);return m}
 const head=new T.Group();head.position.y=.58;root.add(head);
 ball(head,white,0,0,0,.94,.74,.65);
 ball(head,gold,0,-.035,.25,.83,.58,.48);
 ball(head,black,0,-.035,.31,.79,.54,.48);
 for(const side of [-1,1]){ball(head,gold,side*.91,0,0,.22,.34,.33);ball(head,black,side*1.02,0,.03,.12,.25,.24);ball(head,gold,side*1.09,0,.03,.06,.17,.16)}
 line(head,[[-.9,.12,0],[-.75,.57,0],[0,.77,0],[.75,.57,0],[.9,.12,0]],gold,.075);
 const eyes=new T.Group();head.add(eyes);
 for(const x of [-.31,.31])line(eyes,[[x-.13,-.015,.735],[x,.12,.79],[x+.13,-.015,.735]],purple,.045);
 line(head,[[-.11,-.19,.77],[0,-.25,.79],[.11,-.19,.77]],purple,.027);
 const badge=ball(head,gold,0,.52,.53,.19,.15,.07);
 const cv=document.createElement('canvas');cv.width=cv.height=128;const ctx=cv.getContext('2d');ctx.fillStyle='#17101d';ctx.font='bold 76px Georgia';ctx.textAlign='center';ctx.fillText('R',64,103);ctx.beginPath();ctx.moveTo(38,23);ctx.lineTo(35,8);ctx.lineTo(51,18);ctx.lineTo(64,4);ctx.lineTo(77,18);ctx.lineTo(93,8);ctx.lineTo(90,23);ctx.closePath();ctx.fill();const tex=new T.CanvasTexture(cv);const emblem=new T.Mesh(new T.PlaneGeometry(.29,.29),new T.MeshBasicMaterial({map:tex,transparent:true}));emblem.position.set(0,.52,.61);head.add(emblem);
 ball(root,white,0,-.49,0,.48,.49,.36);ball(root,gold,0,-.48,.29,.26,.24,.1);ball(root,black,0,-.48,.36,.19,.17,.06);ball(root,purple,0,-.48,.42,.07,.07,.02);
 const arms=[],legs=[];
 for(const side of [-1,1]){const arm=new T.Group();arm.position.set(side*.43,-.28,0);root.add(arm);ball(arm,gold,0,0,0,.14,.14,.14);ball(arm,white,side*.15,-.17,0,.15,.25,.15);ball(arm,gold,side*.19,-.35,0,.13,.12,.13);ball(arm,white,side*.21,-.44,.04,.15,.15,.14);arms.push(arm);
 const leg=new T.Group();leg.position.set(side*.23,-.83,0);root.add(leg);ball(leg,gold,0,-.08,0,.13,.18,.13);ball(leg,white,0,-.24,.08,.22,.16,.28);ball(leg,gold,0,-.34,.08,.19,.07,.24);legs.push(leg)}
 const laptop=new T.Group();laptop.position.set(.03,-.72,.48);root.add(laptop);
 const lid=new T.Mesh(new T.BoxGeometry(.66,.43,.045),black);lid.rotation.x=-.15;lid.position.y=.12;laptop.add(lid);
 const trim=new T.Mesh(new T.BoxGeometry(.69,.035,.33),gold);trim.position.set(0,-.12,-.11);laptop.add(trim);
 const mark=new T.Mesh(new T.PlaneGeometry(.17,.17),new T.MeshBasicMaterial({map:tex,transparent:true,color:0xffcc55}));mark.position.set(0,.12,.03);laptop.add(mark);
 renderer.domElement.style.cssText='width:100%;height:100%;position:relative;z-index:1;display:block';bot.replaceChildren(renderer.domElement);
 const start=performance.now();let raf;
 function frame(now){if(!bot.isConnected){renderer.dispose();target.dispose();pm.dispose();return}const t=(now-start)/1000;const flying=t<3.55;const wave=Math.max(0,t-3.55);
 root.rotation.y=flying?.55*Math.sin(t*2.2):-.12;root.rotation.z=flying?.12*Math.sin(t*4):0;root.position.y=flying?.06*Math.sin(t*9):.09*Math.exp(-wave*5)*Math.sin(wave*18);
 head.rotation.z=.08*Math.sin(t*4);head.rotation.y=.12*Math.sin(t*2.8);eyes.scale.y=(t%1.7>1.55)? .12:1;
 arms[0].rotation.z=flying?-.3+.25*Math.sin(t*9):-.2;arms[1].rotation.z=flying?.4+.22*Math.sin(t*9):1.9+.35*Math.sin(wave*13);legs.forEach((l,i)=>l.rotation.x=flying?.35*Math.sin(t*9+i*Math.PI):0);renderer.render(scene,camera);raf=requestAnimationFrame(frame)}
 raf=requestAnimationFrame(frame);
}
