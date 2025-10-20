import { ReactNode } from 'react';

interface SlideProps {
  children: ReactNode;
  className?: string;
}

export default function Slide({ children, className = '' }: SlideProps) {
  return (
    <div className={`w-full h-full flex items-center justify-center p-8 md:p-16 ${className}`}>
      <div className="w-full h-full max-w-7xl mx-auto">
        {children}
      </div>
    </div>
  );
}
