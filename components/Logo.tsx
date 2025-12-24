
import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`flex items-center gap-2 ${className}`}>
    <img src="/logoblack.png" alt="ITLU USA Logo" className="h-full w-auto" />
  </div>
);

export default Logo;
