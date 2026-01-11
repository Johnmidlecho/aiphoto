import { NextRequest, NextResponse } from "next/server";
import translate from "translate";

// 한글 포함 여부 확인
function containsKorean(text: string): boolean {
  return /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(text);
}

export async function POST(request: NextRequest) {
  try {
    const { prompt, width = 1024, height = 1024 } = await request.json();

    if (!prompt) {
      return NextResponse.json(
        { error: "프롬프트를 입력해주세요." },
        { status: 400 }
      );
    }

    // 한국어 프롬프트를 영어로 번역
    let finalPrompt = prompt;
    if (containsKorean(prompt)) {
      try {
        translate.engine = "google";
        finalPrompt = await translate(prompt, { from: "ko", to: "en" });
        console.log(`번역: "${prompt}" -> "${finalPrompt}"`);
      } catch (translateError) {
        console.error("번역 오류:", translateError);
        // 번역 실패 시 원본 사용
      }
    }

    const apiKey = process.env.STABILITY_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "API 키가 설정되지 않았습니다." },
        { status: 500 }
      );
    }

    const response = await fetch(
      "https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          text_prompts: [
            {
              text: finalPrompt,
              weight: 1,
            },
          ],
          cfg_scale: 7,
          width: width,
          height: height,
          steps: 30,
          samples: 1,
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      return NextResponse.json(
        { error: errorData.message || "이미지 생성에 실패했습니다." },
        { status: response.status }
      );
    }

    const data = await response.json();

    if (data.artifacts && data.artifacts.length > 0) {
      const imageBase64 = data.artifacts[0].base64;
      return NextResponse.json({
        image: `data:image/png;base64,${imageBase64}`,
      });
    }

    return NextResponse.json(
      { error: "이미지 생성 결과가 없습니다." },
      { status: 500 }
    );
  } catch (error) {
    console.error("Image generation error:", error);
    return NextResponse.json(
      { error: "서버 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
