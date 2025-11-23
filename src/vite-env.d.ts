/// <reference types="vite/client" />

import { Object3DNode } from '@react-three/fiber'

declare global {
    namespace JSX {
        interface IntrinsicElements {
            dotMaterial: Object3DNode<any, any>
        }
    }
}
