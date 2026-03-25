import { forwardRef } from "react";
import { MeshStandardMaterial } from "three";

/**
 * Dark matte surface material with soft reflection
 * for the NFC Card.
 */
const CardMaterial = forwardRef((props, ref) => {
  return (
    <meshStandardMaterial
      ref={ref}
      color="#18181b"          // Zinc 900
      roughness={0.7}          // Matte surface
      metalness={0.3}          // Slight metallic undertone
      envMapIntensity={0.8}    // Soft environmental reflection
      {...props}
    />
  );
});

CardMaterial.displayName = "CardMaterial";

export default CardMaterial;
