import React, { useState, useRef } from "react";

const Manage = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);
  const dropAreaRef = useRef(null);

  const resetState = () => {
    setSelectedFile(null);
    setMessage("");
    setError("");
    setUploadProgress(0);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleFileSelect = (file) => {
    // Accept both PDF and Word files
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    
    if (!file || !validTypes.includes(file.type)) {
      setError("Please select a valid PDF or Word (.docx) file.");
      return;
    }
    
    setError("");
    setSelectedFile(file);
    setMessage("");
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) handleFileSelect(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropAreaRef.current?.classList.add("border-[#3eb489]", "bg-[#3eb489]/5");
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropAreaRef.current?.classList.remove("border-[#3eb489]", "bg-[#3eb489]/5");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropAreaRef.current?.classList.remove("border-[#3eb489]", "bg-[#3eb489]/5");
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileSelect(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    setError("");
    setMessage("");
    setUploadProgress(0);

    const formData = new FormData();
    formData.append("document", selectedFile); // Changed from "pdf" to "document"

    try {
      const interval = setInterval(() => {
        setUploadProgress((prev) => Math.min(prev + 12, 95));
      }, 350);

      // Updated endpoint URL
      const response = await fetch("http://localhost:3000/upload-document", {
        method: "POST",
        body: formData,
      });

      clearInterval(interval);
      setUploadProgress(100);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `Upload failed (${response.status})`);
      }

      const result = await response.json();
      
      let successMessage = result.message || "Document uploaded and processed successfully!";
      
      // Add file type info
      if (result.file_type) {
        successMessage += ` (${result.file_type.toUpperCase()} file)`;
      }
      
      // Add analysis info
      if (result.is_about_cpsu === false) {
        successMessage += " Note: Document may not be about CPSU.";
      } else if (result.is_about_cpsu === true) {
        successMessage += " CPSU content detected.";
      }
      
      setMessage(successMessage);
      
      // Log analysis for debugging
      console.log("Upload analysis:", result.analysis);
      
    } catch (err) {
      console.error("Upload error:", err);
      setError(err.message || "Failed to process document. Please try again.");
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  // Get file type display
  const getFileType = (file) => {
    if (file.type === 'application/pdf') return 'PDF';
    if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') return 'Word';
    return 'Document';
  };

  return (
    <div className="space-y-6">
      {/* Messages */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center gap-3">
          <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          {error}
        </div>
      )}

      {message && (
        <div className="p-4 bg-green-50 border border-green-200 text-green-700 rounded-xl flex items-center gap-3">
          <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upload Section */}
        <div className="bg-white rounded-2xl shadow border p-6 md:p-8">
          <h2 className="text-2xl font-bold text-[#3eb489] mb-6">Upload Document</h2>

          <div className="space-y-6">
            {/* Drag & Drop Area */}
            <div
              ref={dropAreaRef}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className="border-2 border-dashed border-gray-300 rounded-xl p-10 text-center transition-all hover:border-[#3eb489] hover:bg-[#f0fdfa]"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={handleFileChange}
                className="hidden"
                id="document-upload"
              />
              <label htmlFor="document-upload" className="cursor-pointer block">
                <div className="mx-auto w-14 h-14 bg-[#3eb489]/10 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-7 h-7 text-[#3eb489]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                <p className="text-lg font-medium text-gray-700">Drag & drop file here</p>
                <p className="text-sm text-gray-500 mt-1">PDF or Word (.docx) files</p>
                <p className="text-xs text-gray-400 mt-3">Max 50MB • Word files recommended</p>
              </label>
            </div>

            {/* Selected File */}
            {selectedFile && (
              <div className="flex items-center justify-between bg-gray-50 p-4 rounded-xl border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#3eb489]/10 rounded-lg flex items-center justify-center">
                    {selectedFile.type === 'application/pdf' ? (
                      <svg className="w-6 h-6 text-[#3eb489]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z" />
                      </svg>
                    ) : (
                      <svg className="w-6 h-6 text-[#3eb489]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 2a2 2 0 00-2 2v8a2 2 0 002 2h6a2 2 0 002-2V6.414A2 2 0 0016.414 5L14 2.586A2 2 0 0012.586 2H9z" />
                      </svg>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-gray-800 truncate max-w-[240px] md:max-w-[320px]">
                      {selectedFile.name}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <span className="bg-gray-200 px-2 py-1 rounded text-xs">
                        {getFileType(selectedFile)}
                      </span>
                      <span>{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={resetState}
                  className="text-gray-500 hover:text-red-600 p-2 rounded-full hover:bg-red-50 transition"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            )}

            {/* Upload Button */}
            <button
              onClick={handleUpload}
              disabled={isUploading || !selectedFile}
              className={`w-full py-3 rounded-xl text-white font-medium transition ${
                isUploading || !selectedFile
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-[#3eb489] hover:bg-[#2d8b6d] active:scale-[0.98]"
              }`}
            >
              {isUploading ? (
                <div className="flex items-center justify-center gap-3">
                  <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" className="opacity-25" />
                    <path fill="currentColor" d="M4 12a8 8 0 018-8v8h8a8 8 0 01-16 0z" className="opacity-75" />
                  </svg>
                  Processing... {uploadProgress}%
                </div>
              ) : (
                `Upload & Process ${selectedFile ? getFileType(selectedFile) : 'Document'}`
              )}
            </button>
            
            {/* Recommendation */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <div>
                  <p className="font-medium text-blue-800">Recommendation</p>
                  <p className="text-sm text-blue-600 mt-1">
                    For best results, upload Word (.docx) files. They provide perfect text extraction 
                    without scanning issues. If you have a PDF, convert it to Word first.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Upload Status Section */}
        <div className="bg-white rounded-2xl shadow border p-6 md:p-8 flex flex-col">
          <h2 className="text-2xl font-bold text-[#3eb489] mb-6">Upload Status</h2>

          {selectedFile ? (
            <div className="flex-1 flex flex-col justify-center bg-gray-50 rounded-xl p-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#3eb489]/10 rounded-full mb-4">
                  {selectedFile.type === 'application/pdf' ? (
                    <svg className="w-8 h-8 text-[#3eb489]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z" />
                    </svg>
                  ) : (
                    <svg className="w-8 h-8 text-[#3eb489]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 2a2 2 0 00-2 2v8a2 2 0 002 2h6a2 2 0 002-2V6.414A2 2 0 0016.414 5L14 2.586A2 2 0 0012.586 2H9z" />
                    </svg>
                  )}
                </div>
                <p className="text-lg font-medium text-gray-800">{selectedFile.name}</p>
                <p className="text-sm text-gray-600 mt-2">
                  Type: <span className="font-medium">{getFileType(selectedFile)}</span> • 
                  Size: <span className="font-medium">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</span>
                </p>
                <p className="text-sm mt-4 text-gray-500">
                  Click "Upload & Process {getFileType(selectedFile)}" to continue
                </p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-500 bg-gray-50 rounded-xl p-10">
              <svg className="w-16 h-16 mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-lg font-medium">No file selected</p>
              <p className="text-sm mt-2 text-center">Choose or drop a PDF or Word file to begin</p>
              <div className="flex items-center gap-2 mt-4 text-xs">
                <span className="bg-gray-200 px-2 py-1 rounded">PDF</span>
                <span className="bg-gray-200 px-2 py-1 rounded">Word (.docx)</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Manage;