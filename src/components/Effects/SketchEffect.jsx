import React, { forwardRef, useMemo } from 'react'
import { Uniform } from 'three'
import { Effect } from 'postprocessing'

// --- CUSTOM GLSL SHADER ---
const sketchFragmentShader = `
uniform float uTime;
uniform float uIntensity; // 0 = Normal, 1 = Full Sketch
uniform sampler2D tDiffuse;
uniform sampler2D tDepth;

// Simplex Noise (Standard Implementation)
vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
           -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy) );
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
  + i.x + vec3(0.0, i1.x, 1.0 ));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m ;
  m = m*m ;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
    // 1. Get Depth (Edge Detection)
    // Simple neighbor sampling for Sobel-like effect
    float depth = texture2D(tDepth, uv).r;
    float depthLeft = texture2D(tDepth, uv + vec2(-0.001, 0.0)).r;
    float depthUp = texture2D(tDepth, uv + vec2(0.0, -0.001)).r;
    
    // Calculate Edge
    float edge = (abs(depth - depthLeft) + abs(depth - depthUp)) * 100.0;
    edge = clamp(edge, 0.0, 1.0);

    // 2. Paper Grain (Static Noise)
    // Scale UV by screen resolution ratio usually, but fixed is fine for now
    float grain = snoise(uv * 800.0); 
    grain = grain * 0.5 + 0.5; // Remap to 0-1

    // 3. Create "Sketch" Color (White Paper, Black Lines)
    vec3 sketchColor = vec3(grain * 0.9 + 0.1); // Paper base
    sketchColor -= vec3(edge); // Subtract lines

    // 4. Color Processing (Desaturation)
    float gray = dot(inputColor.rgb, vec3(0.299, 0.587, 0.114));
    vec3 mixedColor = mix(inputColor.rgb, vec3(gray), uIntensity);

    // 5. Final Mix
    // If uIntensity is 0, show inputColor. 
    // If uIntensity is 1, show sketchColor.
    vec3 finalColor = mix(mixedColor, sketchColor, uIntensity);

    outputColor = vec4(finalColor, inputColor.a);
}
`

class SketchEffectImpl extends Effect {
    constructor({ intensity = 0, speed = 1 }) {
        super(
            'SketchEffect',
            sketchFragmentShader,
            {
                uniforms: new Map([
                    ['uIntensity', new Uniform(intensity)],
                    ['uTime', new Uniform(0)]
                ])
            }
        )
    }

    update(renderer, inputBuffer, deltaTime) {
        this.uniforms.get('uTime').value += deltaTime
    }
}

export const SketchEffect = forwardRef(({ intensity = 0 }, ref) => {
    // 1. Create Effect ONCE (Critical for performance)
    const effect = useMemo(() => new SketchEffectImpl({ intensity: 0 }), [])

    // 2. Update Uniform when prop changes
    React.useEffect(() => {
        // Safe check in case shader isn't ready
        if (effect.uniforms.get('uIntensity')) {
            effect.uniforms.get('uIntensity').value = intensity
        }
    }, [intensity, effect])

    // Allow animation from parent
    if (ref) {
        ref.current = effect
    }

    return <primitive object={effect} dispose={null} />
})
