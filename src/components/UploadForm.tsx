import { useState } from "react";
import axios from "axios";
import { DocumentType } from "../types";

interface Props {
    setDocument: (doc: DocumentType) => void;
}

const UploadForm = ({ setDocument }: Props) => {
    const [content, setContent] = useState("");

    const handleSubmit = async () => {
        const token = localStorage.getItem("token");

        const res = await axios.post(
            "http://localhost:5000/api/documents/create",
            { title: "My Doc", content },
            { headers: { Authorization: `Bearer ${token}` } }
        );

        setDocument(res.data);
    };

    return (
        <div className="space-y-2">
      <textarea
          className="w-full border p-2"
          rows={6}
          placeholder="Paste your document here..."
          onChange={e => setContent(e.target.value)}
      />
            <button onClick={handleSubmit} className="bg-purple-500 text-white p-2">
                Generate AI Content
            </button>
        </div>
    );
};

export default UploadForm;
