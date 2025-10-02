import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Lecture } from "@shared/schema";

interface LectureModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: { title: string; description: string; audioUrl: string; imageUrl: string }) => void;
  lecture?: Lecture | null;
}

export default function LectureModal({ open, onClose, onSubmit, lecture }: LectureModalProps) {
  const [title, setTitle] = useState(lecture?.title || "");
  const [description, setDescription] = useState(lecture?.description || "");
  const [audioUrl, setAudioUrl] = useState(lecture?.audioUrl || "");
  const [imageUrl, setImageUrl] = useState(lecture?.imageUrl || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ title, description, audioUrl, imageUrl });
    handleClose();
  };

  const handleClose = () => {
    setTitle("");
    setDescription("");
    setAudioUrl("");
    setImageUrl("");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{lecture ? "Edit Lecture" : "Add New Lecture"}</DialogTitle>
          <DialogDescription>
            {lecture ? "Update the lecture details below" : "Fill in the details to create a new lecture"}
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              data-testid="input-lecture-title"
              placeholder="Lecture title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              data-testid="input-lecture-description"
              placeholder="Brief description of the lecture"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="audioUrl">Audio File URL</Label>
            <Input
              id="audioUrl"
              data-testid="input-lecture-audio"
              type="url"
              placeholder="https://example.com/audio.mp3"
              value={audioUrl}
              onChange={(e) => setAudioUrl(e.target.value)}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="imageUrl">Image URL</Label>
            <Input
              id="imageUrl"
              data-testid="input-lecture-image"
              type="url"
              placeholder="https://example.com/image.jpg"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              required
            />
          </div>
          
          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={handleClose} data-testid="button-cancel">
              Cancel
            </Button>
            <Button type="submit" data-testid="button-save-lecture">
              {lecture ? "Update" : "Create"} Lecture
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
