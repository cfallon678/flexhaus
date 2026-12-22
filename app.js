const form=document.querySelector('#request'), status=document.querySelector('#status'), submitButton=form.querySelector('button[type="submit"]');
const submitLabel=submitButton.textContent;
form.addEventListener('submit',async e=>{
  e.preventDefault();
  if(form.dataset.submitting==='true'||!form.reportValidity())return;
  form.dataset.submitting='true';
  form.setAttribute('aria-busy','true');
  submitButton.disabled=true;
  submitButton.textContent='Sending request...';
  status.textContent='Sending your booking request...';
  try{
    const response=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
    if(!response.ok)throw new Error(`Formspree returned ${response.status}`);
    status.textContent='Your booking request has been received. This is not a confirmed reservation; FlexHaus will reply to discuss a suitable class and time.';
    form.reset();
  }catch(error){
    status.textContent='We could not confirm that your request was received. Please check your connection and try again, or contact FlexHaus.';
  }finally{
    delete form.dataset.submitting;
    form.removeAttribute('aria-busy');
    submitButton.disabled=false;
    submitButton.textContent=submitLabel;
  }
});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){try{const THREE=await import('https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js');const canvas=document.querySelector('#scene'),renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:false});renderer.setPixelRatio(Math.min(devicePixelRatio,1.25));const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,100);camera.position.set(0,0,9);
// One capped particle buffer; all scenery is a handful of lightweight line segments.
const dust=[];for(let i=0;i<180;i++)dust.push((Math.random()-.5)*15,(Math.random()-.5)*9,-Math.random()*14);const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.Float32BufferAttribute(dust,3));scene.add(new THREE.Points(dg,new THREE.PointsMaterial({color:0xc6f24e,size:.035,transparent:true,opacity:.5})));
function wire(points,color=0x65713e){const g=new THREE.BufferGeometry().setFromPoints(points.map(p=>new THREE.Vector3(...p)));const o=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color,transparent:true,opacity:.65}));scene.add(o);return o}
// Rig uprights, top beam and hanging rings, then studio doorway frames deeper in the scene.
wire([[-3,-2,0],[-3,2,0],[3,-2,0],[3,2,0],[-3,2,0],[3,2,0],[-3,-2,0],[3,-2,0],[-2.4,1.2,0],[-2.4,-1.7,0],[2.4,1.2,0],[2.4,-1.7,0]],0xc6f24e);
wire([[-1.4,1.5,-2],[1.4,1.5,-2],[1.4,-1.5,-2],[-1.4,-1.5,-2],[-1.4,1.5,-2],[-1.4,1.5,-2],[-1.4,1.5,-2],[1.4,1.5,-2]],0x818b68);
wire([[-4,-2,-5],[-4,2,-5],[4,-2,-5],[4,2,-5],[-4,2,-5],[4,2,-5]],0x454e38);
const pulseGeo=new THREE.BufferGeometry().setFromPoints(Array.from({length:100},(_,i)=>new THREE.Vector3(-6+i*.12,0,1)));const pulse=new THREE.Line(pulseGeo,new THREE.LineBasicMaterial({color:0xc6f24e}));scene.add(pulse);pulse.material.toneMapped=false;
const glow=document.createElement('div');glow.className='scene-glow';document.body.append(glow);let target=0,progress=0,lastBeat=0;addEventListener('scroll',()=>target=scrollY/(document.documentElement.scrollHeight-innerHeight||1),{passive:true});function size(){renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}addEventListener('resize',size);size();function draw(t){progress+=(target-progress)*.045;camera.position.y=-progress*1.7;camera.position.z=9-progress*1.6;camera.lookAt(0,-progress*1.7,0);const period=1500-progress*900;const phase=(t%period)/period;const y=Math.exp(-Math.pow((phase-.16)/.035,2))*1.1+Math.exp(-Math.pow((phase-.22)/.05,2))*.45-.08;pulse.position.y=y;pulse.scale.x=1+progress*.18;glow.style.opacity=String(.08+progress*.22);renderer.render(scene,camera);requestAnimationFrame(draw)}requestAnimationFrame(draw)}catch{document.querySelector('#scene').style.display='none'}}
