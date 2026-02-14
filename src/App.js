// import React, { useState } from 'react';
// import axios from 'axios';
// import './App.css';

// const API_BASE = 'http://localhost:5028/api'; // Updated port

// function App() {
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     courseName: ''
//   });
//   const [result, setResult] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [linkedInConnected, setLinkedInConnected] = useState(false);
//   const [accessToken, setAccessToken] = useState('');
//   const [linkedInUserId, setLinkedInUserId] = useState('');

//   const handleInputChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };
// // 77dter41w849jk 
//   // Step 1: Connect to LinkedIn
// const connectLinkedIn = () => {
//   const clientId = '77dter41w849jk'; // Replace with your actual Client ID
//   const redirectUri = 'http://localhost:3000/auth/callback'; // Must match exactly what's in LinkedIn app
//   const scope = 'w_member_social';
  
//   const authUrl = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${scope}`;
  
//   window.location.href = authUrl;
// };

//   // Handle LinkedIn callback
//   const handleCallback = async () => {
//     const urlParams = new URLSearchParams(window.location.search);
//     const code = urlParams.get('code');

//     if (code) {
//       setLoading(true);
//       try {
//         const response = await axios.post(`${API_BASE}/linkedin/auth`, {
//           code: code,
//           redirectUri: 'http://localhost:3000/auth/callback'
//         });
        
//         setAccessToken(response.data.accessToken);
//         setLinkedInUserId(response.data.linkedInUserId);
//         setLinkedInConnected(true);
//         setResult('✅ Successfully connected to LinkedIn! Now fill out the form below.');
        
//         // Remove code from URL
//         window.history.replaceState({}, document.title, window.location.pathname);
//       } catch (error) {
//         setResult('❌ Failed to connect to LinkedIn: ' + (error.response?.data?.error || error.message));
//       }
//       setLoading(false);
//     }
//   };

//   // Step 2: Auto-post course completion
//   const autoPostCourse = async () => {
//     if (!formData.firstName || !formData.lastName || !formData.courseName) {
//       alert('Please fill in all fields: First Name, Last Name, and Course Name');
//       return;
//     }

//     if (!linkedInConnected) {
//       alert('Please connect to LinkedIn first');
//       return;
//     }

//     setLoading(true);
//     try {
//       const response = await axios.post(`${API_BASE}/linkedin/post-course-completion`, {
//         firstName: formData.firstName,
//         lastName: formData.lastName,
//         courseName: formData.courseName,
//         linkedInAccessToken: accessToken,
//         linkedInUserId: linkedInUserId
//       });

//       setResult(`
//         ✅ SUCCESS! Posted to LinkedIn!
        
//         Name: ${formData.firstName} ${formData.lastName}
//         Course: ${formData.courseName}
//         Post ID: ${response.data.postId}
        
//         Your post is now live on your LinkedIn profile!
//         View it here: ${response.data.linkedInUrl}
//       `);

//       // Clear form
//       setFormData({
//         firstName: '',
//         lastName: '',
//         courseName: ''
//       });

//     } catch (error) {
//       setResult('❌ Failed to post: ' + (error.response?.data?.error || error.message));
//     }
//     setLoading(false);
//   };

//   // Check if we're on the callback page
//   if (window.location.pathname === '/auth/callback') {
//     handleCallback();
//     return (
//       <div className="App">
//         <div className="container">
//           <h2>Connecting to LinkedIn...</h2>
//           <p>Please wait while we connect your account.</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="App">
//       <div className="container">
//         <h1>🎓 LinkedIn Auto-Poster</h1>
//         <p>Simply fill out the form and auto-post your course completion to LinkedIn!</p>

//         {/* Step 1: LinkedIn Connection */}
//         <div className="section">
//           <h2>Step 1: Connect LinkedIn</h2>
//           <button 
//             onClick={connectLinkedIn} 
//             className="btn btn-linkedin"
//             disabled={linkedInConnected}
//           >
//             {linkedInConnected ? '✅ LinkedIn Connected' : 'Connect LinkedIn Account'}
//           </button>
//           {linkedInConnected && <p className="success">LinkedIn is connected! Now fill out the form below.</p>}
//         </div>

