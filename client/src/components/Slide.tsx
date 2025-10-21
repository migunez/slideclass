import { ReactNode } from 'react';

interface SlideProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'centered' | 'split' | 'full-width';
}

export default function Slide({ children, className = '', variant = 'default' }: SlideProps) {
  const getVariantClasses = () => {
    switch (variant) {
      case 'centered':
        return 'items-center justify-center text-center';
      case 'split':
        return 'items-center justify-between';
      case 'full-width':
        return 'items-start justify-start p-0';
      default:
        return 'items-start justify-start';
    }
  };

  return (
    <div className={`w-full h-full flex ${getVariantClasses()} p-12 md:p-16 lg:p-20 ${className}`}>
      <div className="w-full h-full max-w-8xl mx-auto">
        {children}
      </div>
    </div>
  );
}
