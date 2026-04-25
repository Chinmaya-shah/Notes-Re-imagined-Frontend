'use client';

import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

export const PageTransition = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const comp = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.page-animate', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'all'
      });
    }, comp);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={comp} className={className}>
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          const childElement = child as React.ReactElement<{ className?: string }>;
          const childClassName = childElement.props.className || '';
          return React.cloneElement(childElement, {
            className: `${childClassName} page-animate`
          });
        }
        return child;
      })}
    </div>
  );
};

export const ListStagger = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const listRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.list-item-animate', {
        y: 30,
        scale: 0.95,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'back.out(1.2)',
        clearProps: 'all'
      });
    }, listRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={listRef} className={className}>
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          const childElement = child as React.ReactElement<{ className?: string }>;
          const childClassName = childElement.props.className || '';
          return React.cloneElement(childElement, {
            className: `${childClassName} list-item-animate`
          });
        }
        return child;
      })}
    </div>
  );
};
