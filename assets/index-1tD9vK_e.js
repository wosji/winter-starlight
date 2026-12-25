import{W as It}from"./three-renderer-DRhqP6RU.js";import{c6 as He,V as G,al as Ut,c7 as Vt,c8 as xt,c9 as ae,ak as Y,bs as Pe,D as Ze,an as ie,ca as Gt,cb as Nt,av as Ke,cc as Bt,cd as Wt,ce as Yt,cf as Xt,cg as Ht,g as ke,ch as Zt,ci as $e,a as Kt,cj as $t,ck as Jt,cl as Qt,b as lt,L as eo,bJ as Mt,cm as to,bE as oo}from"./three-core-CHDwgKqi.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function o(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(s){if(s.ep)return;s.ep=!0;const i=o(s);fetch(s.href,i)}})();const N=2*Math.PI,D=16e3/9,ue=1e3,le=D*.19,O=He.clamp,_=He.smoothstep,pe=He.lerp;function re(e){return()=>(e=Math.imul(1664525,e)+1013904223|0,(e>>>0)/4294967296)}function ze(e,t,o=0){const n=19+e*337+o;return new G(Math.sin(t)*n,355-736*e,Math.cos(t)*n)}function kt(e){const t=Math.pow(e(),.65),o=(Math.floor(e()*5)/5+t*.62+(e()-.5)*.12)*N,n=.4+t*.6,s=Math.cos(o)*t*990+(e()-.5)*255*n,i=Math.sin(o)*t*470+(e()+e()-1)*235*n,r=(e()+e()+e()-1.5)*800;return new G(s,i+s*.11,r)}function ve(e,t){const o=new Ut;for(const[n,[s,i]]of Object.entries(e))o.setAttribute(n,new Vt(s,i));return t&&o.setIndex(t),o}function St(e){if(e<.49)return[-126+158*e/.49,-94-301*(e/.49)**2];if(e<1.55){const o=e<1.1,n=o?(e-.49)/.61:(e-1.1)/.45;return[o?32+175*n:207+(le-207)*n,-395+4*n*(1-n)*(o?160:80)]}const t=O((e-1.55)/1.26,0,1);return[le+Math.sin(t*N)*70*(1-t),-395+787*(t*t*(3-2*t))+Math.sin(t*Math.PI)*108]}function ct(e=!1){const t=document.createElement("canvas"),o=t.height=t.width=256,n=t.getContext("2d");n.translate(o/2,o/2);const s=n.createRadialGradient(0,0,0,0,0,128);for(const[i,r]of[[0,1],[.04,.94],[.11,.59],[.28,.25],[.6,.06],[1,0]])s.addColorStop(i,"rgba(255,255,255,"+r+")");if(n.fillStyle=s,n.fillRect(-128,-128,256,256),e)for(let i=0;i<4;i++){const r=i%2?74:128;n.fillStyle="rgba(255,255,255,.48)",n.beginPath(),n.moveTo(-r,0),n.lineTo(0,2.4),n.lineTo(r,0),n.lineTo(0,-2.4),n.fill(),n.rotate(Math.PI/4)}return new xt(t)}function H(e,t,o,n,s,i,r,d=1){const a=new Gt(new Nt({color:t,transparent:!0,opacity:d,map:e,blending:Pe,depthWrite:!1}));return a.position.set(o,n,s),a.scale.set(i,r,1),a}function no(e,t){const o=new ae,n=new ae,s=[],i=[],r=[];for(let v=0;v<10;v++){const u=N*v/10,y=v%2===0?64:27.8;r.push(new G(y*Math.sin(u),y*Math.cos(u),0))}const d=(v,u,y,x,b,f)=>{for(const p of[v,u,y])s.push(p.x,p.y,p.z);i.push(...x,...b,...f)},a=[1,.95,.58],l=[1,1,.84],c=[[1,.83,.22],[.98,.54,.035],[1,.9,.46],[.77,.33,.018],[1,.74,.12],[.81,.37,.03],[1,.86,.32],[1,.59,.03],[1,.96,.6],[1,.7,.07]];for(const v of[-1,1]){const u=new G(0,0,v*22);for(let y=0;y<10;y++){const x=r[y],b=r[(y+1)%10],f=x.clone().multiplyScalar(.89).add(new G(0,0,v*3.4)),p=b.clone().multiplyScalar(.89).add(new G(0,0,v*3.4)),w=c[y];d(f,p,u,w,w,y%2?[1,.7,.17]:l),d(x,b,p,a,a,w),d(x,p,f,a,w,a);const g=f.clone().lerp(p,.046);d(f,g,u,a,a,l)}}n.add(new ie(ve({position:[s,3],color:[i,3]}),new Y({side:Ze,vertexColors:!0,vertexShader:`varying vec3 cf;
      void main(){cf=color; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:"varying vec3 cf; void main(){gl_FragColor=vec4(cf,1.);}"}))),n.add(H(e,16752404,0,0,-29,360,350,1.2)),n.add(H(e,16760100,0,0,-27,200,200,1.45));const h=H(e,16763470,0,1,27,372,13,.96);n.add(h,H(e,16762935,0,0,26,11,252,.57));for(let v=0;v<10;v+=2)n.add(H(t,16769414,r[v].x,r[v].y,4,27,27,.96));const m=H(t,16764510,0,0,32,160,168,1.03);return n.add(m),o.add(n),{group:o,update(v,u,y){const x=_(u,1.6,2.86),b=Math.exp(-(((u-2.79)/.23)**2))+.68*Math.exp(-(((u-4.48)/.21)**2)),f=(.46+.54*x+b*.18)*(1-_(y,0,.3))*_(u,-.06,.21),[p,w]=St(u);o.position.set(p,w,145),o.rotation.z=N*(1-_(u,0,1.55))+(1-x)*1.25,o.visible=f>.001,o.scale.setScalar(f),n.rotation.y=(1-x)*N+Math.sin(v*.52)*.14,h.material.opacity=.9+.18*Math.sin(v*2.1),m.material.opacity=.56+.15*Math.cos(v*2)+2*b,m.scale.setScalar(124+b*305)}}}function xe(e){const t=1-e,o=ze(t*.984-.02,(e-.084)*N*5.35,9+46*Math.min(t*5,1));return o.y+=18-18*Math.cos((e-.084)*N*5.35),o}function ao(e,t,o){const s=[],i=[],r=[],d=[];for(let u=0;u<=940;u++){const y=u/940,x=xe(y),b=xe(y+1e-4).sub(xe(y-1e-4)).normalize();for(const p of[-1,1])s.push(...x.toArray()),i.push(...b.toArray()),r.push(y,p);const f=u*2;u<940&&d.push(f,f+1,f+2,f+2,f+1,f+3)}const a=new ae,l={value:0},c=ve({position:[s,3],direction:[i,3],uv:[r,2]},d),h=new Y({uniforms:{...e,end:l},transparent:!0,side:Ze,depthWrite:!1,blending:Pe,vertexShader:`
      varying vec2 vUv;
      attribute vec3 direction;
      void main(){
        vUv=uv;
        vec4 mv=modelViewMatrix*vec4(position,1.);
        vec2 d=normalize((normalMatrix*direction).xy);
        mv.xy+=vec2(-d.y,d.x)*uv.y*20.;
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      uniform float time,spread,end;
      varying vec2 vUv;
      void main(){
        float t=vUv.x, x=abs(vUv.y)*20.;
        if (t>end) discard;
        float wave=pow(.5+.5*sin(t*43.-time*2.5),6.);
        float fade=smoothstep(0.,.041,t)*(1.-smoothstep(.931,.986,t));
        fade*=1.-smoothstep(.0,.3,spread);
        vec3 c=vec3(1.,.93,.59)*(1.-smoothstep(.35,1.92,x));
        c+=vec3(1.,.59,.12)*(.53*exp(-x*.33)+.17*exp(-x*.14))*(.85+wave*.47);
        gl_FragColor=vec4(c,fade);
      }`});h.forceSinglePass=!0,a.add(new ie(c,h));const m=H(o,16773022,0,0,0,134,134,1),v=H(t,16753426,0,0,0,235,235,1);return a.add(m,v),{group:a,update(u,y){const x=O((u-2.03)/2.44,0,1);l.value=pe(x,_(x,0,1),.44),m.visible=v.visible=u<4.69,m.visible&&(m.position.copy(xe(l.value)),v.position.copy(m.position));const b=_(u,2,2.22)*(1-_(u,4.4,4.69));m.material.opacity=b*3,v.material.opacity=b*1.3,a.visible=y<.31}}}const Le=[.74,.005,.025],ge=[.86,.62,.3],io=[.91,.89,.85],ro=[.036,.16,.43],so=[.045,.36,.135],dt=`
  uniform float time, spread, rise;
  attribute vec3 origin, target, tint;
  attribute float radius;
  varying vec3 vN, vTint;
  varying float vSeed;
  #ifdef ROUND
    varying float depthSpan;
  #endif
  void main(){
    float h = (origin.y + 390.) / 740.;
    float seed = fract(origin.x * .0625 + origin.y * .32);
    float grown = smoothstep(h - .06, h + .25, rise + seed * .09);
    float blend = smoothstep(seed*.16, .87+seed*.13, spread);
    float scale = grown * mix(1., .20 + .34 * seed, blend);
    vec3 to = target;
    to.y += sin(time * .45 + seed * 20.) * 18.;
    vec3 pos = mix(origin, to, blend);
    float flying = (1. - grown);
    pos.xz *= 1. + flying * (.65+seed);
    pos.y += flying * (seed - .3) * 500.;
    float turn = flying * 2.8 + (seed - .5) * sin(blend * 3.14159) * 2.;
    pos.xz = mat2(cos(turn),sin(turn),-sin(turn),cos(turn)) * pos.xz;
    #ifdef ROUND
      vec4 mv = modelViewMatrix * vec4(pos, 1.);
      mv.xy += position.xy * radius * scale;
      depthSpan = -.5 * projectionMatrix[2][2] * radius * scale;
      vN = vec3(position.xy,0.);
    #else
      vec4 mv = modelViewMatrix * vec4(pos + position * radius * scale, 1.);
      vN = normalMatrix * normal;
    #endif
    gl_Position = projectionMatrix * mv;
    vTint = tint;
    vSeed = seed;
  }`,ft=`
  varying vec3 vN, vTint;
  varying float vSeed;
  #ifdef ROUND
    varying float depthSpan;
  #endif
  uniform float time;
  float glare(vec3 n, vec3 d, float power) {
    return pow(max(0.,dot(n,normalize(d))),power);
  }
  void main(){
    #ifdef ROUND
      // Orthographic ray/sphere intersection. Evaluate just the front surface
      // and its exact depth instead of rasterizing hundreds of tiny triangles.
      float z2 = 1. - dot(vN.xy,vN.xy);
      if (z2 < 0.) discard;
      vec3 n = vec3(vN.xy, sqrt(z2));
      gl_FragDepth = gl_FragCoord.z - n.z * depthSpan;
    #else
      vec3 n = normalize(vN);
    #endif
    vec3 r = reflect(vec3(0.,0.,-1.),n);
    float fresnel = pow(1.-max(n.z,0.), 3.);
    float skylight = smoothstep(.04, .93, r.y);
    float ground = 1.-smoothstep(-1., -.46, r.y);
    float ripple = sin(r.x * 23. + sin(18.*r.z) * 1.7 + vSeed*20.);
    vec3 env = vTint * (0.084 + skylight*(.55+.14*ripple) + ground*.30);
    env += vTint * (.49 * glare(n, vec3(-.38,.58,1.),5.) + .22 * glare(n,vec3(.4,-.45,1.),12.));
    env += vTint * fresnel * (.86 + .13*ripple);
    env += vec3(.12,.105,.045)*smoothstep(.45,1.,r.y);
    // Warm room reflected along the lower hemisphere and a narrow softbox.
    float horizon = exp(-pow(abs(r.y+.48+ripple*.046)*9.,2.));
    env += mix(vTint, vec3(1.,.67,.2),.37)*horizon*(.04+.14*max(0.,ripple));
    env += vec3(.75,.48,.25) * glare(n, vec3(.88,.10,.5),55.)*.64;
    float key = glare(n,vec3(-.29,.53,1.),80.);
    float sharp = glare(n,vec3(-.29,.53,1.),275.);
    float fill = glare(n,vec3(.46,.58,1.),145.);
    float bounce = glare(n,vec3(-.56,-.5,.65),280.);
    env += vec3(1.,.98,.83) * (key*.44 + sharp*1.17 + .63*fill + .55*bounce);
    env += vec3(.96,.88,.47) * glare(n,vec3(-.9,-.24,.25),63.)*.7;
    env += vec3(1.,.81,.41)*glare(n, vec3(.05,.89,.34), 48.);
    gl_FragColor=vec4(env,1.);
  }`;function ye(e,t,o){const n=new Yt().copy(e);n.instanceCount=t.length;for(const[i,r]of Object.entries({origin:3,target:3,tint:3,radius:1}))n.setAttribute(i,new Xt(new Float32Array(t.flatMap(d=>d[i])),r));const s=new ie(n,o);return s.frustumCulled=!1,s}function lo(e,t){const o=re(81921),n=new ae,s=new Y({vertexShader:dt,fragmentShader:ft,uniforms:e}),i=[],r=[],d=[],a=[Le,ge,Le,ge,io,Le,ro,ge],l=(x,b,f,p)=>x.push({origin:b.toArray(),target:kt(o).toArray(),radius:f,tint:p}),c=[];for(let x=0;x<2300&&i.length<99;x++){const b=Math.sqrt(o())*.93+.025,f=N*o(),p=ze(b,f,20+o()*12),w=(11.3+10.7*o())*(.85+b*.24);if(!c.some(g=>g.p.distanceTo(p)<w+g.r+19)){if(c.push({p,r:w}),c.length%11===5&&d.length<11){l(d,p,w*1.09,ge);continue}if(l(i,p,w,a[Math.floor(o()*a.length)]),o()<.15){const g=p.clone().add(new G(Math.cos(f)*w*1.54,-w*.95,-Math.sin(f)*w*1.54));l(i,g,w*.71,Le)}}}for(let x=0;x<2550;x++){const b=o()**.66,f=ze(b,N*o(),o()*43-25),p=1.95+6.8*o()**2;c.some(w=>w.p.distanceTo(f)<p+w.r+3)||l(r,f,p,o()<.67?so:a[Math.floor(o()*a.length)])}const h=new Y({defines:{ROUND:1},vertexShader:dt,fragmentShader:ft,uniforms:e});n.add(ye(new Ke(2,2),[...i,...r],h));const m=(x,b=16)=>new Ht(x.map(([f,p])=>new ke(f,p)),b),v=[...i,...d].map(x=>({...x,tint:ge}));n.add(ye(m([[.26,.92],[.26,1.18],[.18,1.21],[.14,1.29],[0,1.29]],t?8:16),v,s));const u=new Bt(.16,.036,t?3:4,t?6:10);n.add(ye(u.translate(0,1.4,0),v,s)),n.add(ye(m([[.05,-.85],[.75,-.81],[1,-.77],[1,-.65],[.85,-.53],[.66,-.15],[.58,.62],[.48,.84],[.25,.98],[0,1]]),d,s));const y=new Wt(.23,t?6:12,t?4:8);return n.add(ye(y.translate(0,-.87,0),d,s)),n}function co(e){const t=document.createElement("canvas");t.width=512,t.height=256;const o=t.getContext("2d");function n(i,r,d,a,l,c,h){const m=Math.cos(d),v=Math.sin(d);o.strokeStyle="#595422",o.lineWidth=2,o.beginPath(),o.moveTo(i,r),o.lineTo(i+m*a,r+v*a),o.stroke();for(let u=0;u<c;u++){const y=u/c,x=u%2?1:-1,b=d+x*(.24+1.04*e())*(1-.42*y),f=l*(.4+.72*e())*(1.24-.72*y),p=i+m*y*a,w=r+v*y*a,g=p+f*Math.cos(b),S=w+f*Math.sin(b),M=h*(.4+.8*e())*(.72+y*.52),k=o.createLinearGradient(p,w,g,S);k.addColorStop(0,"#092706"),k.addColorStop(.6,"rgb("+[53,94,15].map(T=>T*M).join()+")"),k.addColorStop(1,"rgb("+[178,197,52].map(T=>T*M).join()+")"),o.fillStyle=k;const P=1.6+e()*1.7;o.beginPath(),o.moveTo(p,w),o.lineTo((p+g)/2+v*P,(w+S)/2-m*P),o.lineTo(g,S),o.lineTo((p+g)/2-v*P,(w+S)/2+m*P),o.fill()}}for(let i=0;i<16;i++){const r=i/16,d=(i%2?1:-1)*(.38+e()*.32);n(5+r*319,128,d,150-58*r,42,115,.56+r*.53)}n(0,128,0,463,55,390,1.08);const s=new xt(t);return s.anisotropy=1,s}function fo(e){const t=re(12456),o=new ae,n=[],s=[],i=[],r=[],d=new G;function a(h,m,v,u){const y=h.clone().sub(m),x=n.length/3;for(let b=0;b<4;b++){const f=b/3;for(const p of[-1,1])d.copy(y).addScaledVector(m,f).addScaledVector(v,p),d.y-=.088*m.length()*Math.sin(f*Math.PI),n.push(d.x,d.y,d.z),i.push((.43+f*f*.71)*u),s.push(f,(p+1)/2);if(b>0){const p=x+b*2;r.push(p-2,p-1,p,p,p-1,p+1)}}}for(let h=0;h<15;h++){const m=(h+.58)/14.58,v=Math.floor(21+m*69);for(let u=0;u<v;u++){const y=N*(u+.47*t())/v+h*2.4,x=(t()-.5)*.012,b=(t()-.4)*18,f=.66+m*.42;for(let p=0;p<5;p++){const w=y+(t()-.5)*.26,g=ze(m+x-p*.013,w,(38+b-p*13+11*t())*f),S=w+(t()-.5)*1.42,M=Math.min((71+t()*47)*f,Math.hypot(g.x,g.z)*.86),k=p===0?-.32:-.15-.41*t(),P=new G(Math.sin(S)*M,k*M,Math.cos(S)*M),T=new G(Math.cos(S),0,-Math.sin(S));T.applyAxisAngle(P.clone().normalize(),(t()-.5)*2.7),T.multiplyScalar(M*.245);const E=(1.02+t()*.75)*(1-p*.16);p<4&&a(g,P,T,E)}}}const l=new ie(ve({position:[n,3],uv:[s,2],shade:[i,1]},r),new Y({uniforms:{...e,sprig:{value:co(t)}},vertexShader:`
      attribute float shade;
      uniform float rise;
      uniform float spread;
      varying float vShade;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        float h = (position.y + 408.) / 760.;
        float grow = smoothstep(h-.1,h+.16,rise) * (1.-smoothstep(.0,.38,spread));
        vec3 p = position;
        p.xz *= grow;
        p.y -= (1.-grow)*85.;
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        vShade = shade * (1.06 + 0.15 * sin(position.x * .09 + position.z * .12)) * grow;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform sampler2D sprig;
      varying vec2 vUv;
      varying float vShade;
      void main() {
        vec4 texel = texture2D(sprig, vUv);
        if (texel.a < 0.41) discard;
        gl_FragColor = vec4(texel.rgb * vShade * vec3(1., .99, .82)+vec3(.013,.034,.002), 1.);
      }`,side:Ze}));o.add(l);const c=new ie(new Zt(330,750,48,36),new Y({uniforms:e,vertexShader:`
      uniform float rise;
      uniform float spread;
      void main(){
        float h = (position.y + 400.) / 760.;
        float grow = smoothstep(h-.08,h+.14,rise) * (1.-smoothstep(.0,.38,spread));
        vec3 p = position;
        p.xz *= grow;
        p.y -= (1.-grow)*85.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
      }`,fragmentShader:"void main(){gl_FragColor=vec4(.008,.064,.022,1.);}"}));return c.position.y=-5,o.add(c),o}function Je(e,t,o){const n=new Y({transparent:!0,depthWrite:!1,blending:Pe,uniforms:t,vertexShader:`
      uniform float time, intro, spread, rise, dpr;
      attribute vec4 props;
      attribute vec3 tint;
      varying vec3 vColor;
      varying float vType;
      `+o,fragmentShader:`
      varying float vType;
      varying vec3 vColor;
      void main(){
        vec2 p = (gl_PointCoord - .5) * 2.;
        float d = length(p);
        if(d>1.) discard;
        float a;
        if(vType < .5) {
          a = 1.0 - smoothstep(.1, .99, d);
        } else if(vType<1.5){
          a = pow(1.-d,2.8)*.53 + .69 * exp(-d*10.);
          a += (1.-smoothstep(.018,.065,d)) * 1.65;
          vec2 q = abs(p);
          float rays = min(min(q.x,q.y), abs(q.x-q.y)*.92);
          a += .66*pow(max(0.,1.-rays*25.),3.) * (1.-smoothstep(.0,.86,d));
        } else if(vType<2.5) {
          a = (1. - smoothstep(.68,.97,d))*(.56+.3*d);
        } else {
          a = (1.-d)*(1.-d)*.35;
        }
        gl_FragColor = vec4(vColor*a, 1.);
      }`}),s=new $e(ve(e),n);return s.frustumCulled=!1,s.renderOrder=5,s}function po(e){const t=re(834909),o=[],n=[],s=[],i=[],r=[[1,.68,.16],[1,.88,.37],[1,.76,.19],[1,.92,.57],[1,.54,.14],[1,.82,.32]],d=[...r,[.11,.93,.66],[.04,.54,.2]];for(let a=0;a<32e3;a++){const l=a<560,c=a>=560&&a<850,h=a>=850&&a<1140,m=a>=1140&&a<2640,v=Math.pow(t(),.69),u=m?xe(1-v):ze(v,t()*N,(t()-(l||h?.09:.27))*62);m&&(u.x+=(t()-.5)*26,u.y+=(t()-.5)*18,u.z+=(t()-.5)*26),c&&u.multiplyScalar(1+t()*.39),o.push(...u.toArray()),s.push(...kt(t).toArray()),i.push(...(a<4800?r:d)[Math.floor(t()*(a<4800?r.length:d.length))]);const y=l?16+42*t()**2:c?5+t()*17:h?32+70*t():1.1+2.95*t()**3,x=l?.71+t()*.68:c?.04+.15*t():h?.36:m?.48:a<5100?1:0;n.push(t(),y,x,l?1:c?2:h?3:0)}return Je({position:[o,3],props:[n,4],tint:[i,3],target:[s,3]},e,`
    attribute vec3 target;
    void main(){
      float seed=props.x;
      float phase=seed*392.;
      float appear=1., wave=0., blend=spread;
      vec3 pt=target;
      if(spread>0.){
        pt.y+=sin(time*.41+phase)*18.;
        pt.x+=cos(time*.49+phase)*9.;
      }
      if(spread<1.){
        float h=(position.y+395.) / 748.;
        appear=smoothstep(h-.27, h+.16, rise+.17*seed);
        wave=sin(appear*3.14159);
        blend=smoothstep(seed*.19, .86+seed*.14,spread);
        float amount=1.-appear;
        vec3 origin=position;
        origin.xz*=1.+amount*(.1+seed*1.9);
        origin.y+=amount*(seed-.37)*730.;
        pt=mix(origin,pt,blend);
        float angle=amount*2.8+(seed-.5)*sin(blend*3.14159)*2.;
        pt.xz = mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*pt.xz;
      }
      vec4 mv=modelViewMatrix*vec4(pt,1.);
      gl_Position=projectionMatrix*mv;
      float pulse=.67+.33*sin(phase+time*(.75+2.2*seed));
      vType=props.w;
      float intensity = mix(props.z, vType==0. ? .84 : max(props.z,.36),blend);
      float depth = 1.+(mv.z+2010.)*.00053*blend;
      float strength = (intensity + wave*.92) * pulse * depth * appear;
      float baseSize = props.y * dpr * depth;
      gl_PointSize = max(1.,baseSize*(1.+wave*.5) * mix(1.,vType==2.?2.85:1.2,blend));
      vColor = tint*strength;
      if(strength<.008) gl_Position.x=3.*gl_Position.w;
    }`)}function uo(e){const t=re(943173),o=[],n=[],s=[];for(let i=0;i<2600;i++){const r=(i>=1850?.2+(t()-.5)*.6:t()-.5)*D,d=(i>=1850?.12+(t()-.5)*.61:t()-.5)*ue;o.push(r,d,i<160?540:-1170);const a=i<95,l=i>=95&&i<160,c=t()<.6,h=a?8+18*t():l?4+22*t():(i>=1850?1.4:1.1)+2.9*t()**3;n.push(t(),h,l?.03+.12*t():.33+t()*.88,a?1:l?2:0),s.push(...c?[1,.8,.4]:[.8,1,.96])}return Je({position:[o,3],props:[n,4],tint:[s,3]},e,`
    void main(){
      float seed=props.x;
      vType=props.w;
      vec3 pt=position;
      pt.y=mod(pt.y+500.-(4.+14.*seed)*time,1000.)-500.;
      pt.x+=sin(time*.36+seed*52.)*13.;
      vec4 mv=modelViewMatrix*vec4(pt,1.);
      gl_Position=projectionMatrix*mv;
      gl_PointSize=max(1.,props.y*dpr);
      float nearText=(1.-smoothstep(235.,420.,abs(pt.x+439.)))*(1.-smoothstep(237.,389.,abs(pt.y)));
      vColor = tint * props.z*(.67+.33*sin(seed*626.+time*1.69))*(1.-.77*nearText*(1.-spread));
    }`)}function ho(e){const t=re(15463),o=[],n=[],s=[];for(let i=0;i<2400;i++){const r=t()*2.91,d=St(r),a=t()<.08;o.push(d[0]+(t()-.5)*27,d[1]+(t()-.5)*25,45),n.push(r,a?10+32*t():2+4*t(),t(),a?1:0),s.push(1,.48+.47*t(),.08+.42*t())}return Je({position:[o,3],props:[n,4],tint:[s,3]},e,`
    void main(){
      vType=props.w;
      float age=intro-props.x;
      float seed=props.z;
      vec3 pt=position;
      pt.y+=age*seed*129.-age*age*257.;
      pt.x+=sin(seed*463.)*age*115.;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(pt,1.);
      gl_PointSize=props.y*dpr;
      vColor=tint*(1.-smoothstep(0.,.18+seed*.54,age))*(1.+vType);
      if(age<0.||age>.75||pt.y< -428.) gl_Position.x=3.*gl_Position.w;
    }`)}const mo=`
  vec3 laserMeteor(vec2 p) {
    float clockTime = intro < 5.0 ? intro : time;
    float age = mod(clockTime + 7.1, 7.8);
    if (age >= 1.04) return vec3(0.);

    // A single descending streak, starting at a different longitude each pass.
    float n = floor((clockTime + 7.1) / 7.8);
    vec2 start = vec2(905. - 360. * fract(n * .618), 9.);
    const vec2 heading = vec2(-.94386, .33035);
    vec2 v = p - start - heading * (age * 438.);
    float back = -dot(v, heading);
    float away = abs(dot(v, vec2(heading.y, -heading.x)));
    if (back < -28. || back > 110. || away > 28.) return vec3(0.);

    float power = smoothstep(0., .18, age) * (1. - smoothstep(.72, 1.04, age));
    float tail = (1. - smoothstep(.0, 105., back)) * smoothstep(-1., 2., back);
    float head = dot(v,v);
    vec3 light = vec3(.62,.81,1.) * tail *
       (.86*exp2(-away*away*.85) + .13*exp2(-away*away*.05));
    light += vec3(1.,.94,.76) * (1.6*exp2(-head*.19) + .40*exp2(-head*.014));
    return light * power;
  }

  vec3 laserSky(vec3 sky, vec2 pixel) {
    if (pixel.y > 260.) return sky;
    vec2 p = pixel + parallax * vec2(-4., 2.);
    float x = p.x;
    float falloff = 1. - smoothstep(209., 260., pixel.y);
    float arc = 105. - 54. * cos(.00286*x - .23)
                - 12. * sin(.0104*x) - 19.*smoothstep(1340., 1672., x);
    float offset = pixel.y - arc;

    // Isolate excess green to retain the existing starlight and gold highlights.
    // Keep the small mint firework out of the colour mask.
    float band = falloff * (1. - smoothstep(72., 107., abs(offset)));
    float green = max(0., sky.g - max(sky.r,sky.b) - .009) * band;
    sky.g -= green;
    sky += laserMeteor(p);
    if (abs(offset) > 108.) return sky;

    float t = time;
    float wave = sin(.0074*x - .89*t);
    float curl = sin(.012*x + .71*t + wave);
    float drift = 15. * wave + 7. * curl;
    float d = p.y - arc - drift;
    float pulse = .5 + .5 * cos(.0102*x - 2.05*t);
    float crest = pulse * pulse;
    crest *= crest;
    float hue = .5 + .5 * cos(.0048*x + .63*t + .44*wave);
    vec3 tint = mix(vec3(.20,.80,1.), vec3(.60,.41,1.), hue);
    vec3 ice = mix(tint,vec3(.78,.94,1.),.35);

    // Move only the diffuse filaments of the old band. The stars stay still.
    float mist = 0.;
    if (abs(d) < 77.) {
      vec2 uv = vec2(pixel.x + 11. * curl, 941. - pixel.y + drift) / vec2(1672.,941.);
      vec3 sampleRGB = textureLod(plate, uv, 0.).rgb;
      mist = max(0., sampleRGB.g - max(sampleRGB.r, sampleRGB.b) - .015)
             * (1. - smoothstep(60., 77., abs(d)));
    }
    float broad = exp2(-d*d*.00144);
    vec3 haze = tint * (.46*mist + .057*broad) * (.66 + .41*pulse);

    // Overlapping beams travel at slightly different angles and speeds.
    float b = d + 12. * sin(.0061*x + 1.07*t) - 4.*curl;
    float c = d - 7.5 * curl + 4.*wave;
    vec3 rays = ice * (.31*exp2(-d*d*.94) + .135*exp2(-d*d*.043));
    rays += tint * (.22*exp2(-b*b*.76) + .088*exp2(-b*b*.041));
    rays += vec3(.38,.68,1.) * .13*exp2(-c*c*1.25);
    vec3 light = haze + rays * (.48 + .66*crest + .19*wave*wave);
    return sky + light * band * (1. - clamp(sky, 0., 1.));
  }
`,we=[[86,235,-1310,94,3.07,9.73,54,[.48,.92,.85]],[905,284,-492,124,3.93,6.83,99,[1,.757,.435]],[1346,390,-944,131,4.32,6.83,80,[.84,.668,.45]],[1503,238,-1300,82,6.87,6.83,47,[1,.753,.533]],[833,392,-1180,85,8.52,6.83,51,[1,.753,.377]]],pt=37;function vo(e){const t=re(8221),o=[],n=[],s=[],i=[],r=we.map(()=>new Kt),d=[];for(const[m,[v,u,y,x,b,f,p,w]]of we.entries()){const g=[D*(v/1672-.5),ue*(.5-u/941),y],S=(k,P,T,E)=>{o.push(...g),n.push(...k,x),s.push(m,P,T,E),i.push(...w)},M=o.length/3;S([0,0,0],0,-1,1);for(let k=0;k<p;k++){const P=t(),T=1-2*(k+P)/p,E=N*(k*.381966+.018*t()),j=.48+.69*Math.pow(t(),.67),B=Math.sqrt(1-T*T)*j,W=[B*Math.cos(E),B*Math.sin(E),T*j],q=.42+.58*t();S(W,P,0,q),S(W,P,-2,q);for(let F=1;F<=pt;F++)S(W,P,(F-.48+t()*.28)/pt,q*(.31+.69*t()))}d.push([M,o.length/3])}const a=ve({position:[o,3],flight:[n,4],data:[s,4],tint:[i,3]}),l=new Y({uniforms:{...e,shellAge:{value:r}},depthWrite:!1,transparent:!0,blending:Pe,vertexShader:`
      uniform float dpr, spread;
      uniform vec2 parallax;
      uniform vec4 shellAge[5];
      attribute vec4 data,flight;
      attribute vec3 tint;
      varying vec3 glow;
      void main(){
        gl_Position=vec4(2.,2.,2.,1.);
        gl_PointSize=1.;
        vec4 shot=shellAge[int(data.x)];
        float seed=data.y, tail=data.z;
        float a=shot.x - seed*.075;
        if(a<=0. || a>3.05) return;
        float r = flight.w;
        float cameraZ = 1210.;
        float distance = cameraZ-position.z;
        float size = cameraZ/distance;
        vec3 p=position;
        vec2 drift=parallax * (1290.+p.z)*.021;
        p.xy += shot.yz + drift;
        float intensity;
        vec3 color = tint;
        if (tail == -1.) {
          // Soft illumination of the smoke, strongest at ignition.
          intensity = .36*exp(-a*1.24)+.72*exp(-a*7.5);
          gl_PointSize = (2.1+1.1*a)*r*size*dpr;
        } else {
          float life=1.59+1.57*seed;
          if(a>life) return;
          bool core = tail == 0.;
          bool halo = tail < 0.;
          float track = max(0.,tail);
          float lag = min(a, .95 + a*.26) * track;
          float t = a - lag;
          float speed = 1.94 + seed*.92;
          float reach=(1.-exp(-t*speed))*shot.w;
          vec3 travelled=flight.xyz * reach;
          float fall=(.046+.122*seed)*t*t;
          travelled.y-=fall;
          travelled.x+=fall*(seed-.34)*.24;
          travelled*=r;
          float depth=cameraZ/(distance-travelled.z);
          p.xy+=travelled.xy*depth + parallax*travelled.z*.114;
          p.z+=travelled.z;
          float scatter = .92 + flight.z*.52;
          float flicker = .84 + .16*sin(41.*a+seed*131.);
          float fade = 1.-smoothstep(.42+seed*.43,life,a);
          if(core || halo){
            gl_PointSize=(halo? 24. : 6.7)*depth*(.70+.39*scatter)*dpr;
            intensity=(halo?.22:2.37) * flicker;
            color = mix(color,vec3(1.,.95,.76), .37);
          } else {
            float sparkle=.21+.79*abs(sin(193.*seed+545.*track+t*6.3));
            gl_PointSize=(5.3 + seed*1.55)*depth*(1.-.16*track)*dpr;
            intensity=1.05*(1.-smoothstep(.17,1.,track))*sparkle;
          }
          intensity*=data.w*scatter*fade*smoothstep(.045,.21,a);
          intensity*=1.-smoothstep(1.,1.45,abs(travelled.y/r));
        }
        glow=color*intensity*(1.-spread)*smoothstep(.0,.066,a)*sqrt(size);
        gl_PointSize=max(gl_PointSize,1.55);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec3 glow;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float x=dot(p,p);
        gl_FragColor=vec4(glow*(exp2(-x*28.)+.085*exp2(-x*14.)),1.);
      }`}),c=new $e(a,l);c.renderOrder=-98,c.frustumCulled=!1;let h=null;return c.onBeforeRender=()=>{const m=e.intro.value,v=e.time.value;m<5?h=null:h??=v-5;const u=m<5?m:v-h;let y=1/0,x=0;for(let b=0;b<we.length;b++){const f=we[b][4],p=we[b][5],w=u-f,g=Math.max(0,Math.floor(w/p)),S=w-g*p;r[b].set(S,28*Math.sin(g*4.1+b*2)*Math.min(g,1),31*Math.sin(g*5.1),1+.11*Math.sin(g*2.7)),S>=0&&S<3.15&&(y=Math.min(y,d[b][0]),x=d[b][1])}x&&e.spread.value<.98?a.setDrawRange(y,x-y):a.setDrawRange(0,0)},c}const zt=[[32,.49],[207,1.1],[le,1.55]];function go(e){const t=[],o=[],n=re(471);for(const[r,d]of zt)for(let a=0;a<55;a++){const l=(a%2?1:-1)*(35+n()*210),c=70+n()*205,h=d+n()*.06;for(let m=0;m<4;m++)t.push(r,-420+n()*4,-1200),o.push(l,c,h+m*.008,m/4)}const s=ve({position:[t,3],velocity:[o,4]}),i=new $e(s,new Y({uniforms:e,depthWrite:!1,transparent:!0,blending:Pe,vertexShader:`
      attribute vec4 velocity;
      uniform float intro,dpr;
      varying float glow;
      void main(){
        float t=intro-velocity.z;
        vec3 p=position;
        p.xy+=velocity.xy*t;
        p.y-=550.*t*t;
        glow=step(0.,t)*smoothstep(-424.,-414.,p.y)*(1.-velocity.w);
        gl_PointSize=(velocity.w==0.?9.5:3.5)*dpr;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying float glow;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float d=dot(p,p);
        gl_FragColor=vec4(vec3(1.,.78,.27)*glow*(exp2(-d*125.)+.19*exp2(-d*26.)),1.);
      }`}));return i.renderOrder=-99,i.frustumCulled=!1,i}const yo=`
  uniform sampler2D plate;
  uniform float time, intro, spread, starX, starY;
  uniform vec2 parallax;
  uniform vec2 taps[3];
  varying vec2 vUv;
  const vec3 gold = vec3(1.,.61,.16);
  float sq(float x) { return x*x; }
  ${mo}

  // The fireworks have their own depth and timing. Sample only the night
  // behind those three areas, retaining the aurora, snow and falling lights.
  vec3 nightSky(vec2 pixel) {
    vec3 sky=texture2D(plate,vUv).rgb;
    float y=pixel.y;
    if(y<114. || y>656.) return sky;
    float x=pixel.x;
    float small=(1.-smoothstep(81.,102.,abs(x-85.))) *
      smoothstep(144.,170.,y)*(1.-smoothstep(328.,382.,y));
    float center=1.-smoothstep(186.,219.,abs(x-888.));
    float side=1.-smoothstep(187.,218.,abs(x-1437.));
    float mask=max(small,max(center,side)*smoothstep(118.,155.,y)*
      (1.-smoothstep(490.,650.,y)));
    if (mask>.001) {
      float haze = 1. - smoothstep(100.,490.,y);
      vec3 mist=vec3(.001,.067,.063) + vec3(.002,.019,.024)*haze;
      sky=mix(sky,mist,mask);
    }
    return sky;
  }

  vec3 water(vec2 world) {
    float depth = -world.y - 420.;
    float grain = sin(world.x * .13 + depth * 1.32 + time*2.4) *
                  sin(world.x * .037 - depth * .8 + time*3.);
    float wave = 0.;
    float glint = 0.;
    float warp = 0.;
    if (intro < 3.21) for(int i=0;i<3;i++) {
      float age = intro - taps[i].y;
      if(age < 0. || age > 1.65) continue;
      vec2 q = vec2(world.x-taps[i].x,depth);
      float r = length(q*vec2(1.,5.9)) + 2.4*grain;
      float radius = 164.*log(1.+age*2.25);
      float delta = r - radius;
      float fade = (1.-smoothstep(.26,1.65,age))*smoothstep(-25.,-12.,depth);
      float crest = cos(delta * .195)*exp(-abs(delta)*.022);
      warp += crest * fade * 2.7;
      wave += fade * (1. + .5*grain) * (.76*exp(-sq(delta*.12)) +
          .54*exp(-sq((delta+32.)*.122)) + .21*exp(-sq((delta+63.)*.14)));
      glint += 1.55 * exp(-age*6. - length(q*vec2(.018,.082)));
    }
    vec2 uv = vUv + vec2(1.9*grain,warp+.53*grain)/vec2(1777.778,1000.)
                   * smoothstep(-17.,0.,depth);
    vec3 c = texture2D(plate,uv).rgb;
    if (intro > 2.35) return c + gold*(wave + glint);
    float altitude = max(starY+420.,0.);
    float x = world.x-starX + grain*(4. + max(depth,0.)*.19);
    float y = depth - altitude*.74 + 1.9*grain + warp;
    float reflection = exp(-abs(x)*.031 - abs(y)*.013) * (.84 + grain*.55);
    // A reflected five-point star, broken up by the ripples.
    float a = atan(x, y+.0001);
    float d = length(vec2(x,y*1.38)) - 20. - 8.*cos(a*5.);
    reflection += (1. - smoothstep(-4.,3.,d)) * (.84 + .31*grain);
    reflection *= smoothstep(-5.,4.,depth);
    return c + gold*(wave + glint + reflection) + vec3(.23,.24,.12)*sq(reflection);
  }

  void main() {
    vec2 world = (vUv-.5)*vec2(1777.77778,1000.);
    vec2 pixel = vec2(vUv.x,1.-vUv.y)*vec2(1672.,941.);
    vec3 c;
    if(world.y < -389.) c = water(world);
    else c = laserSky(nightSky(pixel), pixel);
    gl_FragColor = vec4(c*mix(vec3(1.),vec3(.19,.28,.25),spread),1.);
  }`;async function wo(e){e.parallax??={value:new ke};const t=await new $t().loadAsync("./night.png"),o=new ae,n=new ie(new Ke(D,ue),new Y({uniforms:{...e,plate:{value:t},taps:{value:zt.map(c=>new ke(...c))}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:yo,depthWrite:!1}));n.position.z=-1500,n.renderOrder=-100,o.renderOrder=-100;const s=vo(e),i=go(e);n.onBeforeRender=()=>{const c=e.intro.value;i.geometry.setDrawRange(0,c>.49&&c<2.22?1/0:0)},o.add(n,s,i);const r=[[1336,860],[1336,812],[1348,810],[1348,799],[1353,798],[1353,769],[1363,765],[1361,760],[1367,752],[1375,750],[1382,755],[1389,748],[1397,751],[1404,756],[1402,764],[1416,766],[1416,705],[1448,699],[1443,695],[1444,684],[1451,681],[1463,679],[1479,688],[1488,680],[1502,673],[1514,677],[1520,684],[1521,694],[1514,700],[1556,704],[1556,729],[1575,734],[1600,753],[1622,755],[1622,860]],d=new Jt(r.map(([c,h])=>new ke((c/1672-.5)*D,(.5-h/941)*ue))),a=new ie(new Qt(d),new Y({uniforms:{...e,plate:{value:t}},transparent:!0,depthWrite:!1,vertexShader:`varying vec2 st; void main(){
      st = position.xy / vec2(1777.7778,1000.)+.5;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`varying vec2 st; uniform sampler2D plate; uniform float spread;
      void main(){
        gl_FragColor=vec4(texture2D(plate,st).rgb,1.-smoothstep(.0,.63,spread));
      }`}));a.position.z=610,a.renderOrder=19;const l=new ae;return l.add(o,a),l.userData.sky=n,l.userData.sparks=s,l}function bo(e,t){const o=new lt(1,1,{samples:t}),n=new lt(1,1,{depthBuffer:!1,generateMipmaps:!0,minFilter:eo}),s=new Mt(-1,1,1,-1,0,1),i=new Ke(2,2),r=l=>new ie(i,new Y({depthTest:!1,depthWrite:!1,uniforms:{frame:{value:o.texture},lights:{value:n.texture}},vertexShader:`varying vec2 st;
      void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:"uniform sampler2D frame,lights; varying vec2 st;"+l})),d=r(`
    void main(){
      vec3 c=texture2D(frame,st).rgb;
      float strength=smoothstep(.3,.91,dot(c,vec3(.37,.53,.1)));
      gl_FragColor=vec4(c*strength,1.);
    }`),a=r(`
    void main(){
      vec3 c=texture2D(frame,st).rgb;
      vec3 near=textureLod(lights,st,1.35).rgb;
      vec3 mid=textureLod(lights,st,2.75).rgb;
      vec3 far=textureLod(lights,st,4.26).rgb;
      vec3 halo=(near*.24+mid*.45+far*.52)*vec3(1.,.79,.46);
      c+=halo*(1.-c);
      gl_FragColor=vec4(c,1.);
    }`);return{resize(l,c){o.setSize(l,c),n.setSize(l>>1,c>>1)},render(l,c){e.setRenderTarget(o),e.render(l,c),e.setRenderTarget(n),e.render(d,s),e.setRenderTarget(null),e.render(a,s)}}}async function xo(e,{capture:t=!1}={}){const o=new It({canvas:e,antialias:!1,alpha:!1,powerPreference:"high-performance"});o.setClearColor(5397);const n=o.getContext(),s=n.getExtension("WEBGL_debug_renderer_info"),i=s?n.getParameter(s.UNMASKED_RENDERER_WEBGL):"",r=!t&&/SwiftShader|Basic Render|llvmpipe|Software Renderer|WARP/i.test(i),d=bo(o,t?4:r?0:2),a=new Mt(-D/2,D/2,ue/2,-ue/2,.1,5e3);a.position.z=2e3;const l=new to,c={time:{value:0},spread:{value:0},intro:{value:0},rise:{value:-1},dpr:{value:1},starX:{value:0},starY:{value:0},parallax:{value:new ke}},h=wo(c),m=ct(),v=ct(!0),u=new ae,y=fo(c),x=lo(c,r),b=po(c),f=ao(c,m,v),p=no(m,v),w=ho(c),g=H(m,16757794,le,-442,430,425,65,1.28),S=H(m,16770454,le,-443,432,175,28,1),M=H(m,2207341,0,0,-970,2100,1180,.6);u.rotation.order="XYZ",u.add(y,x,b,f.group);const k=await h;l.add(k,uo(c),u,p.group,w,g,S,M);const P=[1024,1280,1600,1920];let T=r?0:P.length-1,E=r?20480:32e3,j=E,B=0,W=0,q=0,F=8;function Ce(){const A=O(Math.round(e.clientWidth*window.devicePixelRatio),1024,P[T]);A===e.width&&c.dpr.value===A/D||(o.setSize(A,Math.round(A*9/16),!1),d.resize(A,Math.round(A*9/16)),c.dpr.value=A/D)}Ce(),new ResizeObserver(Ce).observe(e);function Rt(A,I){if(!A||A>=.15||t)return;if(r&&!I){B=W=q=0;return}if(B+=A,W++,B<1.15)return;const R=W/B;if(W=B=0,q=R>58.5?q+1:0,r){R<58.5?E=Math.max(12288,E-4096):q>=5&&(E=Math.min(20480,E+2048),q=0);return}R<55&&T>0?(T=R<35?0:T-1,F=Math.min(32,F+4),Ce()):q>=F&&T<P.length-1&&(q=0,T++,Ce())}function rt({time:A,intro:I,spread:R,azimuth:_t,elevation:qt,viewX:Dt=0,viewY:Ot=0,covered:Ue=!1},jt){Rt(jt,R===1&&!Ue),c.time.value=A,c.intro.value=I,c.spread.value=R,c.parallax.value.set(Dt*.76+.22*Math.sin(A*.61),Ot*.76+.21*Math.cos(A*.55));const st=O((I-2.08)/2.18,0,1);c.rise.value=pe(-.21,1.29,pe(st,_(st,0,1),.32)),u.position.x=le*(1-R),u.scale.x=u.scale.z=pe(.925,1,R),u.rotation.y=_t+Math.sin(A*.27)*.064+(1-_(I,2,4.57))*1.52+R*.53*Math.sin(A*.098),u.rotation.x=.125+qt,u.rotation.z=R*.052*Math.sin(A*.35);const Ee=Ue&&R===1;k.visible=!Ee,y.visible=R<.38&&I>=2.06,b.visible=I>1.61,j+=O(E-j,-85,85);const Ft=r&&Ue?8500:j;b.geometry.setDrawRange(0,R===0&&I>=4.5?5100:Ft),x.visible=I>=2.08&&!Ee,f.update(I,R),p.update(A,I,R),c.starX.value=p.group.position.x,c.starY.value=p.group.position.y,g.material.opacity=_(I,1.56,2.9)*(1-R)*(1.2+.21*Math.sin(A*3)),S.material.opacity=g.material.opacity,w.visible=I<3.72,M.material.opacity=R*.68,M.visible=R>0&&!Ee,r||Ee?o.render(l,a):d.render(l,a)}return await o.compileAsync(l,a),rt({time:0,intro:0,spread:0,azimuth:0,elevation:0}),e.parentElement.dataset.renderer=r?"software":"webgl",rt}const Ae=[{full:"album/01.webp",thumb:"album/thumb/01.webp",width:1320,height:1598},{full:"album/02.webp",thumb:"album/thumb/02.webp",width:1086,height:1448},{full:"album/03.webp",thumb:"album/thumb/03.webp",width:1320,height:1442},{full:"album/04.webp",thumb:"album/thumb/04.webp",width:943,height:2048},{full:"album/05.webp",thumb:"album/thumb/05.webp",width:1320,height:954},{full:"album/06.webp",thumb:"album/thumb/06.webp",width:1320,height:1686},{full:"album/07.webp",thumb:"album/thumb/07.webp",width:1320,height:1725},{full:"album/08.webp",thumb:"album/thumb/08.webp",width:1320,height:729},{full:"album/09.webp",thumb:"album/thumb/09.webp",width:1320,height:1598},{full:"album/10.webp",thumb:"album/thumb/10.webp",width:943,height:2048},{full:"album/11.webp",thumb:"album/thumb/11.webp",width:1320,height:1694},{full:"album/12.webp",thumb:"album/thumb/12.webp",width:1320,height:944},{full:"album/13.webp",thumb:"album/thumb/13.webp",width:1320,height:958},{full:"album/14.webp",thumb:"album/thumb/14.webp",width:1280,height:1708},{full:"album/15.webp",thumb:"album/thumb/15.webp",width:1320,height:1726},{full:"album/16.webp",thumb:"album/thumb/16.webp",width:2048,height:1535},{full:"album/17.webp",thumb:"album/thumb/17.webp",width:1320,height:974},{full:"album/18.webp",thumb:"album/thumb/18.webp",width:1320,height:711},{full:"album/19.webp",thumb:"album/thumb/19.webp",width:1320,height:972},{full:"album/20.webp",thumb:"album/thumb/20.webp",width:1320,height:868},{full:"album/21.webp",thumb:"album/thumb/21.webp",width:1109,height:786},{full:"album/22.webp",thumb:"album/thumb/22.webp",width:1320,height:951},{full:"album/23.webp",thumb:"album/thumb/23.webp",width:1536,height:2048},{full:"album/24.webp",thumb:"album/thumb/24.webp",width:1320,height:1737},{full:"album/25.webp",thumb:"album/thumb/25.webp",width:1280,height:1704},{full:"album/26.webp",thumb:"album/thumb/26.webp",width:1708,height:1280},{full:"album/27.webp",thumb:"album/thumb/27.webp",width:1280,height:960},{full:"album/28.webp",thumb:"album/thumb/28.webp",width:1257,height:952}];function Mo(e,t){let o=0,n=null;const s=re(341),i=t.querySelector("img"),r=t.querySelector("#count"),d=new G,a=new oo,l=Ae.map(({full:f,thumb:p,width:w,height:g},S)=>{const M=document.createElement("button"),k=new Image;k.decoding="async",k.width=w,k.height=g,k.fetchPriority="low",k.src=p,k.alt="圣诞回忆 "+(S+1),M.className="photo",M.dataset.full=f,M.append(k),e.append(M),M.addEventListener("click",()=>c(S));const P=N*S*.38196601125,T=1-2*(S+.5)/Ae.length,E=Math.sqrt(1-T*T),j=182+66*s();return{node:M,image:k,ratio:w/g,angle:P,size:j,index:S,tilt:(s()-.5)*.27,base:new G(Math.sin(P)*E*825,T*434,Math.cos(P)*E*705),x:0,y:0,w:j,h:j*.8,depth:0,from:new G(le+Math.sin(P)*200,T*274,0)}});function c(f){if(!l.length)return;o=(f+l.length)%l.length;const{full:p,thumb:w,width:g,height:S}=Ae[o];i.style.aspectRatio=g+" / "+S,i.style.width="min(var(--max-width), calc(var(--max-height) * "+g/S+"))",i.src=w;const M=new Image;M.onload=()=>{t.open&&Ae[o]?.full===p&&(i.src=p)},M.src=p,i.alt=l[o].image.alt,r.textContent=o+1+" / "+l.length,t.open||t.showModal(),i.animate([{opacity:.55,scale:.93},{opacity:1,scale:1}],{duration:240,easing:"ease-out"})}t.querySelector("#prev").onclick=()=>c(o-1),t.querySelector("#next").onclick=()=>c(o+1),t.querySelector(".close").onclick=()=>t.close(),t.addEventListener("click",f=>{f.target===t&&t.close()}),t.addEventListener("keydown",f=>{f.key==="ArrowLeft"&&c(o-1),f.key==="ArrowRight"&&c(o+1)});const h=new Map(l.map(f=>[f.node,f]));function m(f){if(!f||e.hidden)return null;const p=e.getBoundingClientRect(),w=p.left+p.width*f.x,g=p.top+p.height*f.y;return h.get(document.elementFromPoint(w,g)?.closest(".photo"))||null}function v(f){return f!==n&&(n?.node.classList.remove("selected"),f?.node.classList.add("selected"),n=f),f}function u(){const f=e.clientWidth/e.clientHeight,p=f<1;a.set(0,.17,.025);const w=Math.min(1,Math.sqrt(22/Math.max(1,l.length)));for(const g of l){d.copy(g.base).applyEuler(a),g.depth=d.z;const S=1/(1-d.z/3e3),M=g.ratio,k=g.size*w*S;g.w=k*Math.min(1,M),g.h=k/Math.max(1,M),g.x=d.x*S,g.y=d.y*.92*S-22+10*Math.sin(g.angle+4.1)}for(let g=0;g<24;g++)for(let S=0;S<l.length;S++){const M=l[S];for(let T=S+1;T<l.length;T++){const E=l[T],j=M.x-E.x,B=M.y-E.y,W=(M.w+E.w)*.52+23-Math.abs(j),q=(M.h+E.h)*.52+23-Math.abs(B);if(W>0&&q>0)if(W<q){const F=(j>=0?1:-1)*W*.49;M.x+=F,E.x-=F}else{const F=(B>=0?1:-1)*q*.49;M.y+=F,E.y-=F}}const k=M.x>470?-380:-457,P=Math.abs(M.x)<300?372:452;M.x=O(M.x,-858+M.w/2,858-M.w/2),M.y=O(M.y,k+M.h/2,P-M.h/2)}if(p){const M=748/Math.ceil(l.length/4);for(const k of l){const P=Math.floor(k.index/4),T=k.index%4,E=Math.sin(k.index*3.8);k.x=D*((.5+T+.048*E)/4-.5),k.y=-390+(P+.5)*M+3*Math.cos(1.7*k.index),k.h=Math.min(M*.88,1e3*f*.21/k.ratio),k.w=k.h*k.ratio*D/(1e3*f)}}for(const g of l)g.node.style.width=g.w/D*100+"cqw",g.node.style.height=g.h*.1+"cqh",g.node.style.zIndex=Math.round(g.depth+1500)}let y=!1,x=-1;new ResizeObserver(()=>{y&&(y=!1,x=-1)}).observe(e.parentElement);function b(f,p){if(f===x){f===1&&v(m(p));return}if(x=f,f<1&&v(null),f<.24){e.hidden=!0;return}e.hidden=!1,y||(u(),y=!0);for(const w of l){const g=_(f,.24+.16*(w.index%4)/3,1),S=pe(w.from.x,w.x,g),M=pe(w.from.y,w.y,g),k=w.tilt,P=w.node.style;P.transform="translate("+(S+D/2)/D*100+"cqw,"+(M+500)*.1+"cqh) translate(-50%,-50%) rotate("+k+"rad) scale("+(.18+.82*g)+")",P.opacity=g*O(.95+w.depth*16e-5,.83,1)}f===1&&v(m(p))}return{update:b,grab(f){const p=v(m(f));p&&c(p.index)}}}const ut=e=>Math.max(0,Math.min(1,e)),J=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z);function ko(e,t,o,n){const s=t||e.map(({x:h,y:m,z:v})=>({x:h,y:m/o,z:v})),i=Math.max(J(s[0],s[9]),J(s[5],s[17]));let r=0,d=0,a=!1;for(const h of[5,9,13,17]){const[m,v,u,y]=s.slice(h,h+4),x=J(m,v)+J(v,u)+J(u,y),b=J(m,y)/x,f=J(y,s[0])/J(v,s[0]);b<.74||f<1.03?(r++,h===5&&(a=!0)):b>.86&&f>1.13&&d++}if(a&&r>=3)return"fist";const l=(h,m)=>Math.hypot(e[h].x-e[m].x,(e[h].y-e[m].y)/o);return l(4,8)/Math.max(l(0,9),l(5,17))<(n?.48:.32)&&J(s[4],s[8])<i*(n?.63:.5)?"pinch":d>=3&&!r?"open":null}function So(e,t){let o,n,s,i,r;function d(a){o==="pinch"&&e("release"),o=a,a&&e(a)}return({points:a,world:l},c,h)=>{if(!a){n=void 0,c-i>260&&(r=null,o&&d(null));return}const m=ut(1-(a[0].x+a[5].x+a[9].x+a[17].x)/4),v=ut((a[0].y+a[5].y+a[9].y+a[17].y)/4);if(!r)r={x:m,y:v};else{const y=1-Math.exp(-(c-i)/31);r.x+=(m-r.x)*y,r.y+=(v-r.y)*y}i=c,t({...r});const u=ko(a,l,h,o==="pinch");n!==u?(n=u,s=c):o!==u&&c-s>=(u==="pinch"||!u?60:92)&&d(u)}}async function zo(e){const t=new URL("./vision",document.baseURI).href,o={baseOptions:{modelAssetPath:t+"/hand_landmarker.task",delegate:"CPU"},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.56,minHandPresenceConfidence:.54,minTrackingConfidence:.5};if(window.Worker&&window.OffscreenCanvas&&window.createImageBitmap){let r;try{let a=function(l,c=[]){return new Promise((h,m)=>{d={resolve:h,reject:m},r.postMessage(l,c)})};r=new Worker(t+"/hand-worker.js");let d;return r.onmessage=({data:l})=>{l.error?d.reject(new Error(l.error)):d.resolve(l)},r.onerror=l=>d.reject(new Error(l.message)),e.addEventListener("abort",()=>{d.reject(e.reason),r.terminate()},{once:!0}),await a({options:o}),async(l,c)=>{const h=await createImageBitmap(l);if(e.aborted)throw h.close(),e.reason;return a({image:h,timestamp:c},[h])}}catch(d){if(r?.terminate(),e.aborted)throw d}}const{FilesetResolver:n,HandLandmarker:s}=await import(t+"/vision_bundle.mjs"),i=await s.createFromOptions(await n.forVisionTasks(t),o);if(e.aborted)throw i.close(),e.reason;return e.addEventListener("abort",()=>i.close(),{once:!0}),(r,d)=>{const a=i.detectForVideo(r,d);return{points:a.landmarks[0],world:a.worldLandmarks[0]}}}function To({onPose:e,onMove:t,onError:o}){let n;async function s(d){const{signal:a}=d;if(!navigator.mediaDevices?.getUserMedia)throw new Error("请通过 HTTPS 或 localhost 打开网页，以使用摄像头");const l=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:60}}}),c=()=>l.getTracks().forEach(w=>w.stop());if(a.aborted)throw c(),a.reason;const h=document.createElement("video");let m;a.addEventListener("abort",()=>{cancelAnimationFrame(m),c(),h.pause(),h.srcObject=null},{once:!0}),h.muted=h.playsInline=!0,h.srcObject=l,await h.play(),a.throwIfAborted();const v=await zo(a);a.throwIfAborted();const u=So(e,t);function y(w){a.aborted||(i(),o(w))}const x=l.getVideoTracks()[0];if(x.readyState==="ended")throw new Error("摄像头已断开");x.addEventListener("ended",()=>y(new Error("摄像头已断开")),{signal:a});let b=-1/0,f=-1;async function p(w){if(!a.aborted){if(h.readyState>=2&&w-b>=15&&h.currentTime!==f){b=w,f=h.currentTime;try{const g=await v(h,w);a.aborted||u(g,w,h.videoWidth/h.videoHeight)}catch(g){return y(g)}}a.aborted||(m=requestAnimationFrame(p))}}m=requestAnimationFrame(p)}function i(){n?.controller.abort(),n=null}function r(){if(n)return n.ready;const d=new AbortController,a=s(d).catch(l=>{throw d.signal.aborted?d.signal.reason:(i(),l)});return n={controller:d,ready:a},a}return{start:r,stop:i}}const Re=[[0,79],[1.5,81],[2,79],[3,76]],ht=[[0,81],[2,81],[3,84],[4.5,83],[5,81]],mt=[[.441,Re,[48,55,64,60,67,64]],[.452,Re,[45,52,60,64,67,0]],[.425,[[0,86],[2,86],[3,83]],[43,50,59,62,65,59]],[.467,[[0,84],[2,84],[3,79]],[48,55,64,67,64,60]],[.417,ht,[41,48,57,60,65,0]],[.452,Re,[40,48,55,60,62,64]],[.424,ht,[41,48,60,65,69,65]],[.468,Re,[48,55,60,64,67,0]],[.445,[[0,86],[2,86],[3,89],[4.5,86],[5,83]],[43,50,59,65,62,59]],[.489,[[0,84],[3,88]],[45,52,60,64,67,72]],[.477,[[0,84],[1,79],[2,76],[3,79],[4.5,77],[5,74]],[48,55,64,43,53,59]],[.535,[[0,72]],[36,48,55,64,67,72]],[.459,[],[60,64,67,0,0,0]]];async function Po(){const e=mt.reduce((r,[d])=>r+6*d,0),t=new OfflineAudioContext(1,Math.ceil(e*32e3),32e3);function o(r,d,a,l){const c=440*2**((d-69)/12),h=l?[[1,1,.47],[2.008,.22,.21],[3.96,.09,.12],[5.43,.035,.06]]:[[1,1,.46],[2,.36,.29],[3.005,.13,.14]];for(const[m,v,u]of h){const y=t.createOscillator(),x=t.createGain();y.frequency.value=c*m,y.connect(x).connect(t.destination);const b=r+(l?.008:.034);x.gain.setValueAtTime(0,r),x.gain.linearRampToValueAtTime(a*v,b),x.gain.setTargetAtTime(0,b,u),y.start(r),y.stop(b+8*u)}}let n=.05;for(const[r,d,a]of mt){for(const[l,c]of d){const h=l===0?.158:l===3?.143:l%1?.086:.116;o(n+l*r,c,h*2**((79-c)/19),!0)}a.forEach((l,c)=>{l&&o(n+c*r+.018,l,[.11,.054,.045,.069,.039,.035][c],!1)}),n+=6*r}const s=await t.startRendering(),i=s.getChannelData(0).subarray(-640);for(let r=0;r<i.length;r++)i[r]*=1-r/(i.length-1);return s}function Co(e,t,o){const n=e.createBufferSource();n.buffer=o,n.loop=!0,n.connect(t);const s=e.createBuffer(2,Math.ceil(e.sampleRate*2.8),e.sampleRate);for(let d=0;d<2;d++){const a=s.getChannelData(d);let l=0;for(let c=Math.floor(e.sampleRate*.021);c<a.length;c++){const h=c/a.length;l+=(Math.random()*2-1-l)*(.51-.41*h),a[c]=l*(1-h)**4}}const i=e.createConvolver();i.buffer=s;const r=e.createGain();r.gain.value=.38,n.connect(i).connect(r).connect(t),n.start()}let Z,be,Ve,vt;function Qe(){return Z?.state==="running"}async function Tt(e){if(!(!e&&!Z))if(clearTimeout(vt),Z||(Z=new AudioContext,be=Z.createGain(),be.gain.value=0,be.connect(Z.destination)),be.gain.setTargetAtTime(e?.65:0,Z.currentTime,e?.12:.06),e){const t=Z.resume();Ve??=Po().then(o=>Co(Z,be,o)).catch(o=>{throw Ve=null,o}),await Promise.all([t,Ve])}else vt=setTimeout(()=>Z.suspend(),440)}const et={title:["Merry","Christmas"],wish:"鲨鱼和鹅子NO.5圣诞"},C=e=>document.getElementById(e),V=C("stage"),K=C("viewer"),Q=C("guide"),Ge=C("hand"),tt=C("skip"),Oe=C("sound"),je=C("expand"),$=C("world"),Me=C("cursor"),gt=C("actions"),Eo=document.querySelector("h1"),Lo=document.querySelector(".ornament"),Ao=C("wish"),yt=Mo(C("album"),K);C("title1").textContent=et.title[0];C("title2").textContent=et.title[1];C("wish").textContent=et.wish;const Ie=matchMedia("(prefers-reduced-motion: reduce)").matches,z={spread:0,time:0,intro:Ie?5:0,azimuth:0,elevation:0,viewX:0,viewY:0},X={x:.5,y:.5};let ot=0,nt=0,he=0,ce=0,L=!1,te=!0,wt,ee,Ne=0,Pt="off",oe=null,Te=!1,U=null,Fe=!1,qe=null,_e=null,Be;function ne(e,t=3300){clearTimeout(wt),C("notice").textContent=e,C("notice").classList.add("shown"),t&&(wt=setTimeout(()=>C("notice").classList.remove("shown"),t))}function Ct(e,t){e.title=t,e.setAttribute("aria-label",t)}function de(e){e||(oe=null),L!==e&&(K.open&&K.close(),L=e,V.classList.toggle("open",L),C("switch").hidden=!L,$.setAttribute("aria-expanded",String(L)),$.setAttribute("aria-label",L?"点击空白处聚合圣诞树":"旋转圣诞树或点击树身查看照片"),C("album").inert=!L,ce=0,L||(he=0),Ie&&(z.spread=+L))}C("switch").onclick=()=>de(!1);C("help").onclick=()=>{oe=null,Q.showModal()};Q.querySelector(".close").onclick=()=>Q.close();Q.onclick=e=>{if(e.target!==Q)return;const t=Q.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&Q.close()};function De(){Oe.setAttribute("aria-pressed",String(te)),Ct(Oe,te&&Qe()?"暂停音乐":"播放音乐")}let We=0;function at(){const e=++We;Tt(!0).then(De).catch(t=>{e!==We||!te||t.name!=="NotAllowedError"&&(te=!1,ne("浏览器未能播放音乐，请稍后重试"),De())}),De()}function it(){te&&!document.hidden&&!Qe()&&at()}function Ro(e){Oe.contains(e.target)||e.repeat||e.type==="pointerdown"&&e.pointerType!=="mouse"||it()}for(const e of["pointerdown","touchend","click","keydown"])document.addEventListener(e,Ro,{capture:!0,passive:!0});document.addEventListener("visibilitychange",it);window.addEventListener("pageshow",e=>{e.persisted&&it()});Oe.onclick=()=>{if(!te||!Qe())return te=!0,at();te=!1,We++,De(),Tt(!1).catch(()=>ne("浏览器未能暂停音乐，请稍后重试"))};at();document.fullscreenEnabled||(je.hidden=!0);je.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{ne("当前浏览器无法切换全屏")}};document.addEventListener("fullscreenchange",()=>{const e=!!document.fullscreenElement;Ct(je,e?"退出全屏":"全屏"),je.querySelector("path").setAttribute("d",e?"M3 8.5h5.5V3M21 8.5h-5.5V3M3 15.5h5.5V21M21 15.5h-5.5V21":"M8.5 3H3v5.5M15.5 3H21v5.5m0 7V21h-5.5m-7 0H3v-5.5")});function fe(e){z.intro=e;const t=e<5;V.classList.toggle("intro",t),tt.hidden=!t||e>4.26,C("tools").inert=gt.inert=e<4.55,C("tools").style.opacity=gt.style.opacity=_(e,4.26,5)}tt.onclick=()=>fe(5);C("replay").onclick=()=>{L&&de(!1),z.spread=z.elevation=z.azimuth=ce=he=0,qe=performance.now(),fe(0)};function me(){return K.open||Q.open}function Et(e,t){he+=e*(L?2.7:5.4);const o=L?.66:.105;ce=O(ce+t*.87,-o,o)}V.addEventListener("pointerdown",e=>{e.button!==0||!e.isPrimary||me()||z.intro<4.45||e.target.closest("nav, #skip")||(Fe=!1,U={id:e.pointerId,x:e.clientX,y:e.clientY,moved:!1})});V.addEventListener("pointermove",e=>{if(!Ie&&e.isPrimary&&!me()){const n=V.getBoundingClientRect();ot=O(2*(e.clientX-n.left)/n.width-1,-1,1),nt=O(1-2*(e.clientY-n.top)/n.height,-1,1)}if(!U||U.id!==e.pointerId)return;const t=e.clientX-U.x,o=e.clientY-U.y;!U.moved&&Math.hypot(t,o)<5||(U.moved||(U.moved=!0,V.setPointerCapture(e.pointerId),V.classList.add("dragging")),Et(t/V.clientWidth,o/V.clientHeight),U.x=e.clientX,U.y=e.clientY)});V.addEventListener("pointerleave",()=>{ot=nt=0});function Lt(e){U?.id===e.pointerId&&(Fe=U.moved,U=null,V.classList.remove("dragging"),L||(ce=0))}window.addEventListener("pointerup",Lt);window.addEventListener("pointercancel",Lt);V.addEventListener("click",e=>{Fe&&e.detail>0&&(e.target===$||e.target.closest(".photo"))&&(Fe=!1,e.stopImmediatePropagation())},!0);$.addEventListener("click",e=>{if(z.intro<4.45)return;const t=e.offsetX/$.clientWidth,o=e.offsetY/$.clientHeight;(L||Math.abs(t-.69)<.04+o*.22&&o<.95)&&de(!L)});document.addEventListener("keydown",e=>{me()||(e.key==="Escape"?z.intro<5?fe(5):de(!1):z.intro===5&&(e.key==="ArrowLeft"&&(he-=.16),e.key==="ArrowRight"&&(he+=.16),(e.code==="Space"&&!e.target.closest("button")||e.key==="Enter"&&e.target===$)&&(e.preventDefault(),e.repeat||de(!L))))});function Se(e){Pt=e,Ge.setAttribute("aria-pressed",String(e==="on")),Ge.querySelector("span").textContent={on:"关闭手势",off:"开启手势",waiting:"取消启动"}[e],e==="off"&&(ee=null,Me.hidden=!0,ce=0,oe=null,Te&&K.close(),Te=!1)}function _o({x:e,y:t}){return{x:O(.5+(e-.5)*1.34,0,1),y:O(.5+(t-.55)*1.48,0,1)}}function At(e){if(e.name==="AbortError")return;Se("off"),ne({NotAllowedError:"摄像头权限未开启，可在浏览器地址栏允许访问后重试",NotFoundError:"未检测到摄像头，可拖动旋转或点击相册",NotReadableError:"摄像头正被占用，请关闭其他使用摄像头的程序"}[e.name]||(window.isSecureContext?"手势识别暂不可用，可继续使用鼠标或触屏":"手势识别需要通过 HTTPS 或 localhost 打开"),5400)}const Ye=To({onMove(e){const t=performance.now();e=_o(e),!ee||t-Ne>=350?Object.assign(X,e):!L&&!me()&&z.intro===5&&Et((e.x-ee.x)*.74,e.y-ee.y),ee=e,Ne=t},onPose(e){e==="release"&&(oe=null,Te&&K.close(),Te=!1),!(z.intro<5||Q.open)&&(e==="fist"&&(K.open&&K.close(),de(!1)),e==="open"&&de(!0),e==="pinch"&&L&&!K.open&&(oe={...X}))},onError:At});Ge.onclick=async()=>{if(Pt!=="off"){Ye.stop(),Se("off"),ne("手势已关闭",1800);return}Se("waiting"),ne("请允许使用摄像头，手势识别在本机完成",0);try{await Ye.start(),Se("on"),ne("张掌展开相册，移动光标对准照片，捏合放大",4e3)}catch(e){At(e)}};window.addEventListener("pagehide",()=>{Ye.stop(),Se("off")});let bt=-1;const se={...z};function Xe(e){if(requestAnimationFrame(Xe),document.hidden){Me.hidden=!0,_e=null;return}qe===null&&(qe=e);const t=_e===null?0:Math.min(.15,(e-_e)/1e3);_e=e,z.intro<5&&fe(Math.min(5,Math.max(0,(e-qe)/1e3))),(!Ie||z.intro<5)&&(z.time+=t),z.spread=O(z.spread+(L?1:-1)*t/.98,0,1);const o=1-Math.exp(-t*8);z.azimuth+=(he-z.azimuth)*o,z.elevation+=(ce-z.elevation)*o;const n=ee&&e-Ne<480&&z.intro===5&&!me();if(Me.hidden===!!n&&(Me.hidden=!n),n){const i=1-Math.exp(-t*49);X.x+=(ee.x-X.x)*i,X.y+=(ee.y-X.y)*i}z.viewX+=((n&&!L?2*X.x-1:ot)-z.viewX)*o,z.viewY+=((n&&!L?1-2*X.y:nt)-z.viewY)*o,Object.assign(se,z),se.covered=me(),se.spread=_(z.spread,0,1),Be(se,t),yt.update(se.spread,n?X:null),n&&(Me.style.transform="translate3d("+X.x*100+"cqw,"+X.y*100+"cqh,0) translate(-50%,-50%)"),oe&&n&&z.spread===1&&(yt.grab(oe),oe=null,Te=K.open);const s=z.intro*(1-_(se.spread,0,.38));if(s!==bt){bt=s;const i=1-_(se.spread,0,.38);Eo.style.opacity=_(z.intro,2.56,4.2)*i,Lo.style.opacity=Ao.style.opacity=_(z.intro,3.47,4.87)*i}}fe(z.intro);tt.hidden=!0;try{Be=await xo($),await document.fonts.ready,fe(z.intro),requestAnimationFrame(Xe)}catch(e){console.error(e),V.style.background="#031914",$.style.background='url("./tree.jpg") center / cover',C("replay").hidden=!0,fe(5),Be=({spread:t})=>{$.style.opacity=1-t*.87},requestAnimationFrame(Xe),ne("当前以静态树展示，仍可浏览相册。启用硬件加速可体验 3D 效果",6200)}
