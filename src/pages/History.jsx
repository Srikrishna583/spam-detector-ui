import { useEffect, useState } from "react";
import { PythonAPI } from "../services/api";

function History() {

    const [history, setHistory] = useState([]);

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {

        try {

            const response =
                await PythonAPI.get("/history");

            setHistory(
                response.data.history
            );

        } catch (error) {

            console.error(error);
        }
    };

    return (
        <div>

            <h2>Training History</h2>

            <table border="1">

                <thead>
                    <tr>
                        <th>S.No</th>
                        <th>CSV File</th>
                        <th>ONNX File</th>
                        <th>Type</th>
                        <th>Date</th>
                    </tr>
                </thead>

                <tbody>

                    {history.map((item, index) => (

                        <tr key={index}>
                           <td>{index + 1}</td>

                            <td>{item.csv_file}</td>

                            <td>{item.onnx_file}</td>

                            <td>{item.training_type}</td>

                            <td>{item.training_date}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default History;