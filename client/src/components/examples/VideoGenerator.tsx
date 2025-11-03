import VideoGenerator from "../VideoGenerator";

export default function VideoGeneratorExample() {
  return (
    <VideoGenerator
      onGenerate={(topic, script) =>
        console.log("Generate video:", { topic, script })
      }
      isGenerating={false}
    />
  );
}
