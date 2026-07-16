import { useState } from 'react';

const LANGUAGES = [
  'javascript',
  'typescript',
  'python',
  'java',
  'c++',
  'c#',
  'go',
  'ruby',
  'php',
  'other',
];

export default function CodeInput({ onSubmit, loading }) {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [fileName, setFileName] = useState('');

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = (event) => setCode(event.target.result);
    reader.readAsText(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!code.trim()) return;
    onSubmit({ code, language, fileName });
  };

  return (
    <form onSubmit={handleSubmit} className="code-input-form">
      <div className="controls-row">
        <select value={language} onChange={(e) => setLanguage(e.target.value)}>
          {LANGUAGES.map((lang) => (
            <option key={lang} value={lang}>
              {lang}
            </option>
          ))}
        </select>

        <label className="file-upload-btn">
          Upload file
          <input type="file" onChange={handleFileUpload} hidden />
        </label>

        {fileName && <span className="file-name">{fileName}</span>}
      </div>

      <textarea
        placeholder="Paste your code here..."
        value={code}
        onChange={(e) => setCode(e.target.value)}
        rows={16}
        spellCheck={false}
      />

      <button type="submit" disabled={loading || !code.trim()}>
        {loading ? 'Reviewing...' : 'Review Code'}
      </button>
    </form>
  );
}
