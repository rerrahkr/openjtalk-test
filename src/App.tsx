import { useEffect, useState } from "react";
import createModule, { type MainModule } from "./open-jtalk";

let wasmModule: MainModule | undefined;

function App() {
  const [inputText, setInputText] = useState("こんにちは");

  useEffect(() => {
    createModule({
      locateFile: (path) => `/${path}`,
    })
      .then((module) => {
        wasmModule = module;
        console.log("wasm loaded");
      })
      .catch((error) => {
        console.error(`wasm error: ${error}`);
      });
  }, []);

  function handleClick() {
    if (!wasmModule) {
      return;
    }

    const inputFilePath = "/input.txt";
    const text = inputText.replaceAll("\n", " ");

    wasmModule.FS.writeFile(inputFilePath, text);

    const outputFilePath = "/output.wav";

    const args = [
      "-m",
      "/etc/mei/mei_normal.htsvoice",
      "-x",
      "/etc/open_jtalk_dic_utf_8-1.11",
      "-r",
      "1.0",
      "-ow",
      outputFilePath,
      inputFilePath,
    ];

    wasmModule.callMain(args);

    const outputWav = wasmModule.FS.readFile(outputFilePath);

    const blob = new Blob([new Uint8Array(outputWav)], { type: "audio/wav" });
    const wavUrl = URL.createObjectURL(blob);
    const audio = new Audio(wavUrl);
    audio.play();
  }

  return (
    <>
      <h1>Open JTalk on Web</h1>
      <div>
        <h2>Input Text</h2>
        <textarea
          style={{
            width: "30rem",
            height: "5rem",
          }}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
      </div>
      <button type="button" onClick={handleClick}>
        Synthesize
      </button>
    </>
  );
}

export default App;
