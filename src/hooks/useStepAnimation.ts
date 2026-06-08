import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useWizardStore } from '../store/wizardStore';

gsap.registerPlugin(useGSAP);

export function useStepAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const currentStep = useWizardStore((s) => s.currentStep);
  const direction = useWizardStore((s) => s.direction);

  useGSAP(
    () => {
      const fromX = direction === 'forward' ? 40 : -40;
      gsap.fromTo(
        containerRef.current,
        { x: fromX, autoAlpha: 0 },
        { x: 0, autoAlpha: 1, duration: 0.4, ease: 'power2.out' },
      );
    },
    { dependencies: [currentStep, direction], scope: containerRef },
  );

  return containerRef;
}

export function useStaggerEntrance(itemsContainer: string) {
  useEffect(() => {
    gsap.from(itemsContainer, {
      autoAlpha: 0,
      y: 16,
      duration: 0.3,
      stagger: 0.08,
      ease: 'power2.out',
    });
  }, [itemsContainer]);
}
