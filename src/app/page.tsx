"use client";

import { useState } from "react";
import ImageGenerator from "@/components/ImageGenerator";
import ImageDisplay from "@/components/ImageDisplay";

export default function Home() {
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AI 이미지 생성기
          </h1>
          <p className="text-lg text-gray-600">
            원하는 이미지를 텍스트로 설명하면 AI가 생성해드립니다
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                프롬프트 입력
              </h2>
              <ImageGenerator
                onImageGenerated={setGeneratedImage}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
              />
            </div>

            <div className="flex-1">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                생성된 이미지
              </h2>
              <ImageDisplay imageUrl={generatedImage} isLoading={isLoading} />
            </div>
          </div>
        </div>

        <footer className="mt-8 text-center text-gray-500 text-sm">
          Powered by Stability AI
        </footer>
      </div>
    </main>
  );
}
