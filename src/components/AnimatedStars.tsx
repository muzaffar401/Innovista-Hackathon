'use client';

import React from 'react';

export function AnimatedStars() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden">
      <div className="absolute inset-0 h-full w-full bg-transparent">
        <div className="animated-grid absolute bottom-0 left-0 right-0 top-0 hidden [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] dark:block"></div>
        <div id="stars" />
        <div id="stars2" />
        <div id="stars3" />
      </div>
    </div>
  );
}
