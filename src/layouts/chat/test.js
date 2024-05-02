// async function sendApiRequest(url, method, authToken, data = null) {
//   const headers = {
//     Authorization: authToken,
//     'Content-Type': 'application/json'
//   };

//   const request = {
//     method,
//     headers,
//     mode: 'cors'
//   };

//   if (data !== null) {
//     request.body = JSON.stringify(data);
//   }

//   try {
//     const response = await fetch(url, request);
//     if (!response.ok) {
//       throw new Error(`Request failed with status ${response.status}`);
//     }
//     return await response.json();
//   } catch (error) {
//     console.error('API request error:', error);
//     throw error;
//   }
// }

// export default sendApiRequest;

import axios from 'axios';

// Function to send a chat response request
async function sendApiRequest(message, authToken, filter, selectedSession) {
  try {
    const requestData = {
      detail: [{ msg: message }]
    };

    const headers = {
      Authorization: authToken
    };

    if (filter) {
      requestData.filter = filter;
    }
    if (selectedSession) {
      requestData.selected_session = selectedSession;
    }

    const response = await axios.post('https://backend-mvp.azurewebsites.net/chat_response', requestData, { headers });

    console.log('Chat response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error sending chat response:', error);
    throw error;
  }
}

export default sendApiRequest;
