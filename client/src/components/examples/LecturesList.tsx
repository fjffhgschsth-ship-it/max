import LecturesList from '../LecturesList';

const mockLectures = [
  {
    id: "1",
    title: "Introduction to Computer Science",
    description: "Learn the fundamentals of programming and computational thinking",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    imageUrl: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=450&fit=crop"
  },
  {
    id: "2",
    title: "Data Structures and Algorithms",
    description: "Master essential data structures and algorithmic techniques",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=450&fit=crop"
  },
  {
    id: "3",
    title: "Database Systems",
    description: "Understanding relational databases and SQL",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    imageUrl: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&h=450&fit=crop"
  }
];

export default function LecturesListExample() {
  return (
    <LecturesList 
      lectures={mockLectures}
      isProfessor={true}
      onAddLecture={(data) => console.log('Add lecture:', data)}
      onEditLecture={(id, data) => console.log('Edit lecture:', id, data)}
      onDeleteLecture={(id) => console.log('Delete lecture:', id)}
    />
  );
}
