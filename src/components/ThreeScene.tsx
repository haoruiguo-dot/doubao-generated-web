import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import styled from 'styled-components';

interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
}

interface ThreeSceneProps {
  portfolioItems: PortfolioItem[];
  onItemClick: (item: PortfolioItem) => void;
}

const ThreeScene: React.FC<ThreeSceneProps> = ({ portfolioItems, onItemClick }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 30;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 10;
    controls.maxDistance = 50;

    // Lights
    const ambientLight = new THREE.AmbientLight(0x404040, 2);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0x00ffff, 2);
    directionalLight.position.set(1, 1, 1);
    scene.add(directionalLight);

    const pointLight = new THREE.PointLight(0xff00ff, 2);
    pointLight.position.set(-10, 10, 10);
    scene.add(pointLight);

    // Create portfolio items
    const portfolioMeshes: THREE.Mesh[] = [];
    
    portfolioItems.forEach((item, index) => {
      // Create card geometry
      const geometry = new THREE.BoxGeometry(5, 4, 0.2);
      
      // Create material with neon effect
      const material = new THREE.MeshPhongMaterial({
        color: 0x101030,
        emissive: 0x00ffff,
        emissiveIntensity: 0.3,
        specular: 0xffffff,
        shininess: 100,
      });
      
      const mesh = new THREE.Mesh(geometry, material);
      
      // Position the card in a circular pattern
      const angle = (index / portfolioItems.length) * Math.PI * 2;
      const radius = 15;
      mesh.position.x = Math.cos(angle) * radius;
      mesh.position.y = Math.sin(angle) * radius;
      mesh.position.z = Math.sin(index) * 5;
      
      // Random rotation for visual interest
      mesh.rotation.x = (Math.random() - 0.5) * 0.2;
      mesh.rotation.y = (Math.random() - 0.5) * 0.2;
      
      scene.add(mesh);
      portfolioMeshes.push(mesh);
    });

    // Handle window resize
    const handleResize = () => {
      if (!mountRef.current) return;
      
      camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    // Raycaster for object selection
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handleMouseClick = (event: MouseEvent) => {
      if (!mountRef.current) return;
      
      // Calculate mouse position in normalized device coordinates
      const rect = mountRef.current.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      
      // Update the raycaster
      raycaster.setFromCamera(mouse, camera);
      
      // Calculate objects intersecting the ray
      const intersects = raycaster.intersectObjects(portfolioMeshes);
      
      if (intersects.length > 0) {
        const selectedMesh = intersects[0].object as THREE.Mesh;
        const index = portfolioMeshes.indexOf(selectedMesh);
        
        if (index !== -1 && portfolioItems[index]) {
          setSelectedItem(portfolioItems[index]);
          onItemClick(portfolioItems[index]);
          
          // Highlight the selected mesh
          portfolioMeshes.forEach(mesh => {
            (mesh.material as THREE.MeshPhongMaterial).emissiveIntensity = 0.3;
          });
          
          (selectedMesh.material as THREE.MeshPhongMaterial).emissiveIntensity = 0.8;
        }
      }
    };

    mountRef.current.addEventListener('click', handleMouseClick);

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      
      // Rotate all portfolio items slowly
      portfolioMeshes.forEach((mesh, index) => {
        mesh.rotation.y += 0.005;
        mesh.rotation.x = Math.sin(Date.now() * 0.001 + index) * 0.1;
      });
      
      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (mountRef.current) {
        mountRef.current.removeEventListener('click', handleMouseClick);
        mountRef.current.removeChild(renderer.domElement);
      }
      
      // Dispose of materials and geometries
      portfolioMeshes.forEach(mesh => {
        mesh.geometry.dispose();
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach(material => material.dispose());
        } else {
          mesh.material.dispose();
        }
      });
    };
  }, [portfolioItems, onItemClick]);

  return (
    <SceneContainer ref={mountRef}>
      {selectedItem && (
        <SelectedItemInfo>
          <h3>{selectedItem.title}</h3>
          <p>{selectedItem.description}</p>
        </SelectedItemInfo>
      )}
    </SceneContainer>
  );
};

const SceneContainer = styled.div`
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
`;

const SelectedItemInfo = styled.div`
  position: absolute;
  bottom: 2rem;
  left: 2rem;
  right: 2rem;
  background: rgba(10, 10, 30, 0.8);
  border: 1px solid #0ff;
  border-radius: 8px;
  padding: 1.5rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 0 20px rgba(0, 255, 255, 0.3);
  
  h3 {
    color: #0ff;
    margin-bottom: 0.5rem;
    font-size: 1.5rem;
  }
  
  p {
    color: #fff;
    font-size: 1rem;
  }
  
  @media (max-width: 768px) {
    bottom: 1rem;
    left: 1rem;
    right: 1rem;
    padding: 1rem;
    
    h3 {
      font-size: 1.2rem;
    }
    
    p {
      font-size: 0.9rem;
    }
  }
`;

export default ThreeScene;