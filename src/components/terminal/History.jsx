import { memo } from "react";

// History
function History({ history }) {
  return (
    <>
      {history.map((item, index) => {
        switch (item.type) {
          case "banner":
            return (
              <div key={index} className="mb-4">
                {item.output.map((line, i) => (
                  <div key={i} className="text-zinc-400">
                    {line}
                  </div>
                ))}
              </div>
            );

          case "command":
            return (
              <div key={index} className="flex">
                <span className="text-green-500">{item.prompt}</span>

                <span className="ml-2 text-white whitespace-pre">
                  {item.command}
                </span>
              </div>
            );

          case "output":
            return (
              <div key={index} className="mb-2">
                {item.output.map((line, i) => (
                  <div key={i} className="text-zinc-300 whitespace-pre">
                    {line}
                  </div>
                ))}
              </div>
            );

          default:
            return null;
        }
      })}
    </>
  );
}

export default memo(History);
