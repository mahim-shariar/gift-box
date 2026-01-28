import { useRef, useEffect } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import giftBox from "../models/gift_box_free_3.glb";

export default function GiftBox({ customization }) {
  const groupRef = useRef();
  const { scene } = useGLTF(giftBox);

  // Store references to meshes
  const boxMeshes = useRef([]);
  const ribbonMeshes = useRef([]);

  useEffect(() => {
    if (scene) {
      // Clear previous references
      boxMeshes.current = [];
      ribbonMeshes.current = [];

      // Traverse scene to find and store meshes
      scene.traverse((child) => {
        if (child.isMesh) {
          const materialName = child.material?.name;

          if (materialName === "WhiteBox") {
            boxMeshes.current.push(child);
          } else if (materialName === "Ribbon") {
            ribbonMeshes.current.push(child);
          }

          // Hide ground
          if (materialName === "Dark" || child.name.includes("Plane")) {
            child.visible = false;
          }
        }
      });
    }
  }, [scene]);

  useFrame((state) => {
    if (groupRef.current) {
      if (customization.isRotating) {
        groupRef.current.rotation.y += 0.01 * customization.rotationSpeed;
      }

      if (customization.floatAnimation) {
        groupRef.current.position.y =
          Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      }
    }
  });

  // Update box materials
  useEffect(() => {
    boxMeshes.current.forEach((mesh) => {
      if (!mesh.material) return;

      // Update or create material
      if (!mesh.material.isMaterial) {
        mesh.material = new THREE.MeshStandardMaterial({
          color: customization.boxColor,
          roughness: 0.7,
          metalness: 0.3,
        });
      }

      mesh.material.color.set(customization.boxColor);
      mesh.material.roughness = 1 - customization.shine;
      mesh.material.metalness = customization.shine * 0.5;

      // Apply texture effects
      if (customization.boxTexture === "wood") {
        mesh.material.roughness = 0.8;
        mesh.material.metalness = 0.1;
      } else if (customization.boxTexture === "metal") {
        mesh.material.roughness = 0.3;
        mesh.material.metalness = 0.9;
      } else if (customization.boxTexture === "glossy") {
        mesh.material.roughness = 0.1;
        mesh.material.metalness = 0.5;
      } else if (customization.boxTexture === "matte") {
        mesh.material.roughness = 0.9;
        mesh.material.metalness = 0;
      }

      mesh.material.needsUpdate = true;
    });
  }, [
    customization.boxColor,
    customization.shine,
    customization.boxTexture,
    customization.metallic,
  ]);

  // Update ribbon materials
  useEffect(() => {
    ribbonMeshes.current.forEach((mesh) => {
      if (!mesh.material) return;

      // Update or create material
      if (!mesh.material.isMaterial) {
        mesh.material = new THREE.MeshStandardMaterial({
          color: customization.ribbonColor,
          roughness: 0.5,
        });
      }

      mesh.material.color.set(customization.ribbonColor);

      // Apply pattern effects
      if (customization.ribbonPattern === "striped") {
        mesh.material.emissive = new THREE.Color(customization.ribbonColor);
        mesh.material.emissiveIntensity = 0.3;
      } else if (customization.ribbonPattern === "dotted") {
        mesh.material.roughness = 0.9;
      } else if (customization.ribbonPattern === "diagonal") {
        mesh.material.roughness = 0.6;
        mesh.material.metalness = 0.4;
      } else {
        // Reset for solid pattern
        mesh.material.roughness = 0.5;
        mesh.material.metalness = 0;
        mesh.material.emissive = new THREE.Color(0x000000);
        mesh.material.emissiveIntensity = 0;
      }

      mesh.material.needsUpdate = true;
    });
  }, [customization.ribbonColor, customization.ribbonPattern]);

  if (!scene) return null;

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <primitive object={scene} scale={1.5} />
    </group>
  );
}

useGLTF.preload(giftBox);
