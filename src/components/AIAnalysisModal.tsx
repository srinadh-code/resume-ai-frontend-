import axios from "axios";
import { useEffect, useState } from "react";

interface Props {
  resumeId: number;
  isOpen: boolean;
  onClose: () => void;
}

interface AnalysisData {
  skills_detected: string[];
  strengths: string[];
  weaknesses: string[];
  ai_summary: string;
  fit_score: number;
  raw_text: string;
  analysis_status: string;
}

export default function AIAnalysisModal({
  resumeId,
  isOpen,
  onClose,
}: Props) {

  const [loading, setLoading] = useState(false);

  const [data, setData] =
    useState<AnalysisData | null>(null);

  useEffect(() => {

    if (!isOpen) return;

    fetchAnalysis();

  }, [isOpen]);


  const fetchAnalysis = async () => {

    try {

      setLoading(true);

      const token =
        localStorage.getItem("access_token");

      const response = await axios.get(
        `http://127.0.0.1:8000/api/ai-analysis/${resumeId}/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setData(response.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };


  if (!isOpen) return null;


  return (

    // <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 overflow-y-auto">
    <div className="fixed inset-0 bg-black/40 flex justify-center items-start overflow-y-auto z-50 p-6">

      <div className="bg-white w-full max-w-6xl rounded-2xl shadow-2xl p-6 relative mt-6 mb-6">

        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-2xl"
        >
          ×
        </button>


        {/* LOADING */}
        {loading && (
          <div className="text-center py-10 text-lg font-semibold">
            Loading AI Analysis...
          </div>
        )}


        {/* CONTENT */}
        {!loading && data && (

          <div className="space-y-6">

            {/* TITLE */}
            <div>
              <h2 className="text-3xl font-bold text-gray-800">
                AI Resume Analysis
              </h2>

              <p className="text-gray-500 mt-1">
                Smart candidate evaluation report
              </p>
            </div>


            {/* TOP GRID */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              {/* FIT SCORE */}
              <div className="bg-green-50 rounded-xl p-6 border">

                <h3 className="font-semibold text-lg mb-3">
                  AI Fit Score
                </h3>

                <div className="text-5xl font-bold text-green-600">
                  {data.fit_score}%
                </div>

                <p className="mt-3 text-gray-600">
                  Candidate suitability score
                </p>

              </div>


              {/* STATUS */}
              <div className="bg-blue-50 rounded-xl p-6 border">

                <h3 className="font-semibold text-lg mb-3">
                  Analysis Status
                </h3>

                <div className="text-2xl font-bold capitalize text-blue-600">
                  {data.analysis_status}
                </div>

              </div>


              {/* SKILLS */}
              <div className="bg-gray-50 rounded-xl p-6 border">

                <h3 className="font-semibold text-lg mb-3">
                  Skills Detected
                </h3>

                <div className="flex flex-wrap gap-2">

                  {data.skills_detected.map((skill, index) => (

                    <span
                      key={index}
                      className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
                    >
                      {skill}
                    </span>

                  ))}

                </div>

              </div>

            </div>


            {/* SUMMARY */}
            <div className="bg-white border rounded-xl p-5">

              <h3 className="text-xl font-semibold mb-3">
                AI Summary
              </h3>

              <p className="text-gray-700 leading-7">
                {data.ai_summary}
              </p>

            </div>


            {/* STRENGTHS + WEAKNESSES */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              {/* STRENGTHS */}
              <div className="border rounded-xl p-5 bg-green-50">

                <h3 className="text-xl font-semibold mb-4 text-green-700">
                  Strengths
                </h3>

                <ul className="space-y-2">

                  {data.strengths.map((item, index) => (

                    <li key={index} className="flex gap-2">

                      <span>✅</span>

                      <span>{item}</span>

                    </li>

                  ))}

                </ul>

              </div>


              {/* WEAKNESSES */}
              <div className="border rounded-xl p-5 bg-red-50">

                <h3 className="text-xl font-semibold mb-4 text-red-700">
                  Weaknesses
                </h3>

                <ul className="space-y-2">

                  {data.weaknesses.map((item, index) => (

                    <li key={index} className="flex gap-2">

                      <span>⚠️</span>

                      <span>{item}</span>

                    </li>

                  ))}

                </ul>

              </div>

            </div>


            {/* RAW TEXT */}
            <div className="border rounded-xl p-5 bg-gray-50">

              <h3 className="text-xl font-semibold mb-4">
                Extracted Resume Text
              </h3>

              <div className="bg-white border rounded-lg p-4 max-h-80 overflow-y-auto text-sm whitespace-pre-wrap">

                {data.raw_text}

              </div>

            </div>

          </div>

        )}

      </div>

    </div>
  );
}