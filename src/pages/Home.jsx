import { useState } from "react";
import { JavaAPI } from "../services/api";
import logo from "../assets/logo.png";

function Home() {

    const [message, setMessage] = useState("");
    const [result, setResult] = useState("");

    const predictMessage = async () => {

        try {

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
            setResult("Insert valid CSV file");
        }
    };

    return (

        <div>

            {/* Welcome Card */}

           <div className="welcome-card">

    <div className="welcome-text">

        <h1>Welcome to Spam Detector</h1>

        <p>
            This system helps you detect spam messages
            using machine learning models.
            Navigate through the menu to train models,
            view history and insights.
        </p>

    </div>

    <img
    src={logo}
    alt="Spam Detector"
    className="welcome-image"
/>

</div>

            {/* Spam Detection Card */}

            <div className="prediction-card">

                <h2>Spam Detection</h2>

                <textarea
                    rows="8"
                    value={message}
                    onChange={(e) =>
                        setMessage(e.target.value)
                    }
                    placeholder="Enter message..."
                />

                <br /><br />

                <button
                    onClick={predictMessage}
                >
                    Predict
                </button>
{
    result && (
        <div className="result-card">

            <h2
                style={{
                    color: result === "HAM" ? "#16a34a" : "#dc2626"
                }}
            >
                {result}
            </h2>

        </div>
    )
}

            </div>

        </div>
    );
}

export default Home;