//         {/* Step 2: User Information Form */}
//         <div className="section">
//           <h2>Step 2: Fill Your Information</h2>
//           <div className="form">
//             <div className="input-group">
//               <input
//                 type="text"
//                 name="firstName"
//                 placeholder="First Name"
//                 value={formData.firstName}
//                 onChange={handleInputChange}
//                 className="input"
//               />
//               <input
//                 type="text"
//                 name="lastName"
//                 placeholder="Last Name"
//                 value={formData.lastName}
//                 onChange={handleInputChange}
//                 className="input"
//               />
//             </div>
//             <input
//               type="text"
//               name="courseName"
//               placeholder="Course Name (e.g., React Mastery, Python Fundamentals)"
//               value={formData.courseName}
//               onChange={handleInputChange}
//               className="input"
//             />
            
//             <button 
//               onClick={autoPostCourse} 
//               className="btn btn-primary"
//               disabled={!linkedInConnected || loading}
//             >
//               {loading ? '🔄 Posting...' : '🚀 Auto-Post to LinkedIn'}
//             </button>
//           </div>
//         </div>

//         {/* Results */}
//         {result && (
//           <div className="result">
//             <h3>Result:</h3>
//             <pre>{result}</pre>
//           </div>
//         )}

//         {/* Instructions */}
//         <div className="instructions">
//           <h3>How It Works:</h3>
//           <ol>
//             <li>Click "Connect LinkedIn Account" and authorize the app</li>
//             <li>Fill in your First Name, Last Name, and Course Name</li>
//             <li>Click "Auto-Post to LinkedIn"</li>
//             <li>Your course completion will be posted to YOUR LinkedIn profile!</li>
//           </ol>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;










// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import './App.css';

// const API_BASE = 'http://localhost:5028/api';

// function App() {
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     courseName: ''
//   });
//   const [result, setResult] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [linkedInConnected, setLinkedInConnected] = useState(false);
//   const [accessToken, setAccessToken] = useState('');
//   const [linkedInUserId, setLinkedInUserId] = useState('');

//   // Handle LinkedIn callback on component mount
//   useEffect(() => {
//     const handleCallback = async () => {
//       const urlParams = new URLSearchParams(window.location.search);
//       const code = urlParams.get('code');

//       if (code && window.location.pathname === '/auth/callback') {
//         setLoading(true);
//         try {
//           console.log('Processing LinkedIn callback with code:', code);
          
//           const response = await axios.post(`${API_BASE}/linkedin/auth`, {
//             code: code,
//             redirectUri: 'http://localhost:3000/auth/callback'
//           });
          
//           setAccessToken(response.data.accessToken);
//           setLinkedInUserId(response.data.linkedInUserId);
//           setLinkedInConnected(true);
//           setResult('✅ Successfully connected to LinkedIn! Now fill out the form below.');
          
//           // Remove code from URL
//           window.history.replaceState({}, document.title, '/');
//         } catch (error) {
//           console.error('Callback error:', error);
//           setResult('❌ Failed to connect to LinkedIn: ' + (error.response?.data?.error || error.message));
//         }
//         setLoading(false);
//       }
//     };

//     handleCallback();
//   }, []);

//   const handleInputChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   // Step 1: Connect to LinkedIn
//   const connectLinkedIn = () => {
//     const clientId = '77dter41w849jk'; // Replace with your actual Client ID
//     const redirectUri = 'http://localhost:3000/auth/callback';
//     const scope = 'w_member_social';
    
//     console.log('Redirect URI:', redirectUri);
    
//     const authUrl = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${scope}`;
    
//     console.log('Auth URL:', authUrl);
//     window.location.href = authUrl;
//   };

//   // Step 2: Auto-post course completion
//   const autoPostCourse = async () => {
//     if (!formData.firstName || !formData.lastName || !formData.courseName) {
//       alert('Please fill in all fields: First Name, Last Name, and Course Name');
//       return;
//     }

//     if (!linkedInConnected) {
//       alert('Please connect to LinkedIn first');
//       return;
//     }

//     setLoading(true);
//     try {
//       const response = await axios.post(`${API_BASE}/linkedin/post-course-completion`, {
//         firstName: formData.firstName,
//         lastName: formData.lastName,
//         courseName: formData.courseName,
//         linkedInAccessToken: accessToken,
//         linkedInUserId: linkedInUserId
//       });

