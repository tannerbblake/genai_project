import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PhotoUpload } from "@/components/PhotoUpload";
import { Button } from "@/components/ui/button";
import { ArrowRight, Camera } from "lucide-react";

const Upload = () => {
  const [photo1, setPhoto1] = useState<File | null>(null);
  const [photo2, setPhoto2] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!photo1 || !photo2) return;

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("photo1", photo1);
      formData.append("photo2", photo2);

      const response = await fetch("http://localhost:5050/api/upload", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      navigate("/success", { state: { photoUrl: `http://localhost:5050${result.photo_url}` } });
    } catch (error) {
      console.error(error);
      alert("There was an error uploading your photos.");
    } finally {
      setIsSubmitting(false);
    }
  };


  const canSubmit = photo1 && photo2 && !isSubmitting;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-blue-600 text-primary-foreground">
        <div className="container mx-auto px-6 py-16">
          <div className="text-center max-w-3xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="bg-white/20 rounded-full p-4">
                <Camera className="w-12 h-12" />
              </div>
            </div>
            <h1 className="text-5xl font-bold mb-6">
              Upload Your Photos
            </h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Upload a photo of yourself and a piece of Cornell Merch to see how it'll look on you!
            </p>
          </div>
        </div>
      </div>

      {/* Upload Section */}
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <PhotoUpload
              id="photo1"
              label="Photo of YOU"
              photo={photo1}
              onPhotoUpload={setPhoto1}
            />
            <PhotoUpload
              id="photo2"
              label="Photo of MERCH"
              photo={photo2}
              onPhotoUpload={setPhoto2}
            />
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <Button
              onClick={handleSubmit}
              disabled={!canSubmit}
              size="lg"
              className={`
                px-12 py-6 text-lg font-semibold rounded-xl transition-all duration-300
                ${canSubmit 
                  ? 'bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:scale-105' 
                  : 'bg-muted text-muted-foreground cursor-not-allowed'
                }
              `}
            >
              {isSubmitting ? (
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Processing Photos...
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  Submit Photos
                  <ArrowRight className="w-5 h-5" />
                </div>
              )}
            </Button>
            
            {!canSubmit && !isSubmitting && (
              <p className="text-muted-foreground mt-4">
                Please upload both photos to continue
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Upload;