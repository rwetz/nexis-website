// ╔══════════════════════════════════════╗
// ║  Ryan Wetzstein                      ║
// ║  Website                             ║
// ║  2026                                ║
// ╚══════════════════════════════════════╝

import * as THREE from "three";

// Ashima 3D simplex noise (MIT, Ian McEwan / Stefan Gustavson).
const NOISE = /* glsl */ `
vec3 lq_mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 lq_mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 lq_perm(vec4 x){return lq_mod289(((x*34.0)+1.0)*x);}
vec4 lq_tis(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float lq_snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=lq_mod289(i);
  vec4 p=lq_perm(lq_perm(lq_perm(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=lq_tis(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

export type LiquidUniforms = {
  uTime: { value: number };
  uAmp: { value: number };
  uScale: { value: number };
};

/**
 * Mirror-finish metal whose surface normal is stirred by slow 3D noise, so
 * the environment slides across it like a pool of mercury. Geometry stays
 * put; only the reflections flow, which keeps the silhouette crisp.
 */
export function createLiquidChrome(): { material: THREE.MeshPhysicalMaterial; uniforms: LiquidUniforms } {
  const uniforms: LiquidUniforms = {
    uTime: { value: 0 },
    uAmp: { value: 0.12 },
    uScale: { value: 1.6 },
  };
  const material = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#ffffff"),
    metalness: 1,
    roughness: 0.07,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    envMapIntensity: 1.35,
  });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vLiquidPos;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvLiquidPos = position;");
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>\nvarying vec3 vLiquidPos;\nuniform float uTime;\nuniform float uAmp;\nuniform float uScale;\n${NOISE}`,
      )
      .replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
        vec3 lqp = vLiquidPos * uScale + vec3(uTime * 0.11, uTime * -0.07, uTime * 0.23);
        vec3 lqn = vec3(lq_snoise(lqp), lq_snoise(lqp + 19.7), lq_snoise(lqp + 43.1));
        lqn += 0.5 * vec3(lq_snoise(lqp * 2.3 + 7.0), lq_snoise(lqp * 2.3 + 31.0), 0.0);
        normal = normalize(normal + lqn * uAmp);`,
      );
  };
  material.customProgramCacheKey = () => "nexis-liquid-chrome";
  material.userData.liquid = uniforms;
  return { material, uniforms };
}
