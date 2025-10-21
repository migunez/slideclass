import { useState } from 'react';
import StartScreen from '@/components/StartScreen';
import Presentation from '@/components/Presentation';
import { slides } from '@/components/SlideContentComplete30';

export default function Home() {
  const [isPresentationActive, setIsPresentationActive] = useState(false);

  return (
    <>
      {!isPresentationActive ? (
        <StartScreen onStart={() => setIsPresentationActive(true)} />
      ) : (
        <Presentation 
          slides={slides}
          onClose={() => setIsPresentationActive(false)}
        />
      )}
    </>
  );
}