//       setResult(`
//         ✅ SUCCESS! Posted to LinkedIn!
        
//         Name: ${formData.firstName} ${formData.lastName}
//         Course: ${formData.courseName}
//         Post ID: ${response.data.postId}
        
//         Your post is now live on your LinkedIn profile!
//         View it here: ${response.data.linkedInUrl}
//       `);

//       // Clear form
//       setFormData({
//         firstName: '',
//         lastName: '',
//         courseName: ''
//       });

//     } catch (error) {
//       setResult('❌ Failed to post: ' + (error.response?.data?.error || error.message));
//     }
//     setLoading(false);
//   };

//   // Test backend connection
//   const testBackend = async () => {
//     try {
//       const response = await axios.get(`${API_BASE}/linkedin/test`);
//       setResult(`✅ Backend is working: ${response.data.message}`);
//     } catch (error) {
//       setResult('❌ Backend connection failed: ' + error.message);
//     }
//   };

//   return (
//     <div className="App">
//       <div className="container">
//         <h1>🎓 LinkedIn Auto-Poster</h1>
//         <p>Simply fill out the form and auto-post your course completion to LinkedIn!</p>

//         {/* Test Connection */}
//         <div className="section">
//           <h2>🔧 Test Connection</h2>
//           <button onClick={testBackend} className="btn btn-test">
//             Test Backend Connection
//           </button>
//         </div>

//         {/* Step 1: LinkedIn Connection */}
//         <div className="section">
//           <h2>Step 1: Connect LinkedIn</h2>
//           <button 
//             onClick={connectLinkedIn} 
//             className="btn btn-linkedin"
//             disabled={linkedInConnected}
//           >
//             {linkedInConnected ? '✅ LinkedIn Connected' : 'Connect LinkedIn Account'}
//           </button>
//           {linkedInConnected && <p className="success">LinkedIn is connected! Now fill out the form below.</p>}
//         </div>

//         {/* Step 2: User Information Form */}
//         <div className="section">
//           <h2>Step 2: Fill Your Information</h2>
//           <div className="form">
//             <div className="input-group">
//               <input
//                 type="text"
//                 name="firstName"
//                 placeholder="First Name"
//                 value={formData.firstName}
//                 onChange={handleInputChange}
//                 className="input"
//               />
//               <input
//                 type="text"
//                 name="lastName"
//                 placeholder="Last Name"
//                 value={formData.lastName}
//                 onChange={handleInputChange}
//                 className="input"
//               />
//             </div>
//             <input
//               type="text"
//               name="courseName"
//               placeholder="Course Name (e.g., React Mastery, Python Fundamentals)"
//               value={formData.courseName}
//               onChange={handleInputChange}
//               className="input"
//             />
            
//             <button 
//               onClick={autoPostCourse} 
//               className="btn btn-primary"
//               disabled={!linkedInConnected || loading}
//             >
//               {loading ? '🔄 Posting...' : '🚀 Auto-Post to LinkedIn'}
//             </button>
//           </div>
//         </div>

//         {/* Results */}
//         {loading && <div className="loading">Processing... Please wait</div>}
//         {result && (
//           <div className="result">
//             <h3>Result:</h3>
//             <pre>{result}</pre>
//           </div>
//         )}

//         {/* Instructions */}
//         <div className="instructions">
//           <h3>How It Works:</h3>
//           <ol>
//             <li>Click "Connect LinkedIn Account" and authorize the app</li>
//             <li>Fill in your First Name, Last Name, and Course Name</li>
//             <li>Click "Auto-Post to LinkedIn"</li>
//             <li>Your course completion will be posted to YOUR LinkedIn profile!</li>
//           </ol>
//           <p><strong>Note:</strong> Make sure your LinkedIn app has <code>http://localhost:3000/auth/callback</code> as a redirect URI.</p>
//         </div>
//       </div>
//     </div>
//   );
// }
// 77dter41w849jk
// export default App;

import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './App.css';

const API_BASE = 'http://localhost:5028/api';

