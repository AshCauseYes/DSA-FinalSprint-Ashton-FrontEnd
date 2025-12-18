import axios from "axios";

const API_URL = "http://localhost:3306/dsa_final_db";

export const processNumbers = async (numbers) => {
	return await axios.post(`${API_URL}/process-numbers`, { numbers });
};

export const fetchPreviousTrees = async () => {
	return await axios.get(`${API_URL}/previous-trees`);
};
