import { useState } from "react";
import { useLocation } from "wouter";
import Navbar from "@/components/Navbar";
import LecturesList from "@/components/LecturesList";
import type { Lecture } from "@shared/schema";

const mockLectures: Lecture[] = [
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

export default function Lectures() {
  const [, setLocation] = useLocation();
  const [lectures, setLectures] = useState<Lecture[]>(mockLectures);
  
  const user = { username: "yousef0123n", role: "professor" };

  const handleLogout = () => {
    console.log('Logout');
    setLocation("/login");
  };

  const handleAddLecture = (data: { title: string; description: string; audioUrl: string; imageUrl: string }) => {
    const newLecture: Lecture = {
      id: String(Date.now()),
      ...data
    };
    setLectures([...lectures, newLecture]);
    console.log('Added lecture:', newLecture);
  };

  const handleEditLecture = (id: string, data: { title: string; description: string; audioUrl: string; imageUrl: string }) => {
    setLectures(lectures.map(lecture => 
      lecture.id === id ? { ...lecture, ...data } : lecture
    ));
    console.log('Edited lecture:', id, data);
  };

  const handleDeleteLecture = (id: string) => {
    setLectures(lectures.filter(lecture => lecture.id !== id));
    console.log('Deleted lecture:', id);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={user} onLogout={handleLogout} />
      <LecturesList 
        lectures={lectures}
        isProfessor={user.role === "professor"}
        onAddLecture={handleAddLecture}
        onEditLecture={handleEditLecture}
        onDeleteLecture={handleDeleteLecture}
      />
    </div>
  );
}
