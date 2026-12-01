'use client';

import React, { memo, useMemo } from 'react';

interface AppLogoProps {
  className?: string;
  onClick?: () => void;
}

const AppLogo = memo(function AppLogo({
  className = '',
  onClick,
}: AppLogoProps) {
  const containerClassName = useMemo(() => {
    const classes = ['flex items-center'];
    if (onClick) classes.push('cursor-pointer hover:opacity-80 transition-opacity');
    if (className) classes.push(className);
    return classes.join(' ');
  }, [onClick, className]);

  return <div className={containerClassName} onClick={onClick} />;
});

export default AppLogo;