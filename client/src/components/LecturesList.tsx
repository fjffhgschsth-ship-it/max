import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, BookOpen } from "lucide-react";
import LectureCard from "./LectureCard";
import LectureModal from "./LectureModal";
import type { Lecture } from "@shared/schema";

interface LecturesListProps {
  lectures: Lecture[];
  isProfessor: boolean;
  onAddLecture?: (data: { title: string; description: string; audioUrl: string; imageUrl: string }) => void;
  onEditLecture?: (id: string, data: { title: string; description: string; audioUrl: string; imageUrl: string }) => void;
  onDeleteLecture?: (id: string) => void;
}

export default function LecturesList({ 
  lectures, 
  isProfessor, 
  onAddLecture,
  onEditLecture,
  onDeleteLecture 
}: LecturesListProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingLecture, setEditingLecture] = useState<Lecture | null>(null);

  const handleEdit = (lecture: Lecture) => {
    setEditingLecture(lecture);
    setModalOpen(true);
  };

  const handleModalSubmit = (data: { title: string; description: string; audioUrl: string; imageUrl: string }) => {
    if (editingLecture) {
      onEditLecture?.(editingLecture.id, data);
    } else {
      onAddLecture?.(data);
    }
    setEditingLecture(null);
    setModalOpen(false);
  };

  const handleModalClose = () => {
    setEditingLecture(null);
    setModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold">Lectures</h1>
          <p className="text-muted-foreground mt-1">
            {isProfessor ? "Manage your lecture content" : "Browse available lectures"}
          </p>
        </div>
        
        {isProfessor && (
          <Button onClick={() => setModalOpen(true)} data-testid="button-add-lecture">
            <Plus className="h-4 w-4 mr-2" />
            Add Lecture
          </Button>
        )}
      </div>

      {lectures.length === 0 ? (
        <div className="text-center py-16">
          <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No lectures available yet</h3>
          <p className="text-sm text-muted-foreground">
            {isProfessor 
              ? "Create your first lecture to get started" 
              : "Check back later for new content"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lectures.map((lecture) => (
            <LectureCard
              key={lecture.id}
              lecture={lecture}
              isProfessor={isProfessor}
              onEdit={handleEdit}
              onDelete={onDeleteLecture}
            />
          ))}
        </div>
      )}

      <LectureModal
        open={modalOpen}
        onClose={handleModalClose}
        onSubmit={handleModalSubmit}
        lecture={editingLecture}
      />
    </div>
  );
}
