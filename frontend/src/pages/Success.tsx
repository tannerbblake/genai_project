import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowLeft, Download } from "lucide-react";
import successImage from "@/assets/success-road.jpg";

const Success = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { photoUrl } = location.state || {}; // get photo URL from state

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Message */}
          <h1 className="text-5xl font-bold text-foreground mb-8 mt-4">
            Photo Uploaded Successfully!
          </h1>
          
          {/* Success Image */}
          <div className="mb-8">
            <img 
              src={photoUrl || successImage} // display uploaded photo if available
              alt="Processed Photo" 
              className="w-full max-w-md mx-auto rounded-lg shadow-lg mb-6"
            />
            <div className="w-32 h-1 bg-gradient-to-r from-success to-green-500 rounded-full mx-auto"></div>
          </div>
          
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Your photo has been processed and generated.
          </p>

          {/* Success Details */}
          <div className="bg-card border border-border rounded-xl p-8 mb-8">
            <div className="grid gap-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Upload Status:</span>
                <span className="text-success font-semibold">Complete</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Photos Processed:</span>
                <span className="text-foreground font-semibold">2 of 2</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Image Displayed:</span>
                <span className="text-foreground font-semibold">1 Photo</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex mb-8 flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => navigate("/")}
              variant="outline"
              size="lg"
              className="px-8 py-3 border-border text-foreground hover:bg-accent"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Upload More Photos
            </Button>
            
            {photoUrl && (
              <Button
                size="lg"
                className="px-8 py-3 bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 text-primary-foreground shadow-lg shadow-primary/25"
                onClick={() => window.open(photoUrl, "_blank")} // download or view the result
              >
                <Download className="w-5 h-5 mr-2" />
                Download Result
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Success;
