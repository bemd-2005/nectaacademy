import {Canvas,useFrame} from '@react-three/fiber'
import {useMemo,useRef} from 'react'
import * as THREE from 'three'
import {FILIERES} from './data.js'
export const scroll={p:0}
const low=(navigator.hardwareConcurrency||4)<=4||matchMedia('(prefers-reduced-motion: reduce)').matches
function Rig(){useFrame(({camera,pointer},d)=>{const k=Math.min(1,d*3);camera.position.z+=(5-scroll.p*70-camera.position.z)*k;camera.position.x+=(pointer.x*1.2-camera.position.x)*k;camera.position.y+=(pointer.y*.8-camera.position.y)*k;camera.lookAt(0,0,camera.position.z-10)})}
function Gate({i,c,on}){
  const g=useRef(),o=useRef()
  useFrame((s,d)=>{g.current.rotation.z+=d*(.25+i*.05);g.current.scale.setScalar(THREE.MathUtils.lerp(g.current.scale.x,on?1.3:1,.08));o.current.rotation.y+=d*.6;o.current.rotation.x+=d*.3})
  return <group position={[0,0,-10-i*12]}>
    <group ref={g}><mesh><torusGeometry args={[3.4,.07,16,120]}/><meshBasicMaterial color={c}/></mesh>
    <mesh rotation={[0,0,1]}><torusGeometry args={[2.6,.03,8,100]}/><meshBasicMaterial color={c} transparent opacity={.5}/></mesh></group>
    <mesh ref={o} position={[i%2?3.4:-3.4,0,0]}><icosahedronGeometry args={[.8,1]}/><meshBasicMaterial color={c} wireframe/></mesh>
  </group>}
function Stars({n}){
  const pos=useMemo(()=>{const a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=(Math.random()-.5)*40;a[i*3+1]=(Math.random()-.5)*24;a[i*3+2]=-Math.random()*90}return a},[n])
  return <points><bufferGeometry><bufferAttribute attach="attributes-position" array={pos} count={n} itemSize={3}/></bufferGeometry><pointsMaterial size={.07} color="#ffb070" transparent opacity={.8}/></points>}
export default function Scene({focus}){
  return <div className="cv" aria-hidden="true"><Canvas dpr={low?1:[1,1.75]} camera={{fov:60,position:[0,0,5]}} gl={{antialias:!low}} eventSource={document.body} eventPrefix="client">
    <color attach="background" args={['#07102e']}/><fog attach="fog" args={['#07102e',8,45]}/>
    <Rig/><Stars n={low?500:1800}/>{FILIERES.map((f,i)=><Gate key={f.n} i={i} c={f.c} on={focus===i}/>)}
  </Canvas></div>}
