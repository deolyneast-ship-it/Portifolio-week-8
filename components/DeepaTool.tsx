
import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";

const DeepaTool: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    productName: '',
    shortDescription: '',
    keyFeatures: '',
    targetAudience: '',
    platform: 'Facebook/Instagram',
    tone: 'Professional',
    visualStyle: 'Realistic photo'
  });

  const [results, setResults] = useState<{
    text: string;
    images: string[];
    duration?: number;
  } | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const generateMarketingAssets = async () => {
    if (!formData.productName || !formData.shortDescription) {
      alert("Product name and short description are required.");
      return;
    }

    setLoading(true);
    const startTime = Date.now();
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    try {
      // 1. Generate Text Copy & Image Prompts
      const textPrompt = `
        You are a professional marketing copywriter. 
        Generate the following for:
        Product: ${formData.productName}
        Description: ${formData.shortDescription}
        Features: ${formData.keyFeatures}
        Audience: ${formData.targetAudience}
        Platform: ${formData.platform}
        Tone: ${formData.tone}
        Style: ${formData.visualStyle}

        Return a JSON object with:
        - adCopy: A string containing primary text, headline, and CTA.
        - imagePrompts: An array of 3 highly detailed image generation prompts based on the visual style ${formData.visualStyle}. 
        Prompts should be descriptive and exclude logos or text.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: textPrompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              adCopy: { type: Type.STRING },
              imagePrompts: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ["adCopy", "imagePrompts"]
          }
        }
      });

      const parsedData = JSON.parse(response.text || "{}");
      const adCopy = parsedData.adCopy;
      const imagePrompts = parsedData.imagePrompts;

      // 2. Generate Images
      const generatedImages: string[] = [];
      if (imagePrompts && Array.isArray(imagePrompts)) {
        for (const prompt of imagePrompts.slice(0, 2)) { // Limiting to 2 for performance/latency
          const imgResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: { parts: [{ text: prompt }] },
            config: {
              imageConfig: { aspectRatio: "1:1" }
            }
          });

          for (const part of imgResponse.candidates[0].content.parts) {
            if (part.inlineData) {
              generatedImages.push(`data:image/png;base64,${part.inlineData.data}`);
            }
          }
        }
      }

      setResults({
        text: adCopy,
        images: generatedImages,
        duration: Date.now() - startTime
      });

    } catch (error) {
      console.error("Generation failed", error);
      alert("Something went wrong with the AI generation. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (results?.text) {
      navigator.clipboard.writeText(results.text);
      alert("Text copied to clipboard!");
    }
  };

  return (
    <section id="deepa-tool" className="scroll-mt-32">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-3xl md:text-5xl font-bold">DEEPA Assistant</h2>
        <div className="h-px bg-[#B19CD9]/30 flex-grow ml-8 hidden md:block"></div>
        <div className="ml-8 px-4 py-1 border border-[#B19CD9]/30 rounded-full text-[10px] uppercase tracking-widest text-[#B19CD9]">
          Live AI Engine
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 glass p-8 md:p-12 rounded-[2.5rem]">
        {/* Left Panel: Inputs */}
        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#B19CD9]"></div>
              Product Configuration
            </h3>
            <p className="text-gray-500 text-sm">Provide details to generate high-converting assets.</p>
          </div>

          <div className="grid gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#B19CD9]">Product Name*</label>
              <input 
                name="productName"
                value={formData.productName}
                onChange={handleInputChange}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[#B19CD9] outline-none transition-all"
                placeholder="e.g. Lunar Cloud Running Shoes"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#B19CD9]">Short Description*</label>
              <textarea 
                name="shortDescription"
                value={formData.shortDescription}
                onChange={handleInputChange}
                rows={2}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[#B19CD9] outline-none transition-all resize-none"
                placeholder="What makes this product special?"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#B19CD9]">Platform</label>
                <select 
                  name="platform"
                  value={formData.platform}
                  onChange={handleInputChange}
                  className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 focus:border-[#B19CD9] outline-none transition-all"
                >
                  <option>Facebook/Instagram</option>
                  <option>TikTok/Reels</option>
                  <option>Amazon Marketplace</option>
                  <option>LinkedIn Professional</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#B19CD9]">Tone</label>
                <select 
                  name="tone"
                  value={formData.tone}
                  onChange={handleInputChange}
                  className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 focus:border-[#B19CD9] outline-none transition-all"
                >
                  <option>Professional</option>
                  <option>Playful</option>
                  <option>Luxury</option>
                  <option>Urgent/Bold</option>
                </select>
              </div>
            </div>

            <button 
              onClick={generateMarketingAssets}
              disabled={loading}
              className={`w-full py-4 rounded-xl font-bold uppercase tracking-widest transition-all duration-300 lilac-glow ${loading ? 'bg-white/10 text-gray-500 cursor-not-allowed' : 'bg-[#B19CD9] text-black hover:scale-[1.02]'}`}
            >
              {loading ? 'Processing with Gemini...' : 'Generate Marketing Suite'}
            </button>
          </div>
        </div>

        {/* Right Panel: Output */}
        <div className="min-h-[400px] flex flex-col bg-black/40 border border-white/5 rounded-[2rem] p-8 relative overflow-hidden">
          {!results && !loading && (
            <div className="flex-grow flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-[#B19CD9]/5 border border-[#B19CD9]/20 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-[#B19CD9]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <p className="text-gray-500 max-w-[200px]">Fill the form on the left to see magic happen.</p>
            </div>
          )}

          {loading && (
            <div className="flex-grow flex flex-col items-center justify-center">
              <div className="w-12 h-12 border-4 border-[#B19CD9]/30 border-t-[#B19CD9] rounded-full animate-spin mb-4"></div>
              <p className="text-[#B19CD9] font-bold animate-pulse uppercase tracking-widest text-xs">Orchestrating Assets...</p>
            </div>
          )}

          {results && !loading && (
            <div className="space-y-8 animate-in fade-in duration-700">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-[#B19CD9] uppercase tracking-widest">Generation Complete ({results.duration}ms)</span>
                <button 
                  onClick={copyToClipboard}
                  className="text-xs text-gray-400 hover:text-white transition-colors underline"
                >
                  Copy All Text
                </button>
              </div>

              <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">
                  {results.text}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {results.images.map((src, i) => (
                  <div key={i} className="aspect-square rounded-2xl overflow-hidden border border-[#B19CD9]/20 group relative">
                    <img src={src} alt="Generated asset" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-[#B19CD9]/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Decorative Corner Glow */}
          <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-[#B19CD9]/5 blur-3xl pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
};

export default DeepaTool;
