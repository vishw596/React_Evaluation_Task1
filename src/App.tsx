// React - Tag Input
// Tag Input Component
// Build a tag input where pressing Space adds the typed text as a tag. Each tag has an × button to remove it.
// Requirements

import { useEffect, useState } from "react";

// Space adds a tag, × removes it

// No duplicates — show an error message

// Max 10 tags — disable input when reached
// Contraints:
// The UI must be responsive across different screen sizes.
// Ensure the design looks clean, modern, and visually appealing (good spacing, clear tag styling).

export default function App() {
    const [input, setInput] = useState("");
    const [tags, setTags] = useState<{ id: string; tag: string }[]>([]);
    useEffect(() => {
        const tags = input
            .split(" ")
            .filter((val) => val.length > 0)
            .map((val) => ({ id: crypto.randomUUID(), tag: val }));
        
        setTags(tags);
    }, [input]);
    return (
        <>
            <input
                type="text"
                onChange={(e) => {
                    setInput(e.target.value);
                }}
                disabled={tags.length >= 10}
            />
            {tags.map(({ id, tag }) => (
                <div key={id} style={{display:"flex", alignItems:"center", gap:"2px"}}>
                    {tag}
                    <button
                        onClick={() => setTags(tags.filter(({ id: tid }) => id !== tid))}>
                        x
                    </button>
                </div>
            ))}
        </>
    );
}
