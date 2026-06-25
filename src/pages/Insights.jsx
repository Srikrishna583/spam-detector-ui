import { useEffect, useState } from "react";
import { PythonAPI } from "../services/api";

function Insights() {

    const [report, setReport] = useState({});
    const [matrix, setMatrix] = useState([]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {

        try {

            const reportResponse =
                await PythonAPI.get(
                    "/classification-report"
                );

            const matrixResponse =
                await PythonAPI.get(
                    "/confusion-matrix"
                );

            setReport(
                reportResponse.data
            );

            setMatrix(
                matrixResponse.data.matrix
            );

        } catch (error) {

            console.error(error);
        }
    };

    const accuracy =
        report.accuracy
            ? (report.accuracy * 100).toFixed(2)
            : "0.00";

    return (

        <div>

            <h2>Model Insights</h2>

            <div className="cards">

                <div className="card">
                    <h3>Accuracy</h3>
                    <h1>{accuracy}%</h1>
                </div>

                <div className="card">
                    <h3>Ham Precision</h3>
                    <h1>
                        {
                            report.ham
                                ? (
                                    report.ham.precision *
                                    100
                                ).toFixed(2)
                                : "0.00"
                        }%
                    </h1>
                </div>

                <div className="card">
                    <h3>Spam Precision</h3>
                    <h1>
                        {
                            report.spam
                                ? (
                                    report.spam.precision *
                                    100
                                ).toFixed(2)
                                : "0.00"
                        }%
                    </h1>
                </div>

            </div>

            <h3>Classification Report</h3>

            <table border="1" cellPadding="10">

                <thead>
                    <tr>
                        <th>Class</th>
                        <th>Precision</th>
                        <th>Recall</th>
                        <th>F1 Score</th>
                        <th>Support</th>
                    </tr>
                </thead>

                <tbody>

                    {
                        report.ham && (
                            <tr>
                                <td>HAM</td>
                                <td>
                                    {report.ham.precision.toFixed(4)}
                                </td>
                                <td>
                                    {report.ham.recall.toFixed(4)}
                                </td>
                                <td>
                                    {report.ham["f1-score"].toFixed(4)}
                                </td>
                                <td>
                                    {report.ham.support}
                                </td>
                            </tr>
                        )
                    }

                    {
                        report.spam && (
                            <tr>
                                <td>SPAM</td>
                                <td>
                                    {report.spam.precision.toFixed(4)}
                                </td>
                                <td>
                                    {report.spam.recall.toFixed(4)}
                                </td>
                                <td>
                                    {report.spam["f1-score"].toFixed(4)}
                                </td>
                                <td>
                                    {report.spam.support}
                                </td>
                            </tr>
                        )
                    }

                </tbody>

            </table>

            <br />

          <h3>Confusion Matrix</h3>

<div className="matrix-container">

<table className="matrix-table">

    <thead>
        <tr>
            <th>Actual ↓ / Predicted →</th>
            <th>HAM</th>
            <th>SPAM</th>
        </tr>
    </thead>

    <tbody>

        <tr>
            <td><strong>HAM</strong></td>

            <td className="correct-cell">
                {matrix[0]?.[0]}
                <br />
                <small>True Ham</small>
            </td>

            <td className="wrong-cell">
                {matrix[0]?.[1]}
                <br />
                <small>False Spam</small>
            </td>
        </tr>

        <tr>
            <td><strong>SPAM</strong></td>

            <td className="wrong-cell">
                {matrix[1]?.[0]}
                <br />
                <small>False Ham</small>
            </td>

            <td className="correct-cell">
                {matrix[1]?.[1]}
                <br />
                <small>True Spam</small>
            </td>
        </tr>

    </tbody>

</table>

</div>

</div> 

);
}

export default Insights;