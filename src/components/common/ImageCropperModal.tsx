import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Crop, Upload, X, Check, Image as ImageIcon } from 'lucide-react';
import { Candidate } from '../../types';

interface ImageCropperModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPublishPost: (newCandidate: Candidate) => void;
}

export const ImageCropperModal: React.FC<ImageCropperModalProps> = ({
  isOpen,
  onClose,
  onPublishPost
}) => {
  const [cropSourceImage, setCropSourceImage] = useState<string | null>(null);
  const [cropPostText, setCropPostText] = useState('');
  const [cropZoom, setCropZoom] = useState(1);
  const [cropOffsetPercentX, setCropOffsetPercentX] = useState(50);
  const [cropOffsetPercentY, setCropOffsetPercentY] = useState(50);
  const [cropPreviewUrl, setCropPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!cropSourceImage) {
      setCropPreviewUrl(null);
      return;
    }
    const img = new Image();
    img.src = cropSourceImage;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 500;
      canvas.height = 400;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(0, 0, 500, 400);

        const imageWidth = img.naturalWidth;
        const imageHeight = img.naturalHeight;

        const srcAspect = imageWidth / imageHeight;
        const dstAspect = 500 / 400;

        let baseWidth = imageWidth;
        let baseHeight = imageHeight;

        if (srcAspect > dstAspect) {
          baseWidth = imageHeight * dstAspect;
        } else {
          baseHeight = imageWidth / dstAspect;
        }

        const sWidth = baseWidth / cropZoom;
        const sHeight = baseHeight / cropZoom;

        const maxOffsetX = imageWidth - sWidth;
        const maxOffsetY = imageHeight - sHeight;

        const sX = Math.max(0, Math.min(maxOffsetX, (cropOffsetPercentX / 100) * maxOffsetX));
        const sY = Math.max(0, Math.min(maxOffsetY, (cropOffsetPercentY / 100) * maxOffsetY));

        ctx.drawImage(img, sX, sY, sWidth, sHeight, 0, 0, 500, 400);
        setCropPreviewUrl(canvas.toDataURL('image/jpeg', 0.85));
      }
    };
  }, [cropSourceImage, cropZoom, cropOffsetPercentX, cropOffsetPercentY]);

  if (!isOpen) return null;

  const handlePublish = () => {
    if (!cropPreviewUrl) return;
    const newCand: Candidate = {
      id: `CAND${Math.floor(1000 + Math.random() * 9000)}`,
      visaStatus: 'Green Card',
      jobTitle: cropPostText.substring(0, 45) + (cropPostText.length > 45 ? '...' : '') || 'Network Update Status',
      location: 'Reston, VA (Community Feed)',
      experienceYears: 8,
      education: 'Verified Publisher',
      skills: ['Image Post', 'Community Feed'],
      postedBy: 'Surendra Kumar',
      postedByInitials: 'SK',
      company: 'Kyconnect Corp',
      companyInitials: 'KC',
      timestamp: 'Just now',
      isSaved: false,
      isImagePost: true,
      postImage: cropPreviewUrl,
      notes: cropPostText || 'Enclosed is our team community profile update.'
    };
    onPublishPost(newCand);
    onClose();
    setCropSourceImage(null);
    setCropPostText('');
  };

  return createPortal(
    <div className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm z-[99999] flex items-center justify-center p-4 text-left">
      <div className="bg-white dark:bg-[#0E171B] w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border border-gray-100 dark:border-slate-800 transition flex flex-col md:flex-row max-h-[90vh]" id="image-cropping-modal-root">
        {/* Left Column: Source Upload & Adjust Controls */}
        <div className="flex-1 p-6 border-r border-gray-100 dark:border-slate-800/60 overflow-y-auto max-h-[50vh] md:max-h-none flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-gray-900 dark:text-white font-sans mb-1 flex items-center gap-2">
              <Crop className="h-5 w-5 text-emerald-500" />
              <span>Choose & Crop Photo</span>
            </h3>
            <p className="text-[11px] text-gray-500 dark:text-gray-400 mb-4 font-sans leading-normal">
              Select any JPG/PNG file and use adjustment sliders to crop in real time.
            </p>

            <input 
              type="file" 
              id="image-cropper-file-selector" 
              accept="image/*" 
              className="hidden" 
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = (ev) => {
                    if (ev.target?.result) {
                      setCropSourceImage(ev.target.result as string);
                      setCropZoom(1);
                      setCropOffsetPercentX(50);
                      setCropOffsetPercentY(50);
                    }
                  };
                  reader.readAsDataURL(file);
                }
              }} 
            />

            {cropSourceImage ? (
              <div className="flex flex-col gap-4 animate-fade-in">
                <div className="relative rounded-2xl overflow-hidden bg-slate-950 flex items-center justify-center border border-slate-800">
                  <img src={cropSourceImage} alt="Crop source" className="max-h-48 object-contain opacity-55" referrerPolicy="no-referrer" />
                  <div className="absolute border-2 border-dashed border-emerald-450 rounded-lg pointer-events-none w-[80%] h-[80%] shadow-[0_0_0_9999px_rgba(15,23,42,0.65)]" />
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between items-center text-[10px] font-bold text-gray-450 uppercase tracking-wider mb-1">
                      <span>Zoom Magnifier ({cropZoom.toFixed(1)}x)</span>
                      <span className="text-blue-500">1x - 3x</span>
                    </div>
                    <input 
                      type="range" 
                      min="1" 
                      max="3" 
                      step="0.05" 
                      value={cropZoom} 
                      onChange={(e) => setCropZoom(parseFloat(e.target.value))} 
                      className="w-full accent-blue-600 cursor-pointer h-1.5 bg-gray-100 dark:bg-slate-800 rounded-lg appearance-none" 
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3.5">
                    <div>
                      <span className="block text-[10px] font-bold text-gray-450 uppercase tracking-wider mb-1">X Offset</span>
                      <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        value={cropOffsetPercentX} 
                        onChange={(e) => setCropOffsetPercentX(parseInt(e.target.value))} 
                        className="w-full accent-blue-600 cursor-pointer h-1.5 bg-gray-100 dark:bg-slate-800 rounded-lg appearance-none" 
                      />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-gray-450 uppercase tracking-wider mb-1">Y Offset</span>
                      <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        value={cropOffsetPercentY} 
                        onChange={(e) => setCropOffsetPercentY(parseInt(e.target.value))} 
                        className="w-full accent-blue-600 cursor-pointer h-1.5 bg-gray-100 dark:bg-slate-800 rounded-lg appearance-none" 
                      />
                    </div>
                  </div>
                </div>

                <button 
                  type="button" 
                  onClick={() => { setCropSourceImage(null); setCropPreviewUrl(null); }} 
                  className="text-[10px] font-extrabold text-rose-600 hover:text-rose-700 uppercase tracking-widest text-center mt-1 block hover:underline"
                >
                  Clear & Choose another file
                </button>
              </div>
            ) : (
              <label 
                htmlFor="image-cropper-file-selector" 
                className="border-2 border-dashed border-gray-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-slate-700 bg-gray-50/50 dark:bg-slate-900/60 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer transition select-none h-48 group text-center animate-fade-in"
              >
                <div className="h-12 w-12 rounded-full bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3 group-hover:scale-105 transition">
                  <Upload className="h-6 w-6" />
                </div>
                <span className="text-xs font-bold text-gray-800 dark:text-slate-200">Upload candidate or concept poster</span>
                <span className="text-[10px] text-gray-400 dark:text-slate-500 mt-1">Supports JPG, PNG up to 5MB</span>
              </label>
            )}
          </div>

          <div className="hidden md:block pt-4 border-t border-gray-150 dark:border-slate-800/60 mt-4 text-[10px] text-gray-400 leading-normal">
            🤖 Live Canvas processing computes aspect ratios locally to ensure pixel clarity.
          </div>
        </div>

        {/* Right Column: Preview & Text Input */}
        <div className="flex-1 p-6 flex flex-col justify-between max-h-[40vh] md:max-h-none overflow-y-auto">
          <div className="space-y-4">
            <h3 className="text-base font-bold text-gray-900 dark:text-white font-sans">Publish Post Details</h3>
            
            {cropPreviewUrl ? (
              <div className="animate-fade-in">
                <span className="block text-[10px] font-bold text-gray-450 uppercase tracking-wider mb-1.5">Cropped Preview Outcome</span>
                <div className="rounded-xl overflow-hidden border border-emerald-100 dark:border-slate-800 bg-slate-900 aspect-[5/4] w-full flex items-center justify-center">
                  <img src={cropPreviewUrl} alt="Crop preview result" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
            ) : (
              <div className="rounded-xl bg-gray-50/50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800/85 aspect-[5/4] flex flex-col items-center justify-center text-center p-4">
                <ImageIcon className="h-8 w-8 text-gray-300 dark:text-slate-700 animate-pulse mb-2" />
                <span className="text-[10px] font-semibold text-gray-400 leading-normal">
                  Upload an image first to preview the exact cropped community result here.
                </span>
              </div>
            )}

            <div>
              <label className="block text-[10px] font-bold text-gray-450 dark:text-gray-400 uppercase tracking-wider mb-1">
                Describe your image post
              </label>
              <textarea 
                placeholder="Write a community update message or share details about this photo..." 
                value={cropPostText} 
                onChange={(e) => setCropPostText(e.target.value)} 
                required 
                className="w-full text-xs rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/40 p-3 h-20 outline-none resize-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-500 text-gray-800 dark:text-white transition placeholder-gray-400 dark:placeholder-gray-500 leading-normal"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-6 border-t border-gray-150 dark:border-slate-800/60 mt-5">
            <button 
              type="button" 
              onClick={() => { onClose(); setCropSourceImage(null); setCropPostText(''); }} 
              className="flex-1 bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-gray-800 dark:text-slate-300 font-bold text-xs py-2.5 rounded-xl transition cursor-pointer select-none text-center"
            >
              Cancel
            </button>
            <button 
              type="button" 
              disabled={!cropPreviewUrl} 
              onClick={handlePublish} 
              className="flex-1 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 dark:disabled:bg-slate-800 disabled:text-gray-400 text-white font-bold text-xs py-2.5 rounded-xl transition cursor-pointer select-none text-center flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/10"
            >
              <Check className="h-3.5 w-3.5" />
              <span>Publish Update</span>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ImageCropperModal;
