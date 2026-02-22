// TypeScript bindings for emscripten-generated code.  Automatically generated at compile time.
interface WasmModule {
  _main(_0: number, _1: number): number;
  callMain(args: string[]): number;
  FS: {
    readFile: ((
      path: string,
      opts: {
        encoding: "utf8";
        flags?: string;
      }
    ) => string) &
      ((
        path: string,
        opts?: {
          encoding?: "binary";
          flags?: string;
        }
      ) => Uint8Array);
    writeFile: (
      path: string,
      data: string | ArrayBufferView,
      opts?: { flags?: string }
    ) => void;
  };
}

export type MainModule = WasmModule;
export default function MainModuleFactory(options?: {
  locateFile?: (fileName: string) => string;
}): Promise<MainModule>;
