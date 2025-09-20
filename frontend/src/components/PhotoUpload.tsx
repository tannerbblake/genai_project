import React, { useCallback, useState, useRef } from "react";
import { Upload, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface PhotoUploadProps {
  id: string;
  label: string;
  onPhotoUpload: (photo: File | null) => void;
  photo: File | null;
}

export const PhotoUpload: React.FC<PhotoUploadProps> = ({
  id,
  label,
  onPhotoUpload,
  photo,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragOver(false);
      
      const files = Array.from(e.dataTransfer.files);
      const imageFile = files.find(file => file.type.startsWith('image/'));
      
      if (imageFile) {
        onPhotoUpload(imageFile);
      }
    },
    [onPhotoUpload]
  );

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file && file.type.startsWith('image/')) {
        onPhotoUpload(file);
      }
    },
    [onPhotoUpload]
  );

  const removePhoto = useCallback(() => {
    onPhotoUpload(null);
    // Clear the file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [onPhotoUpload]);

  return (
    <div className="space-y-3">
      <label htmlFor={id} className="text-lg font-semibold text-foreground block">
        {label}
      </label>
      
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={cn(
          "relative border-2 border-dashed rounded-lg transition-all duration-300 cursor-pointer group",
          "bg-upload-zone hover:bg-upload-zone-hover",
          "border-upload-zone-border",
          isDragOver && "border-primary bg-upload-zone-hover scale-[1.02]",
          photo && "border-success"
        )}
      >
        <input
          ref={fileInputRef}
          id={id}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        
        {photo ? (
          <div className="relative p-6">
            <img
              src={URL.createObjectURL(photo)}
              alt="Preview"
              className="w-full h-48 object-cover rounded-lg"
            />
            <div className="absolute top-2 right-2">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  removePhoto();
                }}
                className="bg-destructive text-destructive-foreground rounded-full p-2 hover:scale-110 transition-transform shadow-lg"
                title="Remove image"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-3 text-center">
              <p className="text-sm text-muted-foreground">{photo.name}</p>
              <p className="text-xs text-muted-foreground">
                {(photo.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>
        ) : (
          <div className="p-12 text-center">
            <Upload className="w-12 h-12 text-upload-zone-border mx-auto mb-4 group-hover:scale-110 transition-transform" />
            <p className="text-lg text-foreground mb-2">
              Drop your photo here or click to browse
            </p>
            <p className="text-sm text-muted-foreground">
              Supports JPG, PNG, WEBP files
            </p>
          </div>
        )}
      </div>
    </div>
  );
};