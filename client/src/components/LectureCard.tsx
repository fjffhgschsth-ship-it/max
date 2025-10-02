import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, Pencil, Trash2, Image as ImageIcon } from "lucide-react";
import type { Lecture } from "@shared/schema";

interface LectureCardProps {
  lecture: Lecture;
  isProfessor: boolean;
  onEdit?: (lecture: Lecture) => void;
  onDelete?: (id: string) => void;
}

export default function LectureCard({ lecture, isProfessor, onEdit, onDelete }: LectureCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <Card className="overflow-hidden hover-elevate">
      <div className="aspect-video bg-muted relative">
        {lecture.imageUrl ? (
          <img 
            src={lecture.imageUrl} 
            alt={lecture.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ImageIcon className="h-12 w-12 text-muted-foreground" />
          </div>
        )}
      </div>
      
      <CardContent className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-xl" data-testid={`text-title-${lecture.id}`}>
            {lecture.title}
          </h3>
          {lecture.description && (
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
              {lecture.description}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={togglePlay}
              data-testid={`button-play-${lecture.id}`}
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 mr-2" />
              ) : (
                <Play className="h-4 w-4 mr-2" />
              )}
              {isPlaying ? "Pause" : "Play"}
            </Button>
            <audio 
              ref={audioRef}
              src={lecture.audioUrl}
              onEnded={() => setIsPlaying(false)}
            />
          </div>

          {isProfessor && (
            <div className="flex gap-2 pt-2 border-t">
              <Button
                size="sm"
                variant="default"
                onClick={() => onEdit?.(lecture)}
                data-testid={`button-edit-${lecture.id}`}
              >
                <Pencil className="h-3 w-3 mr-2" />
                Edit
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => onDelete?.(lecture.id)}
                data-testid={`button-delete-${lecture.id}`}
              >
                <Trash2 className="h-3 w-3 mr-2" />
                Delete
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
