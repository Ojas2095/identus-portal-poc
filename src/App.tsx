import { useState } from 'react';

function App() {
  const [mode, setMode] = useState<'edge' | 'cloud' | null>(null);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xl">
            I
          </div>
          <span className="text-xl font-semibold text-slate-800 tracking-tight">Identus Identity Portal</span>
        </div>
        <div className="flex space-x-4 text-sm font-medium">
          <button className="text-slate-500 hover:text-slate-900 transition-colors">Documentation</button>
          <button className="text-slate-500 hover:text-slate-900 transition-colors">Settings</button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-8 mt-4">
        {mode === null ? (
          <div className="flex flex-col items-center justify-center h-[60vh] space-y-8 animate-in fade-in duration-500">
            <div className="text-center space-y-3">
              <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Select Agent Mode</h1>
              <p className="text-lg text-slate-500 max-w-lg mx-auto">
                Choose how you want to interact with your Self-Sovereign Identity framework. Connect securely offline or hook into your Cloud Agent.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
              {/* Edge Agent Card */}
              <button 
                onClick={() => setMode('edge')}
                className="group relative bg-white border border-slate-200 rounded-2xl p-8 text-left hover:shadow-xl hover:border-blue-500 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded-full">Non-Custodial</div>
                </div>
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Browser Edge Agent</h3>
                <p className="text-slate-500">
                  Operate entirely offline. Your keys and PRISM DIDs are stored securely in your browser and synced using the CIP-30 Cardano wallet.
                </p>
              </button>

              {/* Cloud Agent Card */}
              <button 
                onClick={() => setMode('cloud')}
                className="group relative bg-white border border-slate-200 rounded-2xl p-8 text-left hover:shadow-xl hover:border-indigo-500 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-1 rounded-full">Custodial</div>
                </div>
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Connect Cloud Agent</h3>
                <p className="text-slate-500">
                  Connect to a managed Hyperledger Identus Cloud Agent instance. Requires a valid API endpoint and API Key for authentication.
                </p>
              </button>
            </div>
          </div>
        ) : (
          <div className="animate-in slide-in-from-bottom-4 duration-500">
            <button 
              onClick={() => setMode(null)}
              className="text-sm font-medium text-blue-600 hover:text-blue-800 mb-6 flex items-center space-x-1"
            >
              <span>← Back to selection</span>
            </button>
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                {mode === 'edge' ? 'Browser Edge Agent Initialization' : 'Cloud Agent Connection'}
              </h2>
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                <p className="text-slate-600 text-sm font-mono">
                  {/* Placeholder for Identus SDK injection */}
                  &gt; Integrating @hyperledger/identus-sdk...<br />
                  &gt; {mode === 'edge' ? 'Initializing IndexDB Storage...' : 'Waiting for API Endpoint configuration...'}
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
