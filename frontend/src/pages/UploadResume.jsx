import { useState } from "react";
import { uploadResume } from "../services/resumeService";

export default function UploadResume() {

  const [file, setFile] = useState(null);

  const submit = async () => {

    if (!file) {
      alert("Choose a PDF first");
      return;
    }

    try {

      const result = await uploadResume(file);

      alert(result.message);

    } catch {

      alert("Upload Failed");

    }

  };

  return (

    <div className="min-h-screen flex justify-center items-center">

      <div className="bg-white p-8 shadow rounded-xl">

        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button
          onClick={submit}
          className="bg-blue-600 text-white px-5 py-2 rounded mt-5"
        >
          Upload Resume
        </button>

      </div>

    </div>

  );

}