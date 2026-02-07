import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

export default function FileUpload({ file, setFile }) {
  const onDrop = useCallback((accepted) => {
    if (accepted.length) setFile(accepted[0]);
  }, [setFile]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    maxFiles: 1,
  });

  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-3">Upload Resume (PDF or DOCX)</label>
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-all ${
          isDragActive ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-gray-400 bg-gray-50'
        }`}
      >
        <input {...getInputProps()} />
        {file ? (
          <div>
            <p className="text-lg font-semibold text-gray-900">{file.name}</p>
            <p className="text-sm text-gray-500 mt-2">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
          </div>
        ) : (
          <div>
            <p className="text-5xl mb-4">📄</p>
            <p className="text-lg font-semibold text-gray-900">
              {isDragActive ? 'Drop here' : 'Drag and drop or click to browse'}
            </p>
            <p className="text-sm text-gray-500 mt-2">PDF or DOCX only</p>
          </div>
        )}
      </div>
    </div>
  );
}
