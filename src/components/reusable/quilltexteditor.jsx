import { useState, useEffect } from "react";
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

const QUILL_MODULES = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ['bold', 'italic', 'underline', 'strike', 'blockquote'],
    [{ list: 'ordered' }, { list: 'bullet' }],
    ['link', 'image', 'code-block'],
    [{ color: [] }, { background: [] }],
    ['clean'],
  ],
};

const QUILL_FORMATS = [
  'header',
  'bold',
  'italic',
  'underline',
  'strike',
  'blockquote',
  'list',
  'link',
  'image',
  'code-block',
  'color',
  'background',
];

export default function QuillTextEditor({value, onChange, placeholder}){
    const [editorContent, setEditorContent] = useState(value);
    useEffect(() => {
        setEditorContent(value); // update editor if prop changes (for editing existing content)
      }, [value]);

    
    
      const handleChange = (content) => {
        setEditorContent(content);
        onChange(content);
      };
    return(
        <>
            <div 
                className="rounded border border-gray-300"
                onClick={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
                onKeyDown={(e) => e.stopPropagation()}
            >
                <ReactQuill
                    theme="snow"
                    value={editorContent}
                    onChange={handleChange}
                    modules={QUILL_MODULES}
                    formats={QUILL_FORMATS}
                    placeholder="Write your content here..."
                    //className="bg-white rounded-xl overflow-hidden min-h-[250px]"
            />
            </div>
            <style jsx global>{`
                .quill-dialog-wrapper .ql-toolbar.ql-snow {
                border-top-left-radius: 0.75rem;
                border-top-right-radius: 0.75rem;
                border-color: #e5e7eb;
                background-color: #f9fafb;
                }
                .quill-dialog-wrapper .ql-container.ql-snow {
                border-bottom-left-radius: 0.75rem;
                border-bottom-right-radius: 0.75rem;
                border-color: #e5e7eb;
                min-h: 220px;
                font-family: inherit;
                font-size: 0.95rem;
                }
                .quill-dialog-wrapper .ql-editor {
                min-height: 220px;
                }
            `}</style>
        </>
    )
}