import { useState } from "react";
import { PythonAPI, JavaAPI } from "../services/api";

function Submission() {

    const [file, setFile] = useState(null);
    const [type, setType] = useState("separate");
    const [message, setMessage] = useState("");
    const [result, setResult] = useState("");

    const trainAndPredict = async () => {

        try {

            const formData = new FormData();

            formData.append("file", file);

            // Train Model
            await PythonAPI.post(
                `/train?type=${type}`,
                formData
            );

            // Predict Message
            const response =
                await JavaAPI.post(
                    "/predict",
                    message,
                    {
                        headers: {
                            "Content-Type": "text/plain"
                        }
                    }
                );

            setResult(
                response.data.prediction
            );

        } catch (error) {

            console.error(error);

            setResult("Missing columns:['v1', 'v2'] in input data");
            //setResult("Insert valid CSV file");
        }
    };

    return (

        <div className="submission-container">

            <h2>Upload Dataset</h2>

            {/* CSV Upload */}

            <label className="form-label">
                Select CSV File
            </label>

            <input
                type="file"
                accept=".csv"
                onChange={(e) =>
                    setFile(e.target.files[0])
                }
            />

            <br /><br />

            {/* Training Type */}

            <label className="form-label">
                Training Type
            </label>

            <select
                value={type}
                onChange={(e) =>
                    setType(e.target.value)
                }
            >
                <option value="separate">
                    Separate
                </option>

                <option value="merge">
                    Merge
                </option>
            </select>

            <br /><br />

            {/* Message */}

            <label className="form-label">
                Message To Test
            </label>

            <textarea
                rows="8"
                cols="60"
                placeholder="Enter message..."
                value={message}
                onChange={(e) =>
                    setMessage(e.target.value)
                }
            />

            <br /><br />

            <button
                onClick={trainAndPredict}
            >
                Upload CSV
            </button>

            <br /><br />

            {result && (

                <div className="result-card">

                    <h2
                        style={{
                            color:
                                result === "HAM"
                                    ? "green"
                                    : "red"
                        }}
                    >
                        {result}
                    </h2>

                    <p>Prediction Result</p>

                </div>
            )}

        </div>
    );
}

export default Submission;