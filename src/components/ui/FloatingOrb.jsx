import React, { useRef, useState, Suspense, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, useGLTF, Environment, ContactShadows, Center, useAnimations } from '@react-three/drei';
import * as THREE from 'three';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex items-center justify-center border border-rose/30 rounded-2xl bg-white/5 p-6 text-center">
          <p className="text-rose font-display text-lg">
            3D Avatar Loading Issue.<br/>
          </p>
        </div>
      );
    }
    return this.props.children; 
  }
}

// Purpose-driven holographic details requested by User!
const CustomDecorations = () => {
    const ringRef = useRef();
    const bowRef = useRef();

    useFrame((state, delta) => {
       if (ringRef.current) {
          ringRef.current.rotation.y += delta; // Orbiting tech halo
       }
       if (bowRef.current) {
          // Subtle floating bow
          bowRef.current.position.y = 2.8 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
       }
    });

    return (
        <group>
            {/* Tech Halo */ }
            <mesh ref={ringRef} position={[0, 2.8, 0]} rotation={[Math.PI / 2.5, 0, 0]}>
                <torusGeometry args={[0.9, 0.02, 16, 64]} />
                <meshStandardMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={0.6} />
            </mesh>

            {/* Floating Bow - Cyberpink Aesthetic */}
            <group ref={bowRef} position={[0.4, 2.8, 0]} rotation={[0, 0, -0.2]}>
                <mesh> {/* Center */}
                    <sphereGeometry args={[0.12, 16, 16]} />
                    <meshStandardMaterial color="#C2185B" metalness={0.8} />
                </mesh>
                <mesh position={[-0.15, 0, 0]} rotation={[0, 0, 0.2]}>
                    <torusGeometry args={[0.12, 0.04, 16, 32]} />
                    <meshStandardMaterial color="#F8BBD9" metalness={0.6} />
                </mesh>
                <mesh position={[0.15, 0, 0]} rotation={[0, 0, -0.2]}>
                    <torusGeometry args={[0.12, 0.04, 16, 32]} />
                    <meshStandardMaterial color="#F8BBD9" metalness={0.6} />
                </mesh>
            </group>

            {/* Orbital Force Fields / Rings bounding the Model */}
            <group position={[0, 1.2, 0]}>
                <mesh rotation={[Math.PI / 2.2, 0, 0]}>
                    <torusGeometry args={[2.5, 0.015, 16, 64]} />
                    <meshStandardMaterial color="#B2DFDB" transparent opacity={0.6} emissive="#B2DFDB" />
                </mesh>
                <mesh rotation={[Math.PI / 3, Math.PI / 4, 0]}>
                    <torusGeometry args={[3, 0.01, 16, 64]} />
                    <meshStandardMaterial color="#9C6FDE" transparent opacity={0.4} emissive="#9C6FDE" />
                </mesh>
            </group>

            {/* Glowing Data Particles */}
            {[...Array(5)].map((_, i) => (
                <Float key={i} speed={2} rotationIntensity={2} floatIntensity={5}>
                   <mesh position={[Math.cos(i * 1.2) * 2, 0.5 + Math.sin(i)*1.5, Math.sin(i * 1.2) * 2]}>
                       <sphereGeometry args={[0.06, 16, 16]} />
                       <meshStandardMaterial color="#FFF8F9" emissive="#FFD700" emissiveIntensity={1} />
                   </mesh>
                </Float>
            ))}
        </group>
    );
};

