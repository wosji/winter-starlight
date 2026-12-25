import{W as kt}from"./three-renderer-DRhqP6RU.js";import{c6 as Ue,V as N,al as St,c7 as zt,c8 as st,c9 as te,ak as Y,bs as Se,D as Ve,an as oe,ca as Tt,cb as Et,av as Ne,cc as Pt,cd as Ct,ce as Lt,cf as _t,cg as At,g as be,ch as Rt,ci as Ge,a as qt,cj as jt,ck as Dt,cl as Ft,b as $e,L as Ot,bJ as lt,cm as It,bE as Ut}from"./three-core-CHDwgKqi.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function o(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(r){if(r.ep)return;r.ep=!0;const a=o(r);fetch(r.href,a)}})();const G=2*Math.PI,j=16e3/9,fe=1e3,ie=j*.19,D=Ue.clamp,R=Ue.smoothstep,de=Ue.lerp;function ne(e){return()=>(e=Math.imul(1664525,e)+1013904223|0,(e>>>0)/4294967296)}function Me(e,t,o=0){const n=19+e*337+o;return new N(Math.sin(t)*n,355-736*e,Math.cos(t)*n)}function ct(e){const t=Math.pow(e(),.65),o=(Math.floor(e()*5)/5+t*.62+(e()-.5)*.12)*G,n=.4+t*.6,r=Math.cos(o)*t*990+(e()-.5)*255*n,a=Math.sin(o)*t*470+(e()+e()-1)*235*n,s=(e()+e()+e()-1.5)*800;return new N(r,a+r*.11,s)}function he(e,t){const o=new St;for(const[n,[r,a]]of Object.entries(e))o.setAttribute(n,new zt(r,a));return t&&o.setIndex(t),o}function dt(e){if(e<.49)return[-126+158*e/.49,-94-301*(e/.49)**2];if(e<1.55){const o=e<1.1,n=o?(e-.49)/.61:(e-1.1)/.45;return[o?32+175*n:207+(ie-207)*n,-395+4*n*(1-n)*(o?160:80)]}const t=D((e-1.55)/1.26,0,1);return[ie+Math.sin(t*G)*70*(1-t),-395+787*(t*t*(3-2*t))+Math.sin(t*Math.PI)*108]}function Je(e=!1){const t=document.createElement("canvas"),o=t.height=t.width=256,n=t.getContext("2d");n.translate(o/2,o/2);const r=n.createRadialGradient(0,0,0,0,0,128);for(const[a,s]of[[0,1],[.04,.94],[.11,.59],[.28,.25],[.6,.06],[1,0]])r.addColorStop(a,"rgba(255,255,255,"+s+")");if(n.fillStyle=r,n.fillRect(-128,-128,256,256),e)for(let a=0;a<4;a++){const s=a%2?74:128;n.fillStyle="rgba(255,255,255,.48)",n.beginPath(),n.moveTo(-s,0),n.lineTo(0,2.4),n.lineTo(s,0),n.lineTo(0,-2.4),n.fill(),n.rotate(Math.PI/4)}return new st(t)}function H(e,t,o,n,r,a,s,d=1){const i=new Tt(new Et({color:t,transparent:!0,opacity:d,map:e,blending:Se,depthWrite:!1}));return i.position.set(o,n,r),i.scale.set(a,s,1),i}function Vt(e,t){const o=new te,n=new te,r=[],a=[],s=[];for(let v=0;v<10;v++){const h=G*v/10,w=v%2===0?64:27.8;s.push(new N(w*Math.sin(h),w*Math.cos(h),0))}const d=(v,h,w,u,x,c)=>{for(const p of[v,h,w])r.push(p.x,p.y,p.z);a.push(...u,...x,...c)},i=[1,.95,.58],l=[1,1,.84],f=[[1,.83,.22],[.98,.54,.035],[1,.9,.46],[.77,.33,.018],[1,.74,.12],[.81,.37,.03],[1,.86,.32],[1,.59,.03],[1,.96,.6],[1,.7,.07]];for(const v of[-1,1]){const h=new N(0,0,v*22);for(let w=0;w<10;w++){const u=s[w],x=s[(w+1)%10],c=u.clone().multiplyScalar(.89).add(new N(0,0,v*3.4)),p=x.clone().multiplyScalar(.89).add(new N(0,0,v*3.4)),b=f[w];d(c,p,h,b,b,w%2?[1,.7,.17]:l),d(u,x,p,i,i,b),d(u,p,c,i,b,i);const y=c.clone().lerp(p,.046);d(c,y,h,i,i,l)}}n.add(new oe(he({position:[r,3],color:[a,3]}),new Y({side:Ve,vertexColors:!0,vertexShader:`varying vec3 cf;
      void main(){cf=color; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:"varying vec3 cf; void main(){gl_FragColor=vec4(cf,1.);}"}))),n.add(H(e,16752404,0,0,-29,360,350,1.2)),n.add(H(e,16760100,0,0,-27,200,200,1.45));const g=H(e,16763470,0,1,27,372,13,.96);n.add(g,H(e,16762935,0,0,26,11,252,.57));for(let v=0;v<10;v+=2)n.add(H(t,16769414,s[v].x,s[v].y,4,27,27,.96));const m=H(t,16764510,0,0,32,160,168,1.03);return n.add(m),o.add(n),{group:o,update(v,h,w){const u=R(h,1.6,2.86),x=Math.exp(-(((h-2.79)/.23)**2))+.68*Math.exp(-(((h-4.48)/.21)**2)),c=(.46+.54*u+x*.18)*(1-R(w,0,.3))*R(h,-.06,.21),[p,b]=dt(h);o.position.set(p,b,145),o.rotation.z=G*(1-R(h,0,1.55))+(1-u)*1.25,o.visible=c>.001,o.scale.setScalar(c),n.rotation.y=(1-u)*G+Math.sin(v*.52)*.14,g.material.opacity=.9+.18*Math.sin(v*2.1),m.material.opacity=.56+.15*Math.cos(v*2)+2*x,m.scale.setScalar(124+x*305)}}}function ye(e){const t=1-e,o=Me(t*.984-.02,(e-.084)*G*5.35,9+46*Math.min(t*5,1));return o.y+=18-18*Math.cos((e-.084)*G*5.35),o}function Nt(e,t,o){const r=[],a=[],s=[],d=[];for(let h=0;h<=940;h++){const w=h/940,u=ye(w),x=ye(w+1e-4).sub(ye(w-1e-4)).normalize();for(const p of[-1,1])r.push(...u.toArray()),a.push(...x.toArray()),s.push(w,p);const c=h*2;h<940&&d.push(c,c+1,c+2,c+2,c+1,c+3)}const i=new te,l={value:0},f=he({position:[r,3],direction:[a,3],uv:[s,2]},d),g=new Y({uniforms:{...e,end:l},transparent:!0,side:Ve,depthWrite:!1,blending:Se,vertexShader:`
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
      }`});g.forceSinglePass=!0,i.add(new oe(f,g));const m=H(o,16773022,0,0,0,134,134,1),v=H(t,16753426,0,0,0,235,235,1);return i.add(m,v),{group:i,update(h,w){const u=D((h-2.03)/2.44,0,1);l.value=de(u,R(u,0,1),.44),m.visible=v.visible=h<4.69,m.visible&&(m.position.copy(ye(l.value)),v.position.copy(m.position));const x=R(h,2,2.22)*(1-R(h,4.4,4.69));m.material.opacity=x*3,v.material.opacity=x*1.3,i.visible=w<.31}}}const Ee=[.74,.005,.025],me=[.86,.62,.3],Gt=[.91,.89,.85],Wt=[.036,.16,.43],Bt=[.045,.36,.135],Qe=`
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
  }`,et=`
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
  }`;function ve(e,t,o){const n=new Lt().copy(e);n.instanceCount=t.length;for(const[a,s]of Object.entries({origin:3,target:3,tint:3,radius:1}))n.setAttribute(a,new _t(new Float32Array(t.flatMap(d=>d[a])),s));const r=new oe(n,o);return r.frustumCulled=!1,r}function Yt(e,t){const o=ne(81921),n=new te,r=new Y({vertexShader:Qe,fragmentShader:et,uniforms:e}),a=[],s=[],d=[],i=[Ee,me,Ee,me,Gt,Ee,Wt,me],l=(u,x,c,p)=>u.push({origin:x.toArray(),target:ct(o).toArray(),radius:c,tint:p}),f=[];for(let u=0;u<2300&&a.length<99;u++){const x=Math.sqrt(o())*.93+.025,c=G*o(),p=Me(x,c,20+o()*12),b=(11.3+10.7*o())*(.85+x*.24);if(!f.some(y=>y.p.distanceTo(p)<b+y.r+19)){if(f.push({p,r:b}),f.length%11===5&&d.length<11){l(d,p,b*1.09,me);continue}if(l(a,p,b,i[Math.floor(o()*i.length)]),o()<.15){const y=p.clone().add(new N(Math.cos(c)*b*1.54,-b*.95,-Math.sin(c)*b*1.54));l(a,y,b*.71,Ee)}}}for(let u=0;u<2550;u++){const x=o()**.66,c=Me(x,G*o(),o()*43-25),p=1.95+6.8*o()**2;f.some(b=>b.p.distanceTo(c)<p+b.r+3)||l(s,c,p,o()<.67?Bt:i[Math.floor(o()*i.length)])}const g=new Y({defines:{ROUND:1},vertexShader:Qe,fragmentShader:et,uniforms:e});n.add(ve(new Ne(2,2),[...a,...s],g));const m=(u,x=16)=>new At(u.map(([c,p])=>new be(c,p)),x),v=[...a,...d].map(u=>({...u,tint:me}));n.add(ve(m([[.26,.92],[.26,1.18],[.18,1.21],[.14,1.29],[0,1.29]],t?8:16),v,r));const h=new Pt(.16,.036,t?3:4,t?6:10);n.add(ve(h.translate(0,1.4,0),v,r)),n.add(ve(m([[.05,-.85],[.75,-.81],[1,-.77],[1,-.65],[.85,-.53],[.66,-.15],[.58,.62],[.48,.84],[.25,.98],[0,1]]),d,r));const w=new Ct(.23,t?6:12,t?4:8);return n.add(ve(w.translate(0,-.87,0),d,r)),n}function Xt(e){const t=document.createElement("canvas");t.width=512,t.height=256;const o=t.getContext("2d");function n(a,s,d,i,l,f,g){const m=Math.cos(d),v=Math.sin(d);o.strokeStyle="#595422",o.lineWidth=2,o.beginPath(),o.moveTo(a,s),o.lineTo(a+m*i,s+v*i),o.stroke();for(let h=0;h<f;h++){const w=h/f,u=h%2?1:-1,x=d+u*(.24+1.04*e())*(1-.42*w),c=l*(.4+.72*e())*(1.24-.72*w),p=a+m*w*i,b=s+v*w*i,y=p+c*Math.cos(x),S=b+c*Math.sin(x),M=g*(.4+.8*e())*(.72+w*.52),k=o.createLinearGradient(p,b,y,S);k.addColorStop(0,"#092706"),k.addColorStop(.6,"rgb("+[53,94,15].map(T=>T*M).join()+")"),k.addColorStop(1,"rgb("+[178,197,52].map(T=>T*M).join()+")"),o.fillStyle=k;const E=1.6+e()*1.7;o.beginPath(),o.moveTo(p,b),o.lineTo((p+y)/2+v*E,(b+S)/2-m*E),o.lineTo(y,S),o.lineTo((p+y)/2-v*E,(b+S)/2+m*E),o.fill()}}for(let a=0;a<16;a++){const s=a/16,d=(a%2?1:-1)*(.38+e()*.32);n(5+s*319,128,d,150-58*s,42,115,.56+s*.53)}n(0,128,0,463,55,390,1.08);const r=new st(t);return r.anisotropy=1,r}function Ht(e){const t=ne(12456),o=new te,n=[],r=[],a=[],s=[],d=new N;function i(g,m,v,h){const w=g.clone().sub(m),u=n.length/3;for(let x=0;x<4;x++){const c=x/3;for(const p of[-1,1])d.copy(w).addScaledVector(m,c).addScaledVector(v,p),d.y-=.088*m.length()*Math.sin(c*Math.PI),n.push(d.x,d.y,d.z),a.push((.43+c*c*.71)*h),r.push(c,(p+1)/2);if(x>0){const p=u+x*2;s.push(p-2,p-1,p,p,p-1,p+1)}}}for(let g=0;g<15;g++){const m=(g+.58)/14.58,v=Math.floor(21+m*69);for(let h=0;h<v;h++){const w=G*(h+.47*t())/v+g*2.4,u=(t()-.5)*.012,x=(t()-.4)*18,c=.66+m*.42;for(let p=0;p<5;p++){const b=w+(t()-.5)*.26,y=Me(m+u-p*.013,b,(38+x-p*13+11*t())*c),S=b+(t()-.5)*1.42,M=Math.min((71+t()*47)*c,Math.hypot(y.x,y.z)*.86),k=p===0?-.32:-.15-.41*t(),E=new N(Math.sin(S)*M,k*M,Math.cos(S)*M),T=new N(Math.cos(S),0,-Math.sin(S));T.applyAxisAngle(E.clone().normalize(),(t()-.5)*2.7),T.multiplyScalar(M*.245);const C=(1.02+t()*.75)*(1-p*.16);p<4&&i(y,E,T,C)}}}const l=new oe(he({position:[n,3],uv:[r,2],shade:[a,1]},s),new Y({uniforms:{...e,sprig:{value:Xt(t)}},vertexShader:`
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
      }`,side:Ve}));o.add(l);const f=new oe(new Rt(330,750,48,36),new Y({uniforms:e,vertexShader:`
      uniform float rise;
      uniform float spread;
      void main(){
        float h = (position.y + 400.) / 760.;
        float grow = smoothstep(h-.08,h+.14,rise) * (1.-smoothstep(.0,.38,spread));
        vec3 p = position;
        p.xz *= grow;
        p.y -= (1.-grow)*85.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
      }`,fragmentShader:"void main(){gl_FragColor=vec4(.008,.064,.022,1.);}"}));return f.position.y=-5,o.add(f),o}function We(e,t,o){const n=new Y({transparent:!0,depthWrite:!1,blending:Se,uniforms:t,vertexShader:`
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
      }`}),r=new Ge(he(e),n);return r.frustumCulled=!1,r.renderOrder=5,r}function Zt(e){const t=ne(834909),o=[],n=[],r=[],a=[],s=[[1,.68,.16],[1,.88,.37],[1,.76,.19],[1,.92,.57],[1,.54,.14],[1,.82,.32]],d=[...s,[.11,.93,.66],[.04,.54,.2]];for(let i=0;i<32e3;i++){const l=i<560,f=i>=560&&i<850,g=i>=850&&i<1140,m=i>=1140&&i<2640,v=Math.pow(t(),.69),h=m?ye(1-v):Me(v,t()*G,(t()-(l||g?.09:.27))*62);m&&(h.x+=(t()-.5)*26,h.y+=(t()-.5)*18,h.z+=(t()-.5)*26),f&&h.multiplyScalar(1+t()*.39),o.push(...h.toArray()),r.push(...ct(t).toArray()),a.push(...(i<4800?s:d)[Math.floor(t()*(i<4800?s.length:d.length))]);const w=l?16+42*t()**2:f?5+t()*17:g?32+70*t():1.1+2.95*t()**3,u=l?.71+t()*.68:f?.04+.15*t():g?.36:m?.48:i<5100?1:0;n.push(t(),w,u,l?1:f?2:g?3:0)}return We({position:[o,3],props:[n,4],tint:[a,3],target:[r,3]},e,`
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
    }`)}function Kt(e){const t=ne(943173),o=[],n=[],r=[];for(let a=0;a<2600;a++){const s=(a>=1850?.2+(t()-.5)*.6:t()-.5)*j,d=(a>=1850?.12+(t()-.5)*.61:t()-.5)*fe;o.push(s,d,a<160?540:-1170);const i=a<95,l=a>=95&&a<160,f=t()<.6,g=i?8+18*t():l?4+22*t():(a>=1850?1.4:1.1)+2.9*t()**3;n.push(t(),g,l?.03+.12*t():.33+t()*.88,i?1:l?2:0),r.push(...f?[1,.8,.4]:[.8,1,.96])}return We({position:[o,3],props:[n,4],tint:[r,3]},e,`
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
    }`)}function $t(e){const t=ne(15463),o=[],n=[],r=[];for(let a=0;a<2400;a++){const s=t()*2.91,d=dt(s),i=t()<.08;o.push(d[0]+(t()-.5)*27,d[1]+(t()-.5)*25,45),n.push(s,i?10+32*t():2+4*t(),t(),i?1:0),r.push(1,.48+.47*t(),.08+.42*t())}return We({position:[o,3],props:[n,4],tint:[r,3]},e,`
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
    }`)}const Jt=`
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
`,ge=[[86,235,-1310,94,3.07,9.73,54,[.48,.92,.85]],[905,284,-492,124,3.93,6.83,99,[1,.757,.435]],[1346,390,-944,131,4.32,6.83,80,[.84,.668,.45]],[1503,238,-1300,82,6.87,6.83,47,[1,.753,.533]],[833,392,-1180,85,8.52,6.83,51,[1,.753,.377]]],tt=37;function Qt(e){const t=ne(8221),o=[],n=[],r=[],a=[],s=ge.map(()=>new qt),d=[];for(const[m,[v,h,w,u,x,c,p,b]]of ge.entries()){const y=[j*(v/1672-.5),fe*(.5-h/941),w],S=(k,E,T,C)=>{o.push(...y),n.push(...k,u),r.push(m,E,T,C),a.push(...b)},M=o.length/3;S([0,0,0],0,-1,1);for(let k=0;k<p;k++){const E=t(),T=1-2*(k+E)/p,C=G*(k*.381966+.018*t()),F=.48+.69*Math.pow(t(),.67),W=Math.sqrt(1-T*T)*F,B=[W*Math.cos(C),W*Math.sin(C),T*F],q=.42+.58*t();S(B,E,0,q),S(B,E,-2,q);for(let O=1;O<=tt;O++)S(B,E,(O-.48+t()*.28)/tt,q*(.31+.69*t()))}d.push([M,o.length/3])}const i=he({position:[o,3],flight:[n,4],data:[r,4],tint:[a,3]}),l=new Y({uniforms:{...e,shellAge:{value:s}},depthWrite:!1,transparent:!0,blending:Se,vertexShader:`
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
      }`}),f=new Ge(i,l);f.renderOrder=-98,f.frustumCulled=!1;let g=null;return f.onBeforeRender=()=>{const m=e.intro.value,v=e.time.value;m<5?g=null:g??=v-5;const h=m<5?m:v-g;let w=1/0,u=0;for(let x=0;x<ge.length;x++){const c=ge[x][4],p=ge[x][5],b=h-c,y=Math.max(0,Math.floor(b/p)),S=b-y*p;s[x].set(S,28*Math.sin(y*4.1+x*2)*Math.min(y,1),31*Math.sin(y*5.1),1+.11*Math.sin(y*2.7)),S>=0&&S<3.15&&(w=Math.min(w,d[x][0]),u=d[x][1])}u&&e.spread.value<.98?i.setDrawRange(w,u-w):i.setDrawRange(0,0)},f}const ft=[[32,.49],[207,1.1],[ie,1.55]];function eo(e){const t=[],o=[],n=ne(471);for(const[s,d]of ft)for(let i=0;i<55;i++){const l=(i%2?1:-1)*(35+n()*210),f=70+n()*205,g=d+n()*.06;for(let m=0;m<4;m++)t.push(s,-420+n()*4,-1200),o.push(l,f,g+m*.008,m/4)}const r=he({position:[t,3],velocity:[o,4]}),a=new Ge(r,new Y({uniforms:e,depthWrite:!1,transparent:!0,blending:Se,vertexShader:`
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
      }`}));return a.renderOrder=-99,a.frustumCulled=!1,a}const to=`
  uniform sampler2D plate;
  uniform float time, intro, spread, starX, starY;
  uniform vec2 parallax;
  uniform vec2 taps[3];
  varying vec2 vUv;
  const vec3 gold = vec3(1.,.61,.16);
  float sq(float x) { return x*x; }
  ${Jt}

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
  }`;async function oo(e){e.parallax??={value:new be};const t=await new jt().loadAsync("./night.png"),o=new te,n=new oe(new Ne(j,fe),new Y({uniforms:{...e,plate:{value:t},taps:{value:ft.map(f=>new be(...f))}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:to,depthWrite:!1}));n.position.z=-1500,n.renderOrder=-100,o.renderOrder=-100;const r=Qt(e),a=eo(e);n.onBeforeRender=()=>{const f=e.intro.value;a.geometry.setDrawRange(0,f>.49&&f<2.22?1/0:0)},o.add(n,r,a);const s=[[1336,860],[1336,812],[1348,810],[1348,799],[1353,798],[1353,769],[1363,765],[1361,760],[1367,752],[1375,750],[1382,755],[1389,748],[1397,751],[1404,756],[1402,764],[1416,766],[1416,705],[1448,699],[1443,695],[1444,684],[1451,681],[1463,679],[1479,688],[1488,680],[1502,673],[1514,677],[1520,684],[1521,694],[1514,700],[1556,704],[1556,729],[1575,734],[1600,753],[1622,755],[1622,860]],d=new Dt(s.map(([f,g])=>new be((f/1672-.5)*j,(.5-g/941)*fe))),i=new oe(new Ft(d),new Y({uniforms:{...e,plate:{value:t}},transparent:!0,depthWrite:!1,vertexShader:`varying vec2 st; void main(){
      st = position.xy / vec2(1777.7778,1000.)+.5;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`varying vec2 st; uniform sampler2D plate; uniform float spread;
      void main(){
        gl_FragColor=vec4(texture2D(plate,st).rgb,1.-smoothstep(.0,.63,spread));
      }`}));i.position.z=610,i.renderOrder=19;const l=new te;return l.add(o,i),l.userData.sky=n,l.userData.sparks=r,l}function no(e,t){const o=new $e(1,1,{samples:t}),n=new $e(1,1,{depthBuffer:!1,generateMipmaps:!0,minFilter:Ot}),r=new lt(-1,1,1,-1,0,1),a=new Ne(2,2),s=l=>new oe(a,new Y({depthTest:!1,depthWrite:!1,uniforms:{frame:{value:o.texture},lights:{value:n.texture}},vertexShader:`varying vec2 st;
      void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:"uniform sampler2D frame,lights; varying vec2 st;"+l})),d=s(`
    void main(){
      vec3 c=texture2D(frame,st).rgb;
      float strength=smoothstep(.3,.91,dot(c,vec3(.37,.53,.1)));
      gl_FragColor=vec4(c*strength,1.);
    }`),i=s(`
    void main(){
      vec3 c=texture2D(frame,st).rgb;
      vec3 near=textureLod(lights,st,1.35).rgb;
      vec3 mid=textureLod(lights,st,2.75).rgb;
      vec3 far=textureLod(lights,st,4.26).rgb;
      vec3 halo=(near*.24+mid*.45+far*.52)*vec3(1.,.79,.46);
      c+=halo*(1.-c);
      gl_FragColor=vec4(c,1.);
    }`);return{resize(l,f){o.setSize(l,f),n.setSize(l>>1,f>>1)},render(l,f){e.setRenderTarget(o),e.render(l,f),e.setRenderTarget(n),e.render(d,r),e.setRenderTarget(null),e.render(i,r)}}}async function ao(e,{capture:t=!1}={}){const o=new kt({canvas:e,antialias:!1,alpha:!1,powerPreference:"high-performance"});o.setClearColor(5397);const n=o.getContext(),r=n.getExtension("WEBGL_debug_renderer_info"),a=r?n.getParameter(r.UNMASKED_RENDERER_WEBGL):"",s=!t&&/SwiftShader|Basic Render|llvmpipe|Software Renderer|WARP/i.test(a),d=no(o,t?4:s?0:2),i=new lt(-j/2,j/2,fe/2,-fe/2,.1,5e3);i.position.z=2e3;const l=new It,f={time:{value:0},spread:{value:0},intro:{value:0},rise:{value:-1},dpr:{value:1},starX:{value:0},starY:{value:0},parallax:{value:new be}},g=oo(f),m=Je(),v=Je(!0),h=new te,w=Ht(f),u=Yt(f,s),x=Zt(f),c=Nt(f,m,v),p=Vt(m,v),b=$t(f),y=H(m,16757794,ie,-442,430,425,65,1.28),S=H(m,16770454,ie,-443,432,175,28,1),M=H(m,2207341,0,0,-970,2100,1180,.6);h.rotation.order="XYZ",h.add(w,u,x,c.group);const k=await g;l.add(k,Kt(f),h,p.group,b,y,S,M);const E=[1024,1280,1600,1920];let T=s?0:E.length-1,C=s?20480:32e3,F=C,W=0,B=0,q=0,O=8;function ze(){const _=D(Math.round(e.clientWidth*window.devicePixelRatio),1024,E[T]);_===e.width&&f.dpr.value===_/j||(o.setSize(_,Math.round(_*9/16),!1),d.resize(_,Math.round(_*9/16)),f.dpr.value=_/j)}ze(),new ResizeObserver(ze).observe(e);function vt(_,I){if(!_||_>=.15||t)return;if(s&&!I){W=B=q=0;return}if(W+=_,B++,W<1.15)return;const A=B/W;if(B=W=0,q=A>58.5?q+1:0,s){A<58.5?C=Math.max(12288,C-4096):q>=5&&(C=Math.min(20480,C+2048),q=0);return}A<55&&T>0?(T=A<35?0:T-1,O=Math.min(32,O+4),ze()):q>=O&&T<E.length-1&&(q=0,T++,ze())}function Ze({time:_,intro:I,spread:A,azimuth:gt,elevation:yt,viewX:wt=0,viewY:bt=0,covered:qe=!1},xt){vt(xt,A===1&&!qe),f.time.value=_,f.intro.value=I,f.spread.value=A,f.parallax.value.set(wt*.76+.22*Math.sin(_*.61),bt*.76+.21*Math.cos(_*.55));const Ke=D((I-2.08)/2.18,0,1);f.rise.value=de(-.21,1.29,de(Ke,R(Ke,0,1),.32)),h.position.x=ie*(1-A),h.scale.x=h.scale.z=de(.925,1,A),h.rotation.y=gt+Math.sin(_*.27)*.064+(1-R(I,2,4.57))*1.52+A*.53*Math.sin(_*.098),h.rotation.x=.125+yt,h.rotation.z=A*.052*Math.sin(_*.35);const Te=qe&&A===1;k.visible=!Te,w.visible=A<.38&&I>=2.06,x.visible=I>1.61,F+=D(C-F,-85,85);const Mt=s&&qe?8500:F;x.geometry.setDrawRange(0,A===0&&I>=4.5?5100:Mt),u.visible=I>=2.08&&!Te,c.update(I,A),p.update(_,I,A),f.starX.value=p.group.position.x,f.starY.value=p.group.position.y,y.material.opacity=R(I,1.56,2.9)*(1-A)*(1.2+.21*Math.sin(_*3)),S.material.opacity=y.material.opacity,b.visible=I<3.72,M.material.opacity=A*.68,M.visible=A>0&&!Te,s||Te?o.render(l,i):d.render(l,i)}return await o.compileAsync(l,i),Ze({time:0,intro:0,spread:0,azimuth:0,elevation:0}),e.parentElement.dataset.renderer=s?"software":"webgl",Ze}const Pe=[{full:"album/01.webp",thumb:"album/thumb/01.webp",width:1320,height:1598},{full:"album/02.webp",thumb:"album/thumb/02.webp",width:1086,height:1448},{full:"album/03.webp",thumb:"album/thumb/03.webp",width:1320,height:1442},{full:"album/04.webp",thumb:"album/thumb/04.webp",width:943,height:2048},{full:"album/05.webp",thumb:"album/thumb/05.webp",width:1320,height:954},{full:"album/06.webp",thumb:"album/thumb/06.webp",width:1320,height:1686},{full:"album/07.webp",thumb:"album/thumb/07.webp",width:1320,height:1725},{full:"album/08.webp",thumb:"album/thumb/08.webp",width:1320,height:729},{full:"album/09.webp",thumb:"album/thumb/09.webp",width:1320,height:1598},{full:"album/10.webp",thumb:"album/thumb/10.webp",width:943,height:2048},{full:"album/11.webp",thumb:"album/thumb/11.webp",width:1320,height:1694},{full:"album/12.webp",thumb:"album/thumb/12.webp",width:1320,height:944},{full:"album/13.webp",thumb:"album/thumb/13.webp",width:1320,height:958},{full:"album/14.webp",thumb:"album/thumb/14.webp",width:1280,height:1708},{full:"album/15.webp",thumb:"album/thumb/15.webp",width:1320,height:1726},{full:"album/16.webp",thumb:"album/thumb/16.webp",width:2048,height:1535},{full:"album/17.webp",thumb:"album/thumb/17.webp",width:1320,height:974},{full:"album/18.webp",thumb:"album/thumb/18.webp",width:1320,height:711},{full:"album/19.webp",thumb:"album/thumb/19.webp",width:1320,height:972},{full:"album/20.webp",thumb:"album/thumb/20.webp",width:1320,height:868},{full:"album/21.webp",thumb:"album/thumb/21.webp",width:1109,height:786},{full:"album/22.webp",thumb:"album/thumb/22.webp",width:1320,height:951},{full:"album/23.webp",thumb:"album/thumb/23.webp",width:1536,height:2048},{full:"album/24.webp",thumb:"album/thumb/24.webp",width:1320,height:1737},{full:"album/25.webp",thumb:"album/thumb/25.webp",width:1280,height:1704},{full:"album/26.webp",thumb:"album/thumb/26.webp",width:1708,height:1280},{full:"album/27.webp",thumb:"album/thumb/27.webp",width:1280,height:960},{full:"album/28.webp",thumb:"album/thumb/28.webp",width:1257,height:952}];function io(e,t){let o=0,n=null;const r=ne(341),a=t.querySelector("img"),s=t.querySelector("#count"),d=new N,i=new Ut,l=Pe.map(({full:c,thumb:p,width:b,height:y},S)=>{const M=document.createElement("button"),k=new Image;k.decoding="async",k.width=b,k.height=y,k.fetchPriority="low",k.src=p,k.alt="圣诞回忆 "+(S+1),M.className="photo",M.dataset.full=c,M.append(k),e.append(M),M.addEventListener("click",()=>f(S));const E=G*S*.38196601125,T=1-2*(S+.5)/Pe.length,C=Math.sqrt(1-T*T),F=182+66*r();return{node:M,image:k,ratio:b/y,angle:E,size:F,index:S,tilt:(r()-.5)*.27,base:new N(Math.sin(E)*C*825,T*434,Math.cos(E)*C*705),x:0,y:0,w:F,h:F*.8,depth:0,from:new N(ie+Math.sin(E)*200,T*274,0)}});function f(c){if(!l.length)return;o=(c+l.length)%l.length;const{full:p,thumb:b,width:y,height:S}=Pe[o];a.style.aspectRatio=y+" / "+S,a.style.width="min(var(--max-width), calc(var(--max-height) * "+y/S+"))",a.src=b;const M=new Image;M.onload=()=>{t.open&&Pe[o]?.full===p&&(a.src=p)},M.src=p,a.alt=l[o].image.alt,s.textContent=o+1+" / "+l.length,t.open||t.showModal(),a.animate([{opacity:.55,scale:.93},{opacity:1,scale:1}],{duration:240,easing:"ease-out"})}t.querySelector("#prev").onclick=()=>f(o-1),t.querySelector("#next").onclick=()=>f(o+1),t.querySelector(".close").onclick=()=>t.close(),t.addEventListener("click",c=>{c.target===t&&t.close()}),t.addEventListener("keydown",c=>{c.key==="ArrowLeft"&&f(o-1),c.key==="ArrowRight"&&f(o+1)});const g=new Map(l.map(c=>[c.node,c]));function m(c){if(!c||e.hidden)return null;const p=e.getBoundingClientRect(),b=p.left+p.width*c.x,y=p.top+p.height*c.y;return g.get(document.elementFromPoint(b,y)?.closest(".photo"))||null}function v(c){return c!==n&&(n?.node.classList.remove("selected"),c?.node.classList.add("selected"),n=c),c}function h(){const c=e.clientWidth/e.clientHeight,p=c<1;i.set(0,.17,.025);const b=Math.min(1,Math.sqrt(22/Math.max(1,l.length)));for(const y of l){d.copy(y.base).applyEuler(i),y.depth=d.z;const S=1/(1-d.z/3e3),M=y.ratio,k=y.size*b*S;y.w=k*Math.min(1,M),y.h=k/Math.max(1,M),y.x=d.x*S,y.y=d.y*.92*S-22+10*Math.sin(y.angle+4.1)}for(let y=0;y<24;y++)for(let S=0;S<l.length;S++){const M=l[S];for(let T=S+1;T<l.length;T++){const C=l[T],F=M.x-C.x,W=M.y-C.y,B=(M.w+C.w)*.52+23-Math.abs(F),q=(M.h+C.h)*.52+23-Math.abs(W);if(B>0&&q>0)if(B<q){const O=(F>=0?1:-1)*B*.49;M.x+=O,C.x-=O}else{const O=(W>=0?1:-1)*q*.49;M.y+=O,C.y-=O}}const k=M.x>470?-380:-457,E=Math.abs(M.x)<300?372:452;M.x=D(M.x,-858+M.w/2,858-M.w/2),M.y=D(M.y,k+M.h/2,E-M.h/2)}if(p){const M=748/Math.ceil(l.length/4);for(const k of l){const E=Math.floor(k.index/4),T=k.index%4,C=Math.sin(k.index*3.8);k.x=j*((.5+T+.048*C)/4-.5),k.y=-390+(E+.5)*M+3*Math.cos(1.7*k.index),k.h=Math.min(M*.88,1e3*c*.21/k.ratio),k.w=k.h*k.ratio*j/(1e3*c)}}for(const y of l)y.node.style.width=y.w/j*100+"cqw",y.node.style.height=y.h*.1+"cqh",y.node.style.zIndex=Math.round(y.depth+1500)}let w=!1,u=-1;new ResizeObserver(()=>{w&&(w=!1,u=-1)}).observe(e.parentElement);function x(c,p){if(c===u){c===1&&v(m(p));return}if(u=c,c<1&&v(null),c<.24){e.hidden=!0;return}e.hidden=!1,w||(h(),w=!0);for(const b of l){const y=R(c,.24+.16*(b.index%4)/3,1),S=de(b.from.x,b.x,y),M=de(b.from.y,b.y,y),k=b.tilt,E=b.node.style;E.transform="translate("+(S+j/2)/j*100+"cqw,"+(M+500)*.1+"cqh) translate(-50%,-50%) rotate("+k+"rad) scale("+(.18+.82*y)+")",E.opacity=y*D(.95+b.depth*16e-5,.83,1)}c===1&&v(m(p))}return{update:x,grab(c){const p=v(m(c));p&&f(p.index)}}}const ot=e=>Math.max(0,Math.min(1,e)),$=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z);function ro(e,t,o,n){const r=t||e.map(({x:g,y:m,z:v})=>({x:g,y:m/o,z:v})),a=Math.max($(r[0],r[9]),$(r[5],r[17]));let s=0,d=0,i=!1;for(const g of[5,9,13,17]){const[m,v,h,w]=r.slice(g,g+4),u=$(m,v)+$(v,h)+$(h,w),x=$(m,w)/u,c=$(w,r[0])/$(v,r[0]);x<.74||c<1.03?(s++,g===5&&(i=!0)):x>.86&&c>1.13&&d++}if(i&&s>=3)return"fist";const l=(g,m)=>Math.hypot(e[g].x-e[m].x,(e[g].y-e[m].y)/o);return l(4,8)/Math.max(l(0,9),l(5,17))<(n?.48:.32)&&$(r[4],r[8])<a*(n?.63:.5)?"pinch":d>=3&&!s?"open":null}function so(e,t){let o,n,r,a,s;function d(i){o==="pinch"&&e("release"),o=i,i&&e(i)}return({points:i,world:l},f,g)=>{if(!i){n=void 0,f-a>260&&(s=null,o&&d(null));return}const m=ot(1-(i[0].x+i[5].x+i[9].x+i[17].x)/4),v=ot((i[0].y+i[5].y+i[9].y+i[17].y)/4);if(!s)s={x:m,y:v};else{const w=1-Math.exp(-(f-a)/31);s.x+=(m-s.x)*w,s.y+=(v-s.y)*w}a=f,t({...s});const h=ro(i,l,g,o==="pinch");n!==h?(n=h,r=f):o!==h&&f-r>=(h==="pinch"||!h?60:92)&&d(h)}}async function lo(e){const t=new URL("./vision",document.baseURI).href,o={baseOptions:{modelAssetPath:t+"/hand_landmarker.task",delegate:"CPU"},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.56,minHandPresenceConfidence:.54,minTrackingConfidence:.5};if(window.Worker&&window.OffscreenCanvas&&window.createImageBitmap){let s;try{let i=function(l,f=[]){return new Promise((g,m)=>{d={resolve:g,reject:m},s.postMessage(l,f)})};s=new Worker(t+"/hand-worker.js");let d;return s.onmessage=({data:l})=>{l.error?d.reject(new Error(l.error)):d.resolve(l)},s.onerror=l=>d.reject(new Error(l.message)),e.addEventListener("abort",()=>{d.reject(e.reason),s.terminate()},{once:!0}),await i({options:o}),async(l,f)=>{const g=await createImageBitmap(l);if(e.aborted)throw g.close(),e.reason;return i({image:g,timestamp:f},[g])}}catch(d){if(s?.terminate(),e.aborted)throw d}}const{FilesetResolver:n,HandLandmarker:r}=await import(t+"/vision_bundle.mjs"),a=await r.createFromOptions(await n.forVisionTasks(t),o);if(e.aborted)throw a.close(),e.reason;return e.addEventListener("abort",()=>a.close(),{once:!0}),(s,d)=>{const i=a.detectForVideo(s,d);return{points:i.landmarks[0],world:i.worldLandmarks[0]}}}function co({onPose:e,onMove:t,onError:o}){let n;async function r(d){const{signal:i}=d;if(!navigator.mediaDevices?.getUserMedia)throw new Error("请通过 HTTPS 或 localhost 打开网页，以使用摄像头");const l=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:60}}}),f=()=>l.getTracks().forEach(b=>b.stop());if(i.aborted)throw f(),i.reason;const g=document.createElement("video");let m;i.addEventListener("abort",()=>{cancelAnimationFrame(m),f(),g.pause(),g.srcObject=null},{once:!0}),g.muted=g.playsInline=!0,g.srcObject=l,await g.play(),i.throwIfAborted();const v=await lo(i);i.throwIfAborted();const h=so(e,t);function w(b){i.aborted||(a(),o(b))}const u=l.getVideoTracks()[0];if(u.readyState==="ended")throw new Error("摄像头已断开");u.addEventListener("ended",()=>w(new Error("摄像头已断开")),{signal:i});let x=-1/0,c=-1;async function p(b){if(!i.aborted){if(g.readyState>=2&&b-x>=15&&g.currentTime!==c){x=b,c=g.currentTime;try{const y=await v(g,b);i.aborted||h(y,b,g.videoWidth/g.videoHeight)}catch(y){return w(y)}}i.aborted||(m=requestAnimationFrame(p))}}m=requestAnimationFrame(p)}function a(){n?.controller.abort(),n=null}function s(){if(n)return n.ready;const d=new AbortController,i=r(d).catch(l=>{throw d.signal.aborted?d.signal.reason:(a(),l)});return n={controller:d,ready:i},i}return{start:s,stop:a}}function fo(e,t,o,n){let r=!0,a=!1,s=0,d,i=e.currentTime;function l(u){a=u,t.setAttribute("aria-pressed",String(u)),t.title=u?"暂停音乐":"播放音乐",t.setAttribute("aria-label",t.title),(u||!r)&&(clearTimeout(d),o.hidden=!0)}function f(){r&&!a&&!document.hidden&&(o.hidden=!1)}function g(){i=e.currentTime,l(!1),clearTimeout(d),r&&(d=setTimeout(f,900))}function m(){const u=e.currentTime;if(e.paused||e.muted||e.volume===0||e.ended){a&&g();return}r&&!a&&!e.seeking&&u>0&&u!==i&&l(!0),i=u}function v(u=!1){if(!r||a||document.hidden)return;const x=++s;clearTimeout(d),d=setTimeout(f,1e3),e.error&&e.load(),u&&e.muted&&(e.muted=!1),u&&!e.volume&&(e.volume=1),e.play()?.catch(c=>{x!==s||!r||a||(f(),u&&!["AbortError","NotAllowedError"].includes(c.name)&&n("音乐加载失败，请轻触重试"))})}e.addEventListener("timeupdate",m),e.addEventListener("playing",m),e.addEventListener("volumechange",m);for(const u of["pause","waiting","ended","emptied","error"])e.addEventListener(u,g);function h(u){t.contains(u.target)||o.contains(u.target)||u.repeat||u.type==="pointerdown"&&u.pointerType!=="mouse"||v()}for(const u of["pointerdown","touchend","click","keydown"])document.addEventListener(u,h,{capture:!0,passive:!0});o.onclick=()=>v(!0),t.onclick=()=>{if(!a||e.paused){r=!0,v(!0);return}r=!1,s++,e.pause(),g()};const w=()=>{document.hidden||(m(),v())};document.addEventListener("visibilitychange",w),document.addEventListener("WeixinJSBridgeReady",w),window.addEventListener("pageshow",u=>{u.persisted&&w()}),l(!1),v()}const Be={title:["Merry","Christmas"],wish:"鲨鱼和鹅子NO.5圣诞"},P=e=>document.getElementById(e),V=P("stage"),Z=P("viewer"),J=P("guide"),je=P("hand"),Ye=P("skip"),po=P("sound"),_e=P("expand"),K=P("world"),we=P("cursor"),nt=P("actions"),uo=document.querySelector("h1"),ho=document.querySelector(".ornament"),mo=P("wish"),at=io(P("album"),Z);P("title1").textContent=Be.title[0];P("title2").textContent=Be.title[1];P("wish").textContent=Be.wish;const Re=matchMedia("(prefers-reduced-motion: reduce)").matches,z={spread:0,time:0,intro:Re?5:0,azimuth:0,elevation:0,viewX:0,viewY:0},X={x:.5,y:.5};let Xe=0,He=0,pe=0,se=0,L=!1,it,Q,De=0,pt="off",ee=null,ke=!1,U=null,Ae=!1,Le=null,Ce=null,Fe;function re(e,t=3300){clearTimeout(it),P("notice").textContent=e,P("notice").classList.add("shown"),t&&(it=setTimeout(()=>P("notice").classList.remove("shown"),t))}function vo(e,t){e.title=t,e.setAttribute("aria-label",t)}function le(e){e||(ee=null),L!==e&&(Z.open&&Z.close(),L=e,V.classList.toggle("open",L),P("switch").hidden=!L,K.setAttribute("aria-expanded",String(L)),K.setAttribute("aria-label",L?"点击空白处聚合圣诞树":"旋转圣诞树或点击树身查看照片"),P("album").inert=!L,se=0,L||(pe=0),Re&&(z.spread=+L))}P("switch").onclick=()=>le(!1);P("help").onclick=()=>{ee=null,J.showModal()};J.querySelector(".close").onclick=()=>J.close();J.onclick=e=>{if(e.target!==J)return;const t=J.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&J.close()};fo(P("bgm"),po,P("music-hint"),re);document.fullscreenEnabled||(_e.hidden=!0);_e.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{re("当前浏览器无法切换全屏")}};document.addEventListener("fullscreenchange",()=>{const e=!!document.fullscreenElement;vo(_e,e?"退出全屏":"全屏"),_e.querySelector("path").setAttribute("d",e?"M3 8.5h5.5V3M21 8.5h-5.5V3M3 15.5h5.5V21M21 15.5h-5.5V21":"M8.5 3H3v5.5M15.5 3H21v5.5m0 7V21h-5.5m-7 0H3v-5.5")});function ce(e){z.intro=e;const t=e<5;V.classList.toggle("intro",t),Ye.hidden=!t||e>4.26,P("tools").inert=nt.inert=e<4.55,P("tools").style.opacity=nt.style.opacity=R(e,4.26,5)}Ye.onclick=()=>ce(5);P("replay").onclick=()=>{L&&le(!1),z.spread=z.elevation=z.azimuth=se=pe=0,Le=performance.now(),ce(0)};function ue(){return Z.open||J.open}function ut(e,t){pe+=e*(L?2.7:5.4);const o=L?.66:.105;se=D(se+t*.87,-o,o)}V.addEventListener("pointerdown",e=>{e.button!==0||!e.isPrimary||ue()||z.intro<4.45||e.target.closest("nav, #skip, #music-hint")||(Ae=!1,U={id:e.pointerId,x:e.clientX,y:e.clientY,moved:!1})});V.addEventListener("pointermove",e=>{if(!Re&&e.isPrimary&&!ue()){const n=V.getBoundingClientRect();Xe=D(2*(e.clientX-n.left)/n.width-1,-1,1),He=D(1-2*(e.clientY-n.top)/n.height,-1,1)}if(!U||U.id!==e.pointerId)return;const t=e.clientX-U.x,o=e.clientY-U.y;!U.moved&&Math.hypot(t,o)<5||(U.moved||(U.moved=!0,V.setPointerCapture(e.pointerId),V.classList.add("dragging")),ut(t/V.clientWidth,o/V.clientHeight),U.x=e.clientX,U.y=e.clientY)});V.addEventListener("pointerleave",()=>{Xe=He=0});function ht(e){U?.id===e.pointerId&&(Ae=U.moved,U=null,V.classList.remove("dragging"),L||(se=0))}window.addEventListener("pointerup",ht);window.addEventListener("pointercancel",ht);V.addEventListener("click",e=>{Ae&&e.detail>0&&(e.target===K||e.target.closest(".photo"))&&(Ae=!1,e.stopImmediatePropagation())},!0);K.addEventListener("click",e=>{if(z.intro<4.45)return;const t=e.offsetX/K.clientWidth,o=e.offsetY/K.clientHeight;(L||Math.abs(t-.69)<.04+o*.22&&o<.95)&&le(!L)});document.addEventListener("keydown",e=>{ue()||(e.key==="Escape"?z.intro<5?ce(5):le(!1):z.intro===5&&(e.key==="ArrowLeft"&&(pe-=.16),e.key==="ArrowRight"&&(pe+=.16),(e.code==="Space"&&!e.target.closest("button")||e.key==="Enter"&&e.target===K)&&(e.preventDefault(),e.repeat||le(!L))))});function xe(e){pt=e,je.setAttribute("aria-pressed",String(e==="on")),je.querySelector("span").textContent={on:"关闭手势",off:"开启手势",waiting:"取消启动"}[e],e==="off"&&(Q=null,we.hidden=!0,se=0,ee=null,ke&&Z.close(),ke=!1)}function go({x:e,y:t}){return{x:D(.5+(e-.5)*1.34,0,1),y:D(.5+(t-.55)*1.48,0,1)}}function mt(e){if(e.name==="AbortError")return;xe("off"),re({NotAllowedError:"摄像头权限未开启，可在浏览器地址栏允许访问后重试",NotFoundError:"未检测到摄像头，可拖动旋转或点击相册",NotReadableError:"摄像头正被占用，请关闭其他使用摄像头的程序"}[e.name]||(window.isSecureContext?"手势识别暂不可用，可继续使用鼠标或触屏":"手势识别需要通过 HTTPS 或 localhost 打开"),5400)}const Oe=co({onMove(e){const t=performance.now();e=go(e),!Q||t-De>=350?Object.assign(X,e):!L&&!ue()&&z.intro===5&&ut((e.x-Q.x)*.74,e.y-Q.y),Q=e,De=t},onPose(e){e==="release"&&(ee=null,ke&&Z.close(),ke=!1),!(z.intro<5||J.open)&&(e==="fist"&&(Z.open&&Z.close(),le(!1)),e==="open"&&le(!0),e==="pinch"&&L&&!Z.open&&(ee={...X}))},onError:mt});je.onclick=async()=>{if(pt!=="off"){Oe.stop(),xe("off"),re("手势已关闭",1800);return}xe("waiting"),re("请允许使用摄像头，手势识别在本机完成",0);try{await Oe.start(),xe("on"),re("张掌展开相册，移动光标对准照片，捏合放大",4e3)}catch(e){mt(e)}};window.addEventListener("pagehide",()=>{Oe.stop(),xe("off")});let rt=-1;const ae={...z};function Ie(e){if(requestAnimationFrame(Ie),document.hidden){we.hidden=!0,Ce=null;return}Le===null&&(Le=e);const t=Ce===null?0:Math.min(.15,(e-Ce)/1e3);Ce=e,z.intro<5&&ce(Math.min(5,Math.max(0,(e-Le)/1e3))),(!Re||z.intro<5)&&(z.time+=t),z.spread=D(z.spread+(L?1:-1)*t/.98,0,1);const o=1-Math.exp(-t*8);z.azimuth+=(pe-z.azimuth)*o,z.elevation+=(se-z.elevation)*o;const n=Q&&e-De<480&&z.intro===5&&!ue();if(we.hidden===!!n&&(we.hidden=!n),n){const a=1-Math.exp(-t*49);X.x+=(Q.x-X.x)*a,X.y+=(Q.y-X.y)*a}z.viewX+=((n&&!L?2*X.x-1:Xe)-z.viewX)*o,z.viewY+=((n&&!L?1-2*X.y:He)-z.viewY)*o,Object.assign(ae,z),ae.covered=ue(),ae.spread=R(z.spread,0,1),Fe(ae,t),at.update(ae.spread,n?X:null),n&&(we.style.transform="translate3d("+X.x*100+"cqw,"+X.y*100+"cqh,0) translate(-50%,-50%)"),ee&&n&&z.spread===1&&(at.grab(ee),ee=null,ke=Z.open);const r=z.intro*(1-R(ae.spread,0,.38));if(r!==rt){rt=r;const a=1-R(ae.spread,0,.38);uo.style.opacity=R(z.intro,2.56,4.2)*a,ho.style.opacity=mo.style.opacity=R(z.intro,3.47,4.87)*a}}ce(z.intro);Ye.hidden=!0;try{Fe=await ao(K),await document.fonts.ready,ce(z.intro),requestAnimationFrame(Ie)}catch(e){console.error(e),V.style.background="#031914",K.style.background='url("./tree.jpg") center / cover',P("replay").hidden=!0,ce(5),Fe=({spread:t})=>{K.style.opacity=1-t*.87},requestAnimationFrame(Ie),re("当前以静态树展示，仍可浏览相册。启用硬件加速可体验 3D 效果",6200)}
