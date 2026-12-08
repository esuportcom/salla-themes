/**
 * Lolita (Naqaa edition): scroll reveal, back-to-top and product-card effects.
 * The home blocks themselves are registered in app/router.tsx.
 */
import { hookRegistry } from '@salla.sa/twilight-theme-engine/hooks';
import { createElement } from 'react';
import { NqEnhancer } from './components/NqEnhancer';

hookRegistry.register('footer:end', () => createElement(NqEnhancer));
