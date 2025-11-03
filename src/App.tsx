import { useState, useEffect, useRef } from 'react';
import { FileText, BarChart3, Download, ClipboardList, CheckCircle2, XCircle, AlertCircle, Loader2, Upload, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import type { Profile, JobPosting, MatchResult, GeneratedDocuments, ApplicationTracking } from './types/application';
import { parseProfile, validateProfile } from './utils/profileParser';
import { parseJobDescription, validateJobPosting } from './utils/jobParser';
import { calculateMatch } from './utils/matcher';
import { generateDocuments } from './utils/documentGenerator';
import { EXAMPLE_PROFILE, EXAMPLE_JOB } from './utils/exampleData';
import { extractTextFromPDF } from './utils/pdfParser';

type TabType = 'input' | 'analysis' | 'documents' | 'export';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('input');
  const [profileText, setProfileText] = useState('');
  const [jobText, setJobText] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [jobTitle, setJobTitle] = useState('');

  const [profile, setProfile] = useState<Profile | null>(null);
  const [job, setJob] = useState<JobPosting | null>(null);
  const [matchResult, setMatchResult] = useState<MatchResult | null>(null);
  const [documents, setDocuments] = useState<GeneratedDocuments | null>(null);

  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string>('');
  const [applications, setApplications] = useState<ApplicationTracking[]>([]);
  const [showLinkedInInstructions, setShowLinkedInInstructions] = useState(false);
  const [isUploadingPDF, setIsUploadingPDF] = useState(false);
  const [isUploadingJobPDF, setIsUploadingJobPDF] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const jobFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('applicationDraft');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setProfileText(data.profileText || '');
        setJobText(data.jobText || '');
        setCompanyName(data.companyName || '');
        setJobTitle(data.jobTitle || '');
      } catch (e) {
        console.error('Failed to load draft', e);
      }
    }

    const savedApps = localStorage.getItem('applications');
    if (savedApps) {
      try {
        setApplications(JSON.parse(savedApps));
      } catch (e) {
        console.error('Failed to load applications', e);
      }
    }
  }, []);

  useEffect(() => {
    const draft = { profileText, jobText, companyName, jobTitle };
    localStorage.setItem('applicationDraft', JSON.stringify(draft));
  }, [profileText, jobText, companyName, jobTitle]);

  const handleAnalyze = () => {
    setIsProcessing(true);
    setError('');

    setTimeout(() => {
      try {
        const parsedProfile = parseProfile(profileText);
        const profileValidation = validateProfile(parsedProfile);

        if (!profileValidation.isValid) {
          setError(`Profile validation errors: ${profileValidation.errors.join(', ')}`);
          setIsProcessing(false);
          return;
        }

        const parsedJob = parseJobDescription(jobText);
        if (companyName) parsedJob.company = companyName;
        if (jobTitle) parsedJob.title = jobTitle;

        const jobValidation = validateJobPosting(parsedJob);
        if (!jobValidation.isValid) {
          setError(`Job validation errors: ${jobValidation.errors.join(', ')}`);
          setIsProcessing(false);
          return;
        }

        const match = calculateMatch(parsedProfile, parsedJob);
        const docs = generateDocuments(parsedProfile, parsedJob, match);

        setProfile(parsedProfile);
        setJob(parsedJob);
        setMatchResult(match);
        setDocuments(docs);
        setActiveTab('analysis');
      } catch (err) {
        setError(`Processing error: ${err instanceof Error ? err.message : 'Unknown error'}`);
      } finally {
        setIsProcessing(false);
      }
    }, 500);
  };

  const loadExampleProfile = () => {
    setProfileText(EXAMPLE_PROFILE);
  };

  const loadExampleJob = () => {
    setJobText(EXAMPLE_JOB);
    setCompanyName('Innovate Labs');
    setJobTitle('Senior Full Stack Developer');
  };

  const handlePDFUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      setError('Please upload a PDF file');
      return;
    }

    setIsUploadingPDF(true);
    setError('');

    try {
      const text = await extractTextFromPDF(file);
      setProfileText(text);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse PDF');
    } finally {
      setIsUploadingPDF(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleJobPDFUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      setError('Please upload a PDF file');
      return;
    }

    setIsUploadingJobPDF(true);
    setError('');

    try {
      const text = await extractTextFromPDF(file);
      setJobText(text);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse PDF');
    } finally {
      setIsUploadingJobPDF(false);
      if (jobFileInputRef.current) {
        jobFileInputRef.current.value = '';
      }
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-blue-600';
    if (score >= 70) return 'text-green-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 90) return 'bg-blue-100';
    if (score >= 70) return 'bg-green-100';
    if (score >= 40) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  const downloadDocument = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadAllDocuments = () => {
    if (!documents || !job) return;

    downloadDocument(documents.resume, `Resume_${job.company}.txt`);
    setTimeout(() => downloadDocument(documents.coverLetter, `CoverLetter_${job.company}.txt`), 200);
    setTimeout(() => downloadDocument(documents.linkedinOptimization, `LinkedIn_Optimization_${job.company}.txt`), 400);
    setTimeout(() => downloadDocument(documents.gapAnalysis, `Gap_Analysis_${job.company}.txt`), 600);
  };

  const addApplication = () => {
    if (!job) return;

    const newApp: ApplicationTracking = {
      id: Date.now().toString(),
      company: job.company,
      position: job.title,
      dateApplied: new Date().toISOString().split('T')[0],
      status: 'applied',
      notes: ''
    };

    const updated = [...applications, newApp];
    setApplications(updated);
    localStorage.setItem('applications', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-slate-900 p-3 rounded-xl">
              <FileText className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Smart Job Application Generator</h1>
              <p className="text-slate-600 mt-1">AI-powered resume optimization and application materials</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="border-b border-slate-200">
            <div className="flex">
              <button
                onClick={() => setActiveTab('input')}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors ${
                  activeTab === 'input'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <ClipboardList className="w-5 h-5" />
                Input
              </button>
              <button
                onClick={() => matchResult && setActiveTab('analysis')}
                disabled={!matchResult}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors ${
                  activeTab === 'analysis'
                    ? 'bg-slate-900 text-white'
                    : matchResult
                    ? 'text-slate-600 hover:bg-slate-50'
                    : 'text-slate-400 cursor-not-allowed'
                }`}
              >
                <BarChart3 className="w-5 h-5" />
                Analysis
              </button>
              <button
                onClick={() => documents && setActiveTab('documents')}
                disabled={!documents}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors ${
                  activeTab === 'documents'
                    ? 'bg-slate-900 text-white'
                    : documents
                    ? 'text-slate-600 hover:bg-slate-50'
                    : 'text-slate-400 cursor-not-allowed'
                }`}
              >
                <FileText className="w-5 h-5" />
                Documents
              </button>
              <button
                onClick={() => documents && setActiveTab('export')}
                disabled={!documents}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors ${
                  activeTab === 'export'
                    ? 'bg-slate-900 text-white'
                    : documents
                    ? 'text-slate-600 hover:bg-slate-50'
                    : 'text-slate-400 cursor-not-allowed'
                }`}
              >
                <Download className="w-5 h-5" />
                Export
              </button>
            </div>
          </div>

          <div className="p-8">
            {error && (
              <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-red-800 font-medium">Error</p>
                  <p className="text-red-700 text-sm mt-1">{error}</p>
                </div>
              </div>
            )}

            {activeTab === 'input' && (
              <div className="space-y-8">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-slate-900">Profile Information</h2>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isUploadingPDF}
                        className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 disabled:bg-slate-400 transition-colors text-sm font-medium"
                      >
                        {isUploadingPDF ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Uploading...
                          </>
                        ) : (
                          <>
                            <Upload className="w-4 h-4" />
                            Upload PDF
                          </>
                        )}
                      </button>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf"
                        onChange={handlePDFUpload}
                        className="hidden"
                      />
                      <button
                        onClick={loadExampleProfile}
                        className="text-sm text-slate-600 hover:text-slate-900 underline"
                      >
                        Load Example
                      </button>
                    </div>
                  </div>

                  <div className="mb-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <button
                      onClick={() => setShowLinkedInInstructions(!showLinkedInInstructions)}
                      className="flex items-center gap-2 text-blue-900 font-medium w-full text-left"
                    >
                      <HelpCircle className="w-5 h-5 flex-shrink-0" />
                      <span>How to export your LinkedIn profile to PDF</span>
                      {showLinkedInInstructions ? (
                        <ChevronUp className="w-4 h-4 ml-auto" />
                      ) : (
                        <ChevronDown className="w-4 h-4 ml-auto" />
                      )}
                    </button>

                    {showLinkedInInstructions && (
                      <div className="mt-4 space-y-3 text-sm text-slate-700 pl-7">
                        <div className="space-y-2">
                          <p className="font-semibold text-slate-900">Method 1: Save as PDF (Recommended)</p>
                          <ol className="list-decimal list-inside space-y-1 pl-2">
                            <li>Go to your LinkedIn profile page</li>
                            <li>Click "More" button below your profile picture</li>
                            <li>Select "Save to PDF"</li>
                            <li>LinkedIn will generate and download your profile as a PDF</li>
                            <li>Upload the downloaded PDF here</li>
                          </ol>
                        </div>

                        <div className="space-y-2 pt-3 border-t border-blue-200">
                          <p className="font-semibold text-slate-900">Method 2: Print to PDF</p>
                          <ol className="list-decimal list-inside space-y-1 pl-2">
                            <li>Go to your LinkedIn profile page</li>
                            <li>Press Ctrl+P (Windows) or Cmd+P (Mac) to open print dialog</li>
                            <li>Select "Save as PDF" or "Microsoft Print to PDF" as the printer</li>
                            <li>Click "Save" and choose a location</li>
                            <li>Upload the saved PDF here</li>
                          </ol>
                        </div>

                        <div className="mt-4 p-3 bg-blue-100 rounded-lg">
                          <p className="text-xs text-blue-900">
                            <strong>Pro Tip:</strong> Make sure your LinkedIn profile is complete and up-to-date before exporting. Include your summary, work experience, skills, and education for best results.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  <p className="text-slate-600 mb-4">
                    Upload a PDF or paste your LinkedIn profile or resume below. Include: Name, Email, Phone, Summary, Experience, Skills, Education.
                  </p>
                  <textarea
                    value={profileText}
                    onChange={(e) => setProfileText(e.target.value)}
                    placeholder={EXAMPLE_PROFILE}
                    className="w-full h-80 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent resize-none font-mono text-sm"
                  />
                  <div className="mt-2 flex items-center justify-between text-sm text-slate-600">
                    <span>{profileText.length} characters</span>
                    {profileText.length >= 200 && (
                      <span className="flex items-center gap-1 text-green-600">
                        <CheckCircle2 className="w-4 h-4" />
                        Sufficient content
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-slate-900">Job Description</h2>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => jobFileInputRef.current?.click()}
                        disabled={isUploadingJobPDF}
                        className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 disabled:bg-slate-400 transition-colors text-sm font-medium"
                      >
                        {isUploadingJobPDF ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Uploading...
                          </>
                        ) : (
                          <>
                            <Upload className="w-4 h-4" />
                            Upload PDF
                          </>
                        )}
                      </button>
                      <input
                        ref={jobFileInputRef}
                        type="file"
                        accept=".pdf"
                        onChange={handleJobPDFUpload}
                        className="hidden"
                      />
                      <button
                        onClick={loadExampleJob}
                        className="text-sm text-slate-600 hover:text-slate-900 underline"
                      >
                        Load Example Job
                      </button>
                    </div>
                  </div>
                  <p className="text-slate-600 mb-4">
                    Upload a PDF or paste the complete job posting including requirements and responsibilities.
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="e.g., Innovate Labs"
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Job Title
                      </label>
                      <input
                        type="text"
                        value={jobTitle}
                        onChange={(e) => setJobTitle(e.target.value)}
                        placeholder="e.g., Senior Full Stack Developer"
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <textarea
                    value={jobText}
                    onChange={(e) => setJobText(e.target.value)}
                    placeholder={EXAMPLE_JOB}
                    className="w-full h-80 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent resize-none font-mono text-sm"
                  />
                  <div className="mt-2 flex items-center justify-between text-sm text-slate-600">
                    <span>{jobText.length} characters</span>
                    {jobText.length >= 200 && (
                      <span className="flex items-center gap-1 text-green-600">
                        <CheckCircle2 className="w-4 h-4" />
                        Sufficient content
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={handleAnalyze}
                    disabled={isProcessing || profileText.length < 100 || jobText.length < 100}
                    className="flex items-center gap-2 px-8 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 disabled:bg-slate-400 disabled:cursor-not-allowed font-medium transition-colors"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <BarChart3 className="w-5 h-5" />
                        Analyze & Generate
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'analysis' && matchResult && job && (
              <div className="space-y-8">
                <div className="text-center">
                  <div className={`inline-flex items-center justify-center w-32 h-32 rounded-full ${getScoreBgColor(matchResult.matchScore)} mb-4`}>
                    <span className={`text-4xl font-bold ${getScoreColor(matchResult.matchScore)}`}>
                      {matchResult.matchScore}%
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Match Score</h2>
                  <p className="text-slate-600 max-w-2xl mx-auto">
                    {matchResult.matchScore >= 80
                      ? 'Excellent match! You meet most requirements for this role.'
                      : matchResult.matchScore >= 60
                      ? 'Good match with some skill gaps to address.'
                      : matchResult.matchScore >= 40
                      ? 'Moderate match. Consider building missing skills.'
                      : 'Limited match. Focus on roles that better align with your background.'}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="border border-slate-200 rounded-lg p-6">
                    <h3 className="font-semibold text-lg mb-4 flex items-center gap-2 text-green-700">
                      <CheckCircle2 className="w-5 h-5" />
                      Matched Keywords ({matchResult.matchedKeywords.length})
                    </h3>
                    <div className="flex flex-wrap gap-2 max-h-96 overflow-y-auto">
                      {matchResult.matchedKeywords.map((keyword, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium"
                        >
                          ✓ {keyword}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border border-slate-200 rounded-lg p-6">
                    <h3 className="font-semibold text-lg mb-4 flex items-center gap-2 text-red-700">
                      <AlertCircle className="w-5 h-5" />
                      Missing Keywords ({matchResult.missingKeywords.length})
                    </h3>
                    <div className="flex flex-wrap gap-2 max-h-96 overflow-y-auto">
                      {matchResult.missingKeywords.map((keyword, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium"
                        >
                          ✗ {keyword}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border border-slate-200 rounded-lg p-6">
                  <h3 className="font-semibold text-lg mb-4 text-slate-900">
                    Experience Relevance
                  </h3>
                  <div className="space-y-4">
                    {matchResult.relevantExperience.map((exp, i) => (
                      <div key={i} className="border-b border-slate-100 pb-4 last:border-0">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-slate-900">
                            {exp.title} at {exp.company}
                          </span>
                          <span className={`text-sm font-medium ${getScoreColor(exp.relevanceScore || 0)}`}>
                            {exp.relevanceScore}% relevant
                          </span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              (exp.relevanceScore || 0) >= 70 ? 'bg-green-600' :
                              (exp.relevanceScore || 0) >= 40 ? 'bg-yellow-600' :
                              'bg-red-600'
                            }`}
                            style={{ width: `${exp.relevanceScore || 0}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-lg p-6">
                  <h3 className="font-semibold text-lg mb-4 text-slate-900">
                    Key Recommendations
                  </h3>
                  <ul className="space-y-2">
                    {matchResult.recommendations.map((rec, i) => (
                      <li key={i} className="flex items-start gap-2 text-slate-700">
                        <span className="text-slate-400 mt-0.5">•</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'documents' && documents && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { title: 'Optimized Resume', content: documents.resume, filename: 'resume' },
                    { title: 'Cover Letter', content: documents.coverLetter, filename: 'cover_letter' },
                    { title: 'LinkedIn Optimization', content: documents.linkedinOptimization, filename: 'linkedin' },
                    { title: 'Gap Analysis', content: documents.gapAnalysis, filename: 'gap_analysis' }
                  ].map((doc, i) => (
                    <div key={i} className="border border-slate-200 rounded-lg p-6">
                      <h3 className="font-semibold text-lg mb-4 text-slate-900">{doc.title}</h3>
                      <div className="bg-slate-50 rounded-lg p-4 mb-4 max-h-96 overflow-y-auto">
                        <pre className="text-sm text-slate-700 whitespace-pre-wrap font-mono">
                          {doc.content.substring(0, 500)}...
                        </pre>
                      </div>
                      <button
                        onClick={() => downloadDocument(doc.content, `${doc.filename}.txt`)}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        Download
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'export' && documents && job && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Download Options</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => downloadDocument(documents.resume, `Resume_${job.company}.txt`)}
                      className="flex items-center gap-2 px-6 py-3 border-2 border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <FileText className="w-5 h-5" />
                      Download Resume
                    </button>
                    <button
                      onClick={() => downloadDocument(documents.coverLetter, `CoverLetter_${job.company}.txt`)}
                      className="flex items-center gap-2 px-6 py-3 border-2 border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <FileText className="w-5 h-5" />
                      Download Cover Letter
                    </button>
                    <button
                      onClick={() => downloadDocument(documents.linkedinOptimization, `LinkedIn_${job.company}.txt`)}
                      className="flex items-center gap-2 px-6 py-3 border-2 border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <FileText className="w-5 h-5" />
                      Download LinkedIn Guide
                    </button>
                    <button
                      onClick={() => downloadDocument(documents.gapAnalysis, `GapAnalysis_${job.company}.txt`)}
                      className="flex items-center gap-2 px-6 py-3 border-2 border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <FileText className="w-5 h-5" />
                      Download Gap Analysis
                    </button>
                  </div>
                  <button
                    onClick={downloadAllDocuments}
                    className="w-full mt-4 flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium"
                  >
                    <Download className="w-5 h-5" />
                    Download All Documents
                  </button>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Application Tracking</h2>
                  <button
                    onClick={addApplication}
                    className="mb-4 flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Track This Application
                  </button>

                  {applications.length > 0 ? (
                    <div className="border border-slate-200 rounded-lg overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-slate-50">
                          <tr>
                            <th className="px-4 py-3 text-left text-sm font-medium text-slate-700">Company</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-slate-700">Position</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-slate-700">Date</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-slate-700">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {applications.map((app) => (
                            <tr key={app.id} className="hover:bg-slate-50">
                              <td className="px-4 py-3 text-sm text-slate-900">{app.company}</td>
                              <td className="px-4 py-3 text-sm text-slate-900">{app.position}</td>
                              <td className="px-4 py-3 text-sm text-slate-600">{app.dateApplied}</td>
                              <td className="px-4 py-3 text-sm">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  app.status === 'applied' ? 'bg-blue-100 text-blue-800' :
                                  app.status === 'interviewing' ? 'bg-yellow-100 text-yellow-800' :
                                  app.status === 'offered' ? 'bg-green-100 text-green-800' :
                                  'bg-slate-100 text-slate-800'
                                }`}>
                                  {app.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="text-slate-600 text-center py-8">No applications tracked yet</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <footer className="bg-white border-t border-slate-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-slate-600 text-sm">
            <p className="mb-2">
              <strong>Pro Tips:</strong> Use exact keywords from job descriptions • Quantify achievements with metrics •
              Tailor each application • Follow up within 7-14 days
            </p>
            <p>All processing happens locally in your browser. Your data never leaves your device.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