function App() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    courseName: ''
  });
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [linkedInConnected, setLinkedInConnected] = useState(false);
  const [accessToken, setAccessToken] = useState('');
  const [linkedInUserId, setLinkedInUserId] = useState('');
  const hasProcessedRef = useRef(false);

  // Handle LinkedIn OAuth callback
  useEffect(() => {
    const handleCallback = async () => {
      if (hasProcessedRef.current) return; // prevent reprocessing
      hasProcessedRef.current = true;

      const urlParams = new URLSearchParams(window.location.search);
      const code = urlParams.get('code');
      const error = urlParams.get('error');

      if (error) {
        setResult(`❌ LinkedIn Authorization Failed: ${error}\n\n${urlParams.get('error_description') || 'User denied the authorization'}`);
        window.history.replaceState({}, document.title, '/');
        return;
      }

      if (code && window.location.pathname === '/auth/callback') {
        setLoading(true);
        setResult('🔄 Connecting to LinkedIn...');

        try {
          console.log('Processing LinkedIn callback with code:', code.substring(0, 20) + '...');

          // 🔥 FIXED: Remove redirectUri from request - backend will use hardcoded value
          const response = await axios.post(`${API_BASE}/linkedin/auth`, {
            code: code
            // Remove redirectUri parameter
          });

          setAccessToken(response.data.accessToken);
          setLinkedInUserId(response.data.linkedInUserId);
          setLinkedInConnected(true);
          setResult(
            '✅ Successfully connected to LinkedIn! Now fill out the form below to post your course completion.'
          );

          // Remove OAuth code from URL
          window.history.replaceState({}, document.title, '/');
        } catch (error) {
          console.error('Callback error:', error);

          const msg = error.response?.data?.error || error.message;
          const det = error.response?.data?.details || '';
          const sol = error.response?.data?.solution || '';

          let full = `❌ Failed to connect to LinkedIn:\n${msg}`;
          if (det) full += `\n\nDetails: ${det}`;
          if (sol) full += `\n\nSolution: ${sol}`;

          setResult(full);
        }
        setLoading(false);
      }
    };
    handleCallback();
  }, []);

  // Input field change handler
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Start OAuth login - UPDATED VERSION
  const connectLinkedIn = () => {
    const clientId = '77dter41w849jk';
    
    // 🔥 CRITICAL: This must match EXACTLY what's in your LinkedIn app settings
    const redirectUri = 'http://localhost:3000/auth/callback';

    // Required scopes
    const scope = 'openid profile email w_member_social';

    console.log('Initiating LinkedIn OAuth with Client ID:', clientId);
    console.log('Redirect URI:', redirectUri);

    // 🔥 FIXED: Use URL constructor for proper encoding
    const authUrl = new URL('https://www.linkedin.com/oauth/v2/authorization');
    authUrl.searchParams.append('response_type', 'code');
    authUrl.searchParams.append('client_id', clientId);
    authUrl.searchParams.append('redirect_uri', redirectUri);
    authUrl.searchParams.append('scope', scope);
    
    // Add state parameter for security
    const state = Math.random().toString(36).substring(2, 15);
    authUrl.searchParams.append('state', state);
    localStorage.setItem('linkedin_oauth_state', state);

    console.log('Final Auth URL:', authUrl.toString());
    window.location.href = authUrl.toString();
  };

  // Posting request
  const autoPostCourse = async () => {
    if (!formData.firstName || !formData.lastName || !formData.courseName) {
      return alert('Please fill in all required fields.');
    }

    if (!linkedInConnected) {
      return alert('Please connect to LinkedIn first.');
    }

    setLoading(true);
    setResult('🔄 Posting to LinkedIn...');

    try {
      const response = await axios.post(`${API_BASE}/linkedin/post-course-completion`, {
        ...formData,
        linkedInAccessToken: accessToken,
        linkedInUserId
      });

      setResult(
        `✅ SUCCESS! Your course completion has been posted!\n\n👤 Name: ${formData.firstName} ${formData.lastName}\n📘 Course: ${formData.courseName}\n🔗 Post URL: ${response.data.linkedInUrl}\n\nYour post should appear in your LinkedIn feed shortly.`
      );

      setFormData({ firstName: '', lastName: '', courseName: '' });
    } catch (error) {
      const msg = error.response?.data?.error || error.message;
      const det = error.response?.data?.details || '';
      const sol = error.response?.data?.solution || '';
      
      let full = `❌ Failed to post to LinkedIn:\n${msg}`;
      if (det) full += `\n\nDetails: ${det}`;
      if (sol) full += `\n\nSolution: ${sol}`;
      
      setResult(full);
    }
    setLoading(false);
  };

  // Backend test
  const testBackend = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE}/linkedin/test`);
      setResult(`✅ Backend Connection:\n\n${JSON.stringify(response.data, null, 2)}`);
    } catch (error) {
      setResult('❌ Backend connection failed: ' + error.message);
    }
    setLoading(false);
  };

  // Disconnect LinkedIn
  const disconnectLinkedIn = () => {
    setLinkedInConnected(false);
    setAccessToken('');
    setLinkedInUserId('');
    localStorage.removeItem('linkedin_oauth_state');
    setResult('✅ Disconnected from LinkedIn. You can connect again anytime.');
  };

  return (
    <div className="App">
      <div className="container">
        <h1>🎓 LinkedIn Course Auto-Poster</h1>
        <p>Complete a course? Share it on LinkedIn automatically!</p>

        <section>
          <h2>🔧 First, Test Your Setup</h2>
          <button onClick={testBackend} disabled={loading} className="btn btn-test">
            Test Backend Connection
          </button>
        </section>

        <section>
          <h2>Step 1: Connect Your LinkedIn Account</h2>
          <button
            onClick={connectLinkedIn}
            disabled={linkedInConnected || loading}
            className="btn btn-linkedin"
          >
            {linkedInConnected ? '✅ LinkedIn Connected' : '🔗 Connect to LinkedIn'}
          </button>

          {linkedInConnected && (
            <div className="success">
              <p>✅ LinkedIn connected successfully! Your User ID: {linkedInUserId}</p>
              <button 
                onClick={disconnectLinkedIn} 
                className="btn btn-disconnect"
                disabled={loading}
              >
                Disconnect LinkedIn
              </button>
            </div>
          )}
        </section>

        {linkedInConnected && (
          <section>
            <h2>Step 2: Enter Your Course Information</h2>
            <div className="input-group">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleInputChange}
                disabled={loading}
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleInputChange}
                disabled={loading}
              />
            </div>
            <input
              type="text"
              name="courseName"
              placeholder="Course Name (e.g., React Masterclass, Python Fundamentals)"
              value={formData.courseName}
              onChange={handleInputChange}
              disabled={loading}
            />

            <button onClick={autoPostCourse} disabled={loading} className="btn btn-primary">
              {loading ? '🔄 Posting...' : '🚀 Post to LinkedIn'}
            </button>
          </section>
        )}

        {loading && <div className="loading">🔄 Processing... Please wait</div>}
        
        {result && (
          <section className="result">
            <h3>Result:</h3>
            <pre>{result}</pre>
          </section>
        )}

        {/* Setup Instructions */}
        <div className="instructions">
          <h3>📋 Setup Instructions</h3>
          
          <div className="setup-step">
            <h4>1. LinkedIn App Configuration</h4>
            <p>Go to <a href="https://www.linkedin.com/developers/" target="_blank" rel="noopener noreferrer">LinkedIn Developers</a> and:</p>
            <ul>
              <li>Ensure your app has <code>http://localhost:3000/auth/callback</code> as a Redirect URL</li>
              <li>Enable <code>r_liteprofile</code> and <code>w_member_social</code> permissions</li>
              <li>Verify your Client ID and Client Secret</li>
            </ul>
          </div>

          <div className="setup-step">
            <h4>2. Update Configuration</h4>
            <p>In your <strong>appsettings.json</strong>:</p>
            <code>
              "ClientId": "YOUR_CLIENT_ID",<br/>
              "ClientSecret": "YOUR_ACTUAL_CLIENT_SECRET"
            </code>
            <p><strong>Replace "YOUR_ACTUAL_CLIENT_SECRET" with your real LinkedIn Client Secret</strong></p>
          </div>

          <div className="setup-step">
            <h4>3. Test the Flow</h4>
            <ol>
              <li>Click "Test Backend Connection"</li>
              <li>Click "Connect to LinkedIn" and authorize</li>
              <li>Fill out the form and post!</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
