import {useMemo,useRef} from 'react'
import {useFrame} from '@react-three/fiber'
import * as THREE from 'three'
import {buildTypographyInstances} from '../utils/typographyPlacement.js'
import {wordVertexShader,wordFragmentShader,glowFragmentShader} from '../shaders/wordShaders.js'
import {PETAL_COUNT,COLORS} from '../App.jsx'
function makeGeometry(instances){
 const g=new THREE.InstancedBufferGeometry()
 g.setAttribute('position',new THREE.Float32BufferAttribute([-.5,-.12,0,.5,-.12,0,.5,.12,0,-.5,.12,0],3))
 g.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));g.setIndex([0,1,2,0,2,3])
 const attr=(name,size,key)=>g.setAttribute(name,new THREE.InstancedBufferAttribute(new Float32Array(instances.flatMap(item=>item[key])),size))
 attr('aOpen',3,'open');attr('aClosed',3,'closed');attr('aTangent',3,'tangent');attr('aNormal',3,'normal');attr('aHinge',3,'hinge');attr('aColor',3,'color');attr('aUvRect',4,'uv')
 g.setAttribute('aDelay',new THREE.InstancedBufferAttribute(new Float32Array(instances.map(i=>i.delay)),1))
 g.setAttribute('aType',new THREE.InstancedBufferAttribute(new Float32Array(instances.map(i=>i.type)),1))
 g.setAttribute('aScale',new THREE.InstancedBufferAttribute(new Float32Array(instances.map(i=>i.scale)),1))
 g.instanceCount=instances.length;g.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,3.2,0),12);return g
}
export default function TypographyFlower({atlas,density,progressRef}){
 const solid=useRef(),glow=useRef()
 const materials=useMemo(()=>{const u={uAtlas:{value:atlas},uTime:{value:0},uBreath:{value:0}};return{solid:new THREE.ShaderMaterial({uniforms:THREE.UniformsUtils.clone(u),vertexShader:wordVertexShader,fragmentShader:wordFragmentShader,transparent:true,depthWrite:false,side:THREE.DoubleSide}),glow:new THREE.ShaderMaterial({uniforms:THREE.UniformsUtils.clone(u),vertexShader:wordVertexShader,fragmentShader:glowFragmentShader,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide})}},[atlas])
 const geometry=useMemo(()=>makeGeometry(buildTypographyInstances({petalCount:PETAL_COUNT,density,colors:COLORS})),[density])
 useFrame(({clock})=>{for(const m of[materials.solid,materials.glow]){m.uniforms.uTime.value=progressRef.current;m.uniforms.uBreath.value=clock.elapsedTime}if(solid.current)solid.current.rotation.y=Math.sin(clock.elapsedTime*.16)*.025;if(glow.current)glow.current.rotation.y=solid.current?.rotation.y||0})
 return <group><mesh ref={solid} geometry={geometry} material={materials.solid} frustumCulled={false}/><mesh ref={glow} geometry={geometry} material={materials.glow} frustumCulled={false}/></group>
}