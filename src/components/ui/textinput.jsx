import { Textarea } from "./textarea";
import { useState } from "react";

export default function TextInput({maxLength:limit, value, setValue }) {
  const initialValue = value ? value : '';
  const [characterCount, setCharacterCount] = useState(initialValue.length);

  const handleChange = (e) => {
    const newValue = e.target.value;
    if (newValue.length <= limit) {
      setValue(newValue);
      setCharacterCount(newValue.length);
    } 
  };
  return (
    (<div className="*:not-first:mt-2">
      <Textarea
        id="text_input"
        value={value}
        maxLength={limit}
        onChange={handleChange}
        aria-describedby={`text-input-description`} 
        className=""
        style={{ resize: 'none' }}
      />
      <p
        id={`description`}
        className="text-muted-foreground mt-2 text-right text-xs"
        role="status"
        aria-live="polite"
      >
        <span className="tabular-nums">{limit - characterCount}</span>{" "}
        characters left
      </p>
    </div>)
  );
}
