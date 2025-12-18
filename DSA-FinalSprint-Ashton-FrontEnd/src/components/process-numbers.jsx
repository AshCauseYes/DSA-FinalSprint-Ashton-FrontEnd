import React, { useState } from "react";
import axios from "axios";

function ProcessNumbers({ inputValue, onProcessed, onError }) {
	const [loading, setLoading] = useState(false);
	const URL = "http://localhost:3306/dsa_final_db/";

	async function processNumbers() {
		setLoading(true);
		try {
			const parsedNumbers = inputValue
				.split(",")
				.map((value) => value.trim())
				.filter((value) => value !== "")
				.map((value) => parseInt(value))
				.filter((value) => !isNaN(value));
			const numbers = parsedNumbers.filter((value) => !isNaN(value));

			if (numbers.length === 0) {
				throw new Error("Please enter valid numbers");
			}

			const response = await axios.post(URL + "process-numbers", { numbers });

			if (response.data) {
				onProcessed(response.data);
			} else {
				throw new Error("Invalid response from server");
			}
		} catch (e) {
			onError(e.message || "Failed to process numbers...");
		} finally {
			setLoading(false);
		}
	}

	return (
		<button onClick={processNumbers} className="process-button" disabled={loading}>
			{loading ? "Processing..." : "Process Numbers"}
		</button>
	);
}

export default ProcessNumbers;
