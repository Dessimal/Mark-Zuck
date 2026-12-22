import { loadFont as loadMontserrat } from '@remotion/google-fonts/Montserrat';
import { loadFont as loadPoppins } from '@remotion/google-fonts/Poppins';
import { loadFont as loadDancingScript } from '@remotion/google-fonts/DancingScript';

// Load once at module scope so the same font families are used in Studio and renders.
export const { fontFamily: montserrat } = loadMontserrat();
export const { fontFamily: poppins } = loadPoppins();
export const { fontFamily: dancingScript } = loadDancingScript();
