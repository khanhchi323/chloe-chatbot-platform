import React from 'react';
import Image from 'next/image';

interface MomoLogoProps {
  className?: string;
  size?: number;
}

// Using the actual Momo logo from public folder
export function MomoLogo({ className = '', size = 40 }: MomoLogoProps) {
  return (
    <div 
      className={`relative flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src="/momo.png"
        alt="MoMo Logo"
        width={size}
        height={size}
        className="object-contain"
        priority
        unoptimized
      />
    </div>
  );
}

// Simple version - using actual Momo logo
export function MomoLogoSimple({ className = '', size = 40 }: MomoLogoProps) {
  return (
    <div 
      className={`relative flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src="/momo.png"
        alt="MoMo"
        width={size}
        height={size}
        className="object-contain"
        priority
        unoptimized
      />
    </div>
  );
}

// Text logo version with actual Momo logo
export function MomoTextLogo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <MomoLogoSimple size={32} />
      <span 
        className="font-bold text-transparent bg-clip-text"
        style={{
          backgroundImage: 'linear-gradient(135deg, #A50064 0%, #C2185B 50%, #E91E63 100%)',
          fontSize: '20px',
          letterSpacing: '-0.5px'
        }}
      >
        MoMo
      </span>
    </div>
  );
}

