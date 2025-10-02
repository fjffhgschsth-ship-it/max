import { useState } from 'react';
import LectureModal from '../LectureModal';
import { Button } from '@/components/ui/button';

export default function LectureModalExample() {
  const [open, setOpen] = useState(false);
  
  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <LectureModal 
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={(data) => {
          console.log('Submit lecture:', data);
          setOpen(false);
        }}
      />
    </div>
  );
}