const AvatarModel = () => {
  const group = useRef();
  
  const { scene, animations } = useGLTF('/avatar.glb');
  const { actions, names } = useAnimations(animations, group);
  const [hovered, setHovered] = useState(false);

  // Purposefully mapping textures - Tech Fusion
  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh && child.material) {
        child.material = child.material.clone();
        
        const matName = child.material.name ? child.material.name.toLowerCase() : '';
        const meshName = child.name ? child.name.toLowerCase() : '';

        // Pitch Black Eyes / Visor
        if (meshName.includes('eye') || matName.includes('eye') || meshName.includes('face') || matName.includes('face')) {
           child.material.color = new THREE.Color('#0D0D1A'); // Navy Black
           child.material.emissive = new THREE.Color('#000000');
           child.material.metalness = 0.9;
           child.material.roughness = 0.1;
        }
        // Gold Joints / Accents
        else if (meshName.includes('joint') || matName.includes('joint')) {
           child.material.color = new THREE.Color('#FFD700'); // Gold
           child.material.metalness = 1.0;
           child.material.roughness = 0.2;
           child.material.emissive = new THREE.Color('#000000');
        }
        // Pearlescent Main Body (Matches color palette dynamically with lighting)
        else {
           child.material.color = new THREE.Color('#FFF8F9'); // Warm Pearlescent White
           child.material.emissive = new THREE.Color('#C2185B'); // Deep rose underglow
           child.material.emissiveIntensity = 0.05; 
           child.material.metalness = 0.7;
           child.material.roughness = 0.3;
        }
      }
    });
  }, [scene]);

  useEffect(() => {
    if (actions['Idle']) {
      actions['Idle'].reset().fadeIn(0.5).play();
    } else if (names.length > 0) {
      actions[names[0]].reset().fadeIn(0.5).play();
    }
  }, [actions, names]);

  useFrame((state, delta) => {
    if (group.current) {
      const targetX = state.pointer.x * 1.5;
      const targetY = state.pointer.y * 1.5;
      
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetX * 0.8, 0.05);
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -targetY * 0.2, 0.05);

      const targetScale = hovered ? 0.75 : 0.65;
      group.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  const handleClick = (e) => {
    e.stopPropagation();

    const playAnim = actions['Jump'] || actions['Dance'];
    if (playAnim && actions['Idle']) {
        playAnim.reset().fadeIn(0.2).play();
        playAnim.setLoop(THREE.LoopOnce, 1);
        playAnim.clampWhenFinished = true;
        
        setTimeout(() => {
            if (actions['Idle']) actions['Idle'].reset().fadeIn(0.5).play();
        }, 1200);
    }
  };

  return (
    <group 
      ref={group}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = 'none'; }}
      onClick={handleClick}
    >
      <primitive object={scene} />
      <CustomDecorations />
    </group>
  );
};

useGLTF.preload('/avatar.glb');

const LoadingSpinner = () => {
    const meshRef = useRef();
    useFrame((state, delta) => {
        if(meshRef.current) {
            meshRef.current.rotation.x += delta;
            meshRef.current.rotation.y += delta;
        }
    });

    return (
        <mesh ref={meshRef}>
            <octahedronGeometry args={[0.6, 0]} />
            <meshBasicMaterial color="#9C6FDE" wireframe />
        </mesh>
    );
};

const FloatingOrb = () => {
  return (
    <ErrorBoundary>
      <div className="w-full h-[400px] md:h-[600px] relative z-20 cursor-pointer">
        <Canvas camera={{ position: [0, 0, 6.5], fov: 45 }}>
          
          <ambientLight intensity={0.6} color="#9C6FDE" /> 
          <spotLight position={[2, 5, 5]} angle={0.3} penumbra={1} intensity={2} color="#FFF8F9" castShadow />
          
          <pointLight position={[5, -2, -5]} intensity={4} color="#C2185B" />
          <pointLight position={[-5, 3, -5]} intensity={3} color="#B2DFDB" />
          
          <Suspense fallback={<LoadingSpinner />}>
            <Float speed={2} rotationIntensity={0.05} floatIntensity={0.3}>
              <Center>
                <AvatarModel />
              </Center>
            </Float>
            <Environment preset="city" />
            <ContactShadows position={[0, -1.8, 0]} opacity={0.4} scale={10} blur={2.5} far={4} color="#0D0D1A" />
          </Suspense>

        </Canvas>
      </div>
    </ErrorBoundary>
  );
};

export default FloatingOrb;
