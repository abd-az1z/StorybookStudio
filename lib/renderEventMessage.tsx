import { Frame } from "@gptscript-ai/gptscript";

// Simple hash function for stable unique keys
function hashString(str = "") {
  let hash = 0, i, chr;
  for (i = 0; i < str.length; i++) {
    chr = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + chr;
    hash |= 0;
  }
  return Math.abs(hash);
}

const renderEventMessage = (event: Frame) => {
  switch (event.type) {
    case "runStart":
      return <div>Run Started at {event.start}</div>;

    case "callStart":
      return (
        <div>
          <p>Tool Starting: {event.tool?.description}</p>
        </div>
      );

    case "callChat":
      return (
        <div>
          Chat in progress with your input {">>"} {String(event.input)}
        </div>
      );

    case "callProgress":
      return null;

    case "callFinish":
      return (
        <div>
          call Finished:{" "}
          {event.output?.map((output, index) => (
            <div key={`callFinish-${index}-${hashString(output.content)}`}>{output.content}</div>
          ))}
        </div>
      );

    case "runFinish":
      return <div>Run Finished at: {event.end}</div>;

    case "callSubCalls":
      return (
        <div>
          Sub-calls in progress:
          {event.output?.map((output, index) => (
            <div key={`subcall-${index}-${hashString(output.content)}`}>
              <div>{output.content}</div>
              {output.subCalls &&
                Object.keys(output.subCalls).map((subCallKey) => (
                  <div key={`subcall-${index}-${subCallKey}`}>
                    <strong>Subcall {subCallKey}:</strong>
                    <div>Tool ID:{output.subCalls[subCallKey].toolID}</div>
                    <div>Input: {output.subCalls[subCallKey].input}</div>
                  </div>
                ))}
            </div>
          ))}
        </div>
      );

    case "callContinue":
      return (
        <div>
          Call continue:
          {event.output?.map((output, index) => (
            <div key={`callContinue-${index}-${hashString(output.content)}`}>
              <div>{output.content}</div>
              {output.subCalls &&
                Object.keys(output.subCalls).map((subCallKey) => (
                  <div key={`continue-${index}-${subCallKey}`}>
                    <strong>Subcall {subCallKey}:</strong>
                    <div>Tool ID:{output.subCalls[subCallKey].toolID}</div>
                    <div>Input: {output.subCalls[subCallKey].input}</div>
                  </div>
                ))}
            </div>
          ))}
        </div>
      );

    case "callConfirm":
      return (
        <div>
          Call confirm:
          {event.output?.map((output, index) => (
            <div key={`callConfirm-${index}-${hashString(output.content)}`}>
              <div>{output.content}</div>
              {output.subCalls &&
                Object.keys(output.subCalls).map((subCallKey) => (
                  <div key={`confirm-${index}-${subCallKey}`}>
                    <strong>Subcall {subCallKey}:</strong>
                    <div>Tool ID:{output.subCalls[subCallKey].toolID}</div>
                    <div>Input: {output.subCalls[subCallKey].input}</div>
                  </div>
                ))}
            </div>
          ))}
        </div>
      );

    default:
      return <pre> {JSON.stringify(event, null, 2)}</pre>;
  }
};

export default renderEventMessage;
