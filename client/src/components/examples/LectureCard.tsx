import LectureCard from '../LectureCard';

const mockLecture = {
  id: "1",
  title: "Introduction to Computer Science",
  description: "Learn the fundamentals of programming and computational thinking",
  audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  imageUrl: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=450&fit=crop"
};

export default function LectureCardExample() {
  return (
    <div className="p-4 max-w-sm">
      <LectureCard 
        lecture={mockLecture}
        isProfessor={true}
        onEdit={(lecture) => console.log('Edit lecture:', lecture)}
        onDelete={(id) => console.log('Delete lecture:', id)}
      />
    </div>
  );
}
