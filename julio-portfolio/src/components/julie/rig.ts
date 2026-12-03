import { art, type Pose } from "./behavior";

// Original sprite pixels: eye midpoint, active hand, waist knot.
const anchors: Record<string, number[]> = {
  idle:[182,105,178,231,210,249], annoyed:[182,105,149,178,210,249],
  talk:[158,103,253,137,173,251], code:[163,153,134,270,95,298],
  "point-body":[163,130,289,142,180,249], call:[181,101,74,194,207,248],
  rest:[151,101,81,108,183,240], surprise:[129,116,217,150,159,246],
  "surf-sign":[158,103,247,135,173,251], think:[150,108,178,165,164,244],
  win:[153,110,266,99,216,253],
};
const vertex = `attribute vec2 p; varying vec2 uv;
void main(){ uv=vec2(p.x*.5+.5,.5-p.y*.5); gl_Position=vec4(p,0.,1.); }`;
const fragment = `precision mediump float;
varying vec2 uv;
uniform sampler2D sprite;
uniform vec2 size, eye, hand, knot, gaze;
uniform float t, blink, voice, typing, mood;
float zone(vec2 p,vec2 origin,vec2 radius){
  vec2 d=(p-origin)/radius;
  return exp(-dot(d,d)*2.);
}
void main(){
  vec2 p=uv*size;
  float wave=sin(t*1.55);
  // Weighted skinning in source pixels keeps adjacent regions joined.
  p.x-=zone(p,eye+vec2(-68.,48.),vec2(65.,62.))*(4.*wave+1.8*sin(t*2.4));
  p.x-=zone(p,knot+vec2(-45.,47.),vec2(66.,57.))*4.5*sin(t*1.7-.6);
  p.x-=zone(p,vec2(size.x*.55,size.y*.82),vec2(110.,93.))*3.8*sin(t*1.3);
  float palm=zone(p,hand,vec2(36.,35.));
  p.y-=palm*(typing*2.6*sin(t*15.)+(1.-typing)*(2.+voice*4.)*sin(t*2.6));
  p.x-=palm*voice*2.2*cos(t*2.);
  float head=zone(p,eye,vec2(84.,75.));
  p+=head*vec2(-(gaze.x*.026+wave*.012)*(p.y-eye.y),gaze.y*-1.5);
  vec2 eyes=p-eye;
  float sockets=zone(p,eye,vec2(34.,8.));
  p.x-=sockets*gaze.x*1.8;
  p.y-=sockets*gaze.y*.9;
  p.y+=zone(p,eye-vec2(0.,8.),vec2(31.,5.))*1.5*sin(t*1.9+mood);
  float mouth=zone(p,eye+vec2(2.,15.),vec2(20.,8.));
  p.y-=mouth*voice*2.9*abs(sin(t*9.));
  vec4 ink=texture2D(sprite,p/size);
  // Close each eyelid with skin sampled directly above that eye.
  float lid=zone(p,eye+vec2(-12.,0.),vec2(11.,4.))+zone(p,eye+vec2(13.,-1.),vec2(10.,4.));
  vec4 skin=texture2D(sprite,(p-vec2(0.,5.))/size);
  ink.rgb=mix(ink.rgb,skin.rgb,clamp(lid*2.*blink,0.,1.));
  gl_FragColor=ink;
}`;

export function createRig(canvas: HTMLCanvasElement) {
  const gl=canvas.getContext("webgl",{alpha:true,premultipliedAlpha:false,antialias:false,depth:false});
  if(!gl) return null;
  const program=gl.createProgram()!;
  function attach(type:number,source:string){
    const shader=gl!.createShader(type)!;
    gl!.shaderSource(shader,source); gl!.compileShader(shader);
    gl!.attachShader(program,shader); gl!.deleteShader(shader);
  }
  attach(gl.VERTEX_SHADER,vertex); attach(gl.FRAGMENT_SHADER,fragment);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)){ gl.deleteProgram(program); return null; }
  gl.useProgram(program);
  const quad=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,quad);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const pos=gl.getAttribLocation(program,"p");
  gl.enableVertexAttribArray(pos); gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
  const texture=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,texture);
  for(const a of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,a,gl.CLAMP_TO_EDGE);
  for(const a of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D,a,gl.LINEAR);
  const u=Object.fromEntries(["t","size","eye","hand","knot","blink","gaze","voice","typing","mood"].map(k=>[k,gl.getUniformLocation(program,k)]));
  return {
    load(img:HTMLImageElement,pose:Pose){
      const a=anchors[art[pose]];
      canvas.width=img.naturalWidth; canvas.height=img.naturalHeight; gl.viewport(0,0,canvas.width,canvas.height);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
      gl.uniform2f(u.size,canvas.width,canvas.height); gl.uniform2f(u.eye,a[0],a[1]); gl.uniform2f(u.hand,a[2],a[3]); gl.uniform2f(u.knot,a[4],a[5]);
      gl.uniform1f(u.typing,Number(pose==="coding")); gl.uniform1f(u.mood,Number(pose==="annoyed"));
    },
    draw(t:number,x:number,y:number,blink:number,voice:boolean){
      gl.uniform1f(u.t,t); gl.uniform2f(u.gaze,x,y); gl.uniform1f(u.blink,blink); gl.uniform1f(u.voice,Number(voice));
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    },
    dispose(){gl.deleteTexture(texture);gl.deleteBuffer(quad);gl.deleteProgram(program);},
  };
}
