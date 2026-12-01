# 3D Brain Model Attribution

- **Source geometry**: Colin 27 average brain cortical pial surfaces (`lh.pial` / `rh.pial`) provided with AFNI (`freesurff.Obj` prepared by Josh Moller-Mara, archived in `alperbayram/3DBrainmodel`).
- **Optimization**: Converted to binary glTF (`brain.glb`), centered and normalized, simplified to 49,146 triangles (24,577 vertices), and quantized (`KHR_mesh_quantization`) using `glTF-Transform` for lightweight web rendering.
