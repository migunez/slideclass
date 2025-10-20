import Presentation from '../Presentation';
import { slides } from '../SlideContent';

export default function PresentationExample() {
  return (
    <Presentation 
      slides={slides}
      onClose={() => console.log('Presentation closed')}
    />
  );
}